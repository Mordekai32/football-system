import React, { useState, useEffect } from 'react';
import api from '../api';

const CoachesManagement = () => {
  const [coaches, setCoaches] = useState([]);
  const [form, setForm] = useState({ coachName: '', role: '', phone: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { fetchCoaches(); }, []);

  const fetchCoaches = async () => {
    const res = await api.get('/coaches');
    setCoaches(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) await api.put(`/coaches/${editingId}`, form);
    else await api.post('/coaches', form);
    setForm({ coachName: '', role: '', phone: '' });
    setEditingId(null);
    fetchCoaches();
  };

  const handleDelete = async (id) => {
    if (confirm('Delete coach?')) { await api.delete(`/coaches/${id}`); fetchCoaches(); }
  };

  return (
    <div>
      {/* Form Card */}
      <div className="bg-white rounded-lg shadow-md border border-gray-100 p-6 mb-6">
        <h2 className="text-xl font-bold mb-4 text-[#1E293B]">
          {editingId ? 'Edit Coach' : 'Add Coach'}
        </h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Name"
            value={form.coachName}
            onChange={e => setForm({...form, coachName: e.target.value})}
            className="border border-gray-300 rounded-lg px-3 py-2 text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
            required
          />
          <input
            type="text"
            placeholder="Role"
            value={form.role}
            onChange={e => setForm({...form, role: e.target.value})}
            className="border border-gray-300 rounded-lg px-3 py-2 text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
            required
          />
          <input
            type="tel"
            placeholder="Phone"
            value={form.phone}
            onChange={e => setForm({...form, phone: e.target.value})}
            className="border border-gray-300 rounded-lg px-3 py-2 text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
            required
          />
          <div className="flex space-x-2">
            <button
              type="submit"
              className="bg-[#2563EB] hover:bg-[#0EA5E9] text-white px-4 py-2 rounded-lg transition duration-200 font-medium shadow-sm"
            >
              Save
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => { setEditingId(null); setForm({ coachName: '', role: '', phone: '' }); }}
                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition duration-200"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Coaches Table Card */}
      <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-[#0F172A] text-white">
            <tr>
              <th className="px-6 py-3 text-left">Name</th>
              <th className="px-6 py-3 text-left">Role</th>
              <th className="px-6 py-3 text-left">Phone</th>
              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {coaches.map(c => (
              <tr key={c._id} className="border-b border-gray-200 hover:bg-gray-50 transition">
                <td className="px-6 py-3 text-[#1E293B]">{c.coachName}</td>
                <td className="px-6 py-3 text-[#1E293B]">{c.role}</td>
                <td className="px-6 py-3 text-[#1E293B]">{c.phone}</td>
                <td className="px-6 py-3 text-center space-x-3">
                  <button
                    onClick={() => { setForm(c); setEditingId(c._id); }}
                    className="text-[#2563EB] hover:text-[#0EA5E9] font-medium transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(c._id)}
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

export default CoachesManagement;