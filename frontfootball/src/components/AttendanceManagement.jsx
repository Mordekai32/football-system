import React, { useState, useEffect } from 'react';
import api from '../api';

const AttendanceManagement = ({ players }) => {
  const [attendances, setAttendances] = useState([]);
  const [form, setForm] = useState({ playerId: '', trainingDate: '', status: 'Present', performance: 'Average' });

  useEffect(() => { fetchAttendance(); }, []);

  const fetchAttendance = async () => {
    const res = await api.get('/attendance');
    setAttendances(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/attendance', form);
    setForm({ playerId: '', trainingDate: '', status: 'Present', performance: 'Average' });
    fetchAttendance();
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-4">Record Attendance & Performance</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <select value={form.playerId} onChange={e => setForm({...form, playerId: e.target.value})} className="border rounded-lg px-3 py-2" required>
            <option value="">Select Player</option>
            {players.map(p => <option key={p._id} value={p._id}>{p.playerName} (#{p.jerseyNumber})</option>)}
          </select>
          <input type="datetime-local" value={form.trainingDate} onChange={e => setForm({...form, trainingDate: e.target.value})} className="border rounded-lg px-3 py-2" required />
          <select value={form.status} onChange={e => setForm({...form, status: e.target.value})} className="border rounded-lg px-3 py-2">
            <option>Present</option><option>Absent</option><option>Late</option>
          </select>
          <select value={form.performance} onChange={e => setForm({...form, performance: e.target.value})} className="border rounded-lg px-3 py-2">
            <option>Excellent</option><option>Good</option><option>Average</option><option>Poor</option>
          </select>
          <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-lg">Record</button>
        </form>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-green-600 text-white">
            <tr><th className="px-4 py-2">Player</th><th className="px-4 py-2">Date</th><th className="px-4 py-2">Status</th><th className="px-4 py-2">Performance</th></tr>
          </thead>
          <tbody>
            {attendances.map(a => (
              <tr key={a._id} className="border-b">
                <td className="px-4 py-2">{a.playerId?.playerName}</td>
                <td className="px-4 py-2">{new Date(a.trainingDate).toLocaleString()}</td>
                <td className="px-4 py-2">{a.status}</td>
                <td className="px-4 py-2">{a.performance}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AttendanceManagement;