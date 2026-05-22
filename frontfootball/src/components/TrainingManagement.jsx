import React, { useState, useEffect } from 'react';
import api from '../api';

const TrainingManagement = () => {
  const [trainings, setTrainings] = useState([]);
  const [form, setForm] = useState({ title: '', date: '', description: '', location: '' });

  useEffect(() => { fetchTrainings(); }, []);

  const fetchTrainings = async () => {
    const res = await api.get('/trainings');
    setTrainings(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/trainings', form);
    setForm({ title: '', date: '', description: '', location: '' });
    fetchTrainings();
  };

  const handleDelete = async (id) => {
    if (confirm('Delete training?')) { await api.delete(`/trainings/${id}`); fetchTrainings(); }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-4">Create Training Session</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input type="text" placeholder="Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="border rounded-lg px-3 py-2" required />
          <input type="datetime-local" value={form.date} onChange={e => setForm({...form, date: e.target.value})} className="border rounded-lg px-3 py-2" required />
          <input type="text" placeholder="Location" value={form.location} onChange={e => setForm({...form, location: e.target.value})} className="border rounded-lg px-3 py-2" />
          <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-lg">Create</button>
        </form>
        <textarea placeholder="Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="w-full mt-2 border rounded-lg px-3 py-2" rows="2"></textarea>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-green-600 text-white">
            <tr><th className="px-4 py-2">Title</th><th className="px-4 py-2">Date</th><th className="px-4 py-2">Location</th><th className="px-4 py-2">Description</th><th className="px-4 py-2">Actions</th></tr>
          </thead>
          <tbody>
            {trainings.map(t => (
              <tr key={t._id} className="border-b">
                <td className="px-4 py-2">{t.title}</td>
                <td className="px-4 py-2">{new Date(t.date).toLocaleString()}</td>
                <td className="px-4 py-2">{t.location}</td>
                <td className="px-4 py-2">{t.description}</td>
                <td className="px-4 py-2"><button onClick={() => handleDelete(t._id)} className="text-red-600">Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TrainingManagement;