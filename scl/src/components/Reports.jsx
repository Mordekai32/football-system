import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const Reports = () => {
  const [reports, setReports] = useState({ totalStudents:0, totalTeachers:0, totalCourses:0, averageAttendance:[], averageMarks:0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchReports(); }, []);

  const fetchReports = async () => { 
    try { 
      const res = await axios.get('/api/admin/reports'); 
      setReports(res.data); 
    } catch(e) { 
      toast.error('Failed to fetch reports'); 
    } finally { 
      setLoading(false); 
    } 
  };

  if(loading) return (
    <div className="flex justify-center h-64 items-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );

  const stats = [
    { label:'Total Students', value:reports.totalStudents, icon:'👨‍🎓', color:'bg-blue-600' },
    { label:'Total Teachers', value:reports.totalTeachers, icon:'👨‍🏫', color:'bg-green-500' },
    { label:'Total Courses', value:reports.totalCourses, icon:'📚', color:'bg-purple-500' },
    { label:'Average Marks', value:`${reports.averageMarks.toFixed(1)}%`, icon:'📊', color:'bg-amber-500' }
  ];

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Reports & Analytics</h2>
        <p className="text-slate-500 mt-1">Overview of system statistics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((s, i) => (
          <div key={i} className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-slate-500 text-sm">{s.label}</p>
                <p className="text-3xl font-bold text-slate-900 mt-1">{s.value}</p>
              </div>
              <div className={`${s.color} w-12 h-12 rounded-lg flex items-center justify-center text-2xl`}>
                {s.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Attendance Overview</h3>
        <div className="space-y-3">
          {reports.averageAttendance.length > 0 ? (
            reports.averageAttendance.map((a, i) => (
              <div key={i} className="flex justify-between border-b border-slate-100 pb-2 last:border-0">
                <span className="capitalize text-slate-700">{a._id}</span>
                <span className="text-slate-500">{a.count} records</span>
              </div>
            ))
          ) : (
            <p className="text-center text-slate-500 py-4">No attendance data</p>
          )}
        </div>
      </div>

      <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-lg">
        <p className="text-blue-800 text-sm">
          📈 System Performance: {reports.totalStudents} students, {reports.totalCourses} courses. 
          Average marks: {reports.averageMarks.toFixed(1)}%.
        </p>
      </div>
    </div>
  );
};

export default Reports;