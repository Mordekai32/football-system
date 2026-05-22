import React, { useState, useEffect } from 'react';
import api from '../api';

const PlayersManagement = () => {
  const [players, setPlayers] = useState([]);
  const [form, setForm] = useState({ playerName: '', age: '', position: '', jerseyNumber: '', nationality: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchPlayers();
  }, []);

  const fetchPlayers = async () => {
    const res = await api.get('/players');
    setPlayers(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await api.put(`/players/${editingId}`, form);
      setEditingId(null);
    } else {
      await api.post('/players', form);
    }
    setForm({ playerName: '', age: '', position: '', jerseyNumber: '', nationality: '' });
    fetchPlayers();
  };

  const handleEdit = (player) => {
    setForm(player);
    setEditingId(player._id);
  };

  const handleDelete = async (id) => {
    if (confirm('Delete player?')) {
      await api.delete(`/players/${id}`);
      fetchPlayers();
    }
  };

  return (
    <div>
      {/* Form Card */}
      <div className="bg-white rounded-lg shadow-md border border-gray-100 p-6 mb-6">
        <h2 className="text-xl font-bold mb-4 text-[#1E293B]">
          {editingId ? 'Edit Player' : 'Add Player'}
        </h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Name"
            value={form.playerName}
            onChange={e => setForm({...form, playerName: e.target.value})}
            className="border border-gray-300 rounded-lg px-3 py-2 text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
            required
          />
          <input
            type="number"
            placeholder="Age"
            value={form.age}
            onChange={e => setForm({...form, age: e.target.value})}
            className="border border-gray-300 rounded-lg px-3 py-2 text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
            required
          />
          <input
            type="text"
            placeholder="Position"
            value={form.position}
            onChange={e => setForm({...form, position: e.target.value})}
            className="border border-gray-300 rounded-lg px-3 py-2 text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
            required
          />
          <input
            type="number"
            placeholder="Jersey Number"
            value={form.jerseyNumber}
            onChange={e => setForm({...form, jerseyNumber: e.target.value})}
            className="border border-gray-300 rounded-lg px-3 py-2 text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
            required
          />
          <input
            type="text"
            placeholder="Nationality"
            value={form.nationality}
            onChange={e => setForm({...form, nationality: e.target.value})}
            className="border border-gray-300 rounded-lg px-3 py-2 text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
            required
          />
          <div className="flex space-x-2">
            <button
              type="submit"
              className="bg-[#2563EB] hover:bg-[#0EA5E9] text-white px-4 py-2 rounded-lg transition duration-200 font-medium shadow-sm"
            >
              {editingId ? 'Update' : 'Add'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => { setEditingId(null); setForm({ playerName: '', age: '', position: '', jerseyNumber: '', nationality: '' }); }}
                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition duration-200"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Players Table Card */}
      <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-[#0F172A] text-white">
            <tr>
              <th className="px-6 py-3 text-left">Name</th>
              <th className="px-6 py-3 text-center">Age</th>
              <th className="px-6 py-3 text-left">Position</th>
              <th className="px-6 py-3 text-center">Jersey</th>
              <th className="px-6 py-3 text-left">Nationality</th>
              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {players.map(p => (
              <tr key={p._id} className="border-b border-gray-200 hover:bg-gray-50 transition">
                <td className="px-6 py-3 text-[#1E293B]">{p.playerName}</td>
                <td className="px-6 py-3 text-center text-[#1E293B]">{p.age}</td>
                <td className="px-6 py-3 text-[#1E293B]">{p.position}</td>
                <td className="px-6 py-3 text-center text-[#1E293B]">{p.jerseyNumber}</td>
                <td className="px-6 py-3 text-[#1E293B]">{p.nationality}</td>
                <td className="px-6 py-3 text-center space-x-3">
                  <button
                    onClick={() => handleEdit(p)}
                    className="text-[#2563EB] hover:text-[#0EA5E9] font-medium transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p._id)}
                    className="text-[#EF4444] hover:text-red-600 font-medium transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PlayersManagement;