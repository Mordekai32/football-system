import React, { useState, useEffect } from 'react';
import api from '../api';

const FinanceManagement = () => {
  const [transactions, setTransactions] = useState([]);
  const [players, setPlayers] = useState([]);
  const [form, setForm] = useState({ name: '', amount: '', type: 'expense', playerId: '', description: '' });

  useEffect(() => { fetchTransactions(); fetchPlayers(); }, []);

  const fetchTransactions = async () => {
    const res = await api.get('/finance');
    setTransactions(res.data);
  };
  const fetchPlayers = async () => {
    const res = await api.get('/players');
    setPlayers(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/finance', form);
    setForm({ name: '', amount: '', type: 'expense', playerId: '', description: '' });
    fetchTransactions();
  };

  const handleDelete = async (id) => {
    if (confirm('Delete transaction?')) { await api.delete(`/finance/${id}`); fetchTransactions(); }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-4">Add Transaction</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <input type="text" placeholder="Name/Description" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="border rounded-lg px-3 py-2" required />
          <input type="number" placeholder="Amount" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} className="border rounded-lg px-3 py-2" required />
          <select value={form.type} onChange={e => setForm({...form, type: e.target.value})} className="border rounded-lg px-3 py-2">
            <option value="expense">Expense</option><option value="salary">Salary</option>
          </select>
          {form.type === 'salary' && (
            <select value={form.playerId} onChange={e => setForm({...form, playerId: e.target.value})} className="border rounded-lg px-3 py-2">
              <option value="">Select Player</option>{players.map(p => <option key={p._id} value={p._id}>{p.playerName}</option>)}
            </select>
          )}
          <input type="text" placeholder="Additional Info" value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="border rounded-lg px-3 py-2" />
          <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-lg">Add</button>
        </form>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-green-600 text-white">
            <tr><th className="px-4 py-2">Name</th><th className="px-4 py-2">Amount</th><th className="px-4 py-2">Type</th><th className="px-4 py-2">Player</th><th className="px-4 py-2">Date</th><th className="px-4 py-2">Actions</th></tr>
          </thead>
          <tbody>
            {transactions.map(t => (
              <tr key={t._id} className="border-b">
                <td className="px-4 py-2">{t.name}</td>
                <td className="px-4 py-2">{t.amount} Rwf</td>
                <td className="px-4 py-2">{t.type}</td>
                <td className="px-4 py-2">{t.playerId?.playerName || '-'}</td>
                <td className="px-4 py-2">{new Date(t.date).toLocaleDateString()}</td>
                <td className="px-4 py-2"><button onClick={() => handleDelete(t._id)} className="text-red-600">Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FinanceManagement;