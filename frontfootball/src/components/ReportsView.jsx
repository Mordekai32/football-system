import React, { useState, useEffect } from 'react';
import api from '../api';

const ReportsView = () => {
  const [attendanceSummary, setAttendanceSummary] = useState([]);
  const [financialSummary, setFinancialSummary] = useState(null);

  useEffect(() => {
    fetchAttendanceSummary();
    fetchFinancialSummary();
  }, []);

  const fetchAttendanceSummary = async () => {
    const res = await api.get('/reports/attendance-summary');
    setAttendanceSummary(res.data);
  };

  const fetchFinancialSummary = async () => {
    try {
      const res = await api.get('/reports/financial-summary');
      setFinancialSummary(res.data);
    } catch (err) { console.error(err); }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-4">Attendance Summary Report</h2>
        <div className="grid grid-cols-3 gap-4">
          {attendanceSummary.map(item => (
            <div key={item._id} className="bg-gray-100 p-4 rounded-lg text-center">
              <p className="text-lg font-semibold">{item._id}</p>
              <p className="text-2xl text-green-700">{item.count} players</p>
            </div>
          ))}
        </div>
      </div>
      {financialSummary && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Financial Summary Report</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-red-100 p-4 rounded-lg text-center"><p className="font-semibold">Total Expenses</p><p className="text-2xl text-red-700">{financialSummary.totalExpenses} Rwf</p></div>
            <div className="bg-green-100 p-4 rounded-lg text-center"><p className="font-semibold">Total Salaries</p><p className="text-2xl text-green-700">{financialSummary.totalSalaries} Rwf</p></div>
            <div className="bg-blue-100 p-4 rounded-lg text-center"><p className="font-semibold">Balance</p><p className="text-2xl text-blue-700">{financialSummary.balance} Rwf</p></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportsView;