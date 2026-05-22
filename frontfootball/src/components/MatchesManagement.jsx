import React, { useState, useEffect } from 'react';
import api from '../api';
import { format } from 'date-fns';

const MatchesManagement = () => {
  const [matches, setMatches] = useState([]);
  const [form, setForm] = useState({ opponent: '', matchDate: '', stadium: '', result: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { fetchMatches(); }, []);

  const fetchMatches = async () => {
    const res = await api.get('/matches');
    setMatches(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) await api.put(`/matches/${editingId}`, form);
    else await api.post('/matches', form);
    setForm({ opponent: '', matchDate: '', stadium: '', result: '' });
    setEditingId(null);
    fetchMatches();
  };

  const handleDelete = async (id) => {
    if (confirm('Delete match?')) { await api.delete(`/matches/${id}`); fetchMatches(); }
  };

  return (
    <div>
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-xl font-bold mb-4">{editingId ? 'Edit Match' : 'Add Match'}</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <input type="text" placeholder="Opponent" value={form.opponent} onChange={e => setForm({...form, opponent: e.target.value})} className="border rounded-lg px-3 py-2" required />
          <input type="datetime-local" value={form.matchDate} onChange={e => setForm({...form, matchDate: e.target.value})} className="border rounded-lg px-3 py-2" required />
          <input type="text" placeholder="Stadium" value={form.stadium} onChange={e => setForm({...form, stadium: e.target.value})} className="border rounded-lg px-3 py-2" required />
          <input type="text" placeholder="Result (e.g., 2-1)" value={form.result} onChange={e => setForm({...form, result: e.target.value})} className="border rounded-lg px-3 py-2" />
          <div className="flex space-x-2">
            <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-lg">Save</button>
            {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ opponent: '', matchDate: '', stadium: '', result: '' }); }} className="bg-gray-500 text-white px-4 py-2 rounded-lg">Cancel</button>}
          </div>
        </form>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-green-600 text-white">
            <tr><th className="px-6 py-3">Opponent</th><th className="px-6 py-3">Date</th><th className="px-6 py-3">Stadium</th><th className="px-6 py-3">Result</th><th className="px-6 py-3">Actions</th></tr>
          </thead>
          <tbody>
            {matches.map(m => (
              <tr key={m._id} className="border-b">
                <td className="px-6 py-3">{m.opponent}</td>
                <td className="px-6 py-3">{format(new Date(m.matchDate), 'PPP p')}</td>
                <td className="px-6 py-3">{m.stadium}</td>
                <td className="px-6 py-3">{m.result}</td>
                <td className="px-6 py-3">
                  <button onClick={() => { setForm(m); setEditingId(m._id); }} className="text-blue-600 mr-2">Edit</button>
                  <button onClick={() => handleDelete(m._id)} className="text-red-600">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MatchesManagement;