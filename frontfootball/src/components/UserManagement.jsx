import React, { useState, useEffect } from 'react';
import api from '../api';

const UserManagement = () => {
  const [roles] = useState(['player', 'coach', 'accountant']);
  const [selectedRole, setSelectedRole] = useState('player');
  const [players, setPlayers] = useState([]);
  const [coaches, setCoaches] = useState([]);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'player',
    // For linking to existing player/coach
    existingProfileId: '',
    // For creating new player/coach on the fly
    newPlayer: { playerName: '', age: '', position: '', jerseyNumber: '', nationality: '' },
    newCoach: { coachName: '', role: '', phone: '' },
  });
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    fetchPlayers();
    fetchCoaches();
  }, []);

  const fetchPlayers = async () => {
    try {
      const res = await api.get('/players');
      setPlayers(res.data);
    } catch (err) {
      console.error('Failed to fetch players', err);
    }
  };

  const fetchCoaches = async () => {
    try {
      const res = await api.get('/coaches');
      setCoaches(res.data);
    } catch (err) {
      console.error('Failed to fetch coaches', err);
    }
  };

  const handleRoleChange = (role) => {
    setSelectedRole(role);
    setForm(prev => ({ ...prev, role, existingProfileId: '' }));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleNewPlayerChange = (e) => {
    setForm({
      ...form,
      newPlayer: { ...form.newPlayer, [e.target.name]: e.target.value }
    });
  };

  const handleNewCoachChange = (e) => {
    setForm({
      ...form,
      newCoach: { ...form.newCoach, [e.target.name]: e.target.value }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: '', type: '' });

    // Prepare request payload
    const payload = {
      name: form.name,
      email: form.email,
      password: form.password,
      role: form.role,
    };

    // For player role
    if (form.role === 'player') {
      if (form.existingProfileId) {
        // Use existing player
        payload.playerData = { _id: form.existingProfileId };
      } else {
        // Create new player from form data
        payload.playerData = form.newPlayer;
      }
    }
    // For coach role
    else if (form.role === 'coach') {
      if (form.existingProfileId) {
        payload.coachData = { _id: form.existingProfileId };
      } else {
        payload.coachData = form.newCoach;
      }
    }
    // For accountant role – no profile data needed

    try {
      const res = await api.post('/auth/register', payload);
      setMessage({ text: `User created successfully! ${res.data.message}`, type: 'success' });
      // Reset form
      setForm({
        name: '',
        email: '',
        password: '',
        role: selectedRole,
        existingProfileId: '',
        newPlayer: { playerName: '', age: '', position: '', jerseyNumber: '', nationality: '' },
        newCoach: { coachName: '', role: '', phone: '' },
      });
      // Refresh lists
      fetchPlayers();
      fetchCoaches();
    } catch (err) {
      setMessage({ text: err.response?.data?.message || 'Creation failed', type: 'error' });
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold mb-6">Create User Accounts</h2>
      <p className="text-gray-600 mb-4">
        Register players, coaches, or accountants with email & password. 
        For players/coaches you can link to an existing profile or create a new one.
      </p>

      {message.text && (
        <div className={`p-3 mb-4 rounded ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Role Selection */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Role</label>
          <div className="flex space-x-4">
            {roles.map(role => (
              <label key={role} className="inline-flex items-center">
                <input
                  type="radio"
                  value={role}
                  checked={selectedRole === role}
                  onChange={() => handleRoleChange(role)}
                  className="mr-2"
                />
                <span className="capitalize">{role}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Common fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="border rounded-lg px-3 py-2"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email (login username)"
            value={form.email}
            onChange={handleChange}
            className="border rounded-lg px-3 py-2"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="border rounded-lg px-3 py-2"
            required
          />
        </div>

        {/* Player specific section */}
        {selectedRole === 'player' && (
          <div className="border-t pt-4 mt-2">
            <h3 className="font-semibold text-lg mb-3">Player Details</h3>
            <div className="mb-3">
              <label className="block text-gray-600 mb-1">Link to existing player (optional)</label>
              <select
                name="existingProfileId"
                value={form.existingProfileId}
                onChange={handleChange}
                className="border rounded-lg px-3 py-2 w-full"
              >
                <option value="">-- Create new player --</option>
                {players.map(p => (
                  <option key={p._id} value={p._id}>{p.playerName} (Jersey #{p.jerseyNumber})</option>
                ))}
              </select>
            </div>

            {!form.existingProfileId && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-3 bg-gray-50 rounded">
                <input
                  type="text"
                  name="playerName"
                  placeholder="Player Name"
                  value={form.newPlayer.playerName}
                  onChange={handleNewPlayerChange}
                  className="border rounded px-3 py-2"
                  required={!form.existingProfileId}
                />
                <input
                  type="number"
                  name="age"
                  placeholder="Age"
                  value={form.newPlayer.age}
                  onChange={handleNewPlayerChange}
                  className="border rounded px-3 py-2"
                  required={!form.existingProfileId}
                />
                <input
                  type="text"
                  name="position"
                  placeholder="Position"
                  value={form.newPlayer.position}
                  onChange={handleNewPlayerChange}
                  className="border rounded px-3 py-2"
                  required={!form.existingProfileId}
                />
                <input
                  type="number"
                  name="jerseyNumber"
                  placeholder="Jersey Number"
                  value={form.newPlayer.jerseyNumber}
                  onChange={handleNewPlayerChange}
                  className="border rounded px-3 py-2"
                  required={!form.existingProfileId}
                />
                <input
                  type="text"
                  name="nationality"
                  placeholder="Nationality"
                  value={form.newPlayer.nationality}
                  onChange={handleNewPlayerChange}
                  className="border rounded px-3 py-2"
                  required={!form.existingProfileId}
                />
              </div>
            )}
          </div>
        )}

        {/* Coach specific section */}
        {selectedRole === 'coach' && (
          <div className="border-t pt-4 mt-2">
            <h3 className="font-semibold text-lg mb-3">Coach Details</h3>
            <div className="mb-3">
              <label className="block text-gray-600 mb-1">Link to existing coach (optional)</label>
              <select
                name="existingProfileId"
                value={form.existingProfileId}
                onChange={handleChange}
                className="border rounded-lg px-3 py-2 w-full"
              >
                <option value="">-- Create new coach --</option>
                {coaches.map(c => (
                  <option key={c._id} value={c._id}>{c.coachName} ({c.role})</option>
                ))}
              </select>
            </div>

            {!form.existingProfileId && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-3 bg-gray-50 rounded">
                <input
                  type="text"
                  name="coachName"
                  placeholder="Coach Name"
                  value={form.newCoach.coachName}
                  onChange={handleNewCoachChange}
                  className="border rounded px-3 py-2"
                  required={!form.existingProfileId}
                />
                <input
                  type="text"
                  name="role"
                  placeholder="Specialization (e.g., Head Coach, Fitness)"
                  value={form.newCoach.role}
                  onChange={handleNewCoachChange}
                  className="border rounded px-3 py-2"
                  required={!form.existingProfileId}
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={form.newCoach.phone}
                  onChange={handleNewCoachChange}
                  className="border rounded px-3 py-2"
                  required={!form.existingProfileId}
                />
              </div>
            )}
          </div>
        )}

        {/* Accountant section – no extra fields */}
        {selectedRole === 'accountant' && (
          <div className="border-t pt-4 mt-2">
            <p className="text-gray-500 italic">No additional profile needed for accountant role.</p>
          </div>
        )}

        <button
          type="submit"
          className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
        >
          Create User
        </button>
      </form>
    </div>
  );
};

export default UserManagement;