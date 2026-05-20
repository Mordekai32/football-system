import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const ManageCourses = () => {
  const [courses, setCourses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [students, setStudents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [formData, setFormData] = useState({ name: '', code: '', description: '', teacherId: '' });
  const [enrollData, setEnrollData] = useState({ studentId: '', courseId: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => { fetchCourses(); fetchTeachers(); fetchStudents(); }, []);

  const fetchCourses = async () => { try { const res = await axios.get('/api/admin/courses'); setCourses(res.data); } catch(e) { toast.error('Failed to fetch courses'); } };
  const fetchTeachers = async () => { try { const res = await axios.get('/api/admin/teachers'); setTeachers(res.data); } catch(e) {} };
  const fetchStudents = async () => { try { const res = await axios.get('/api/admin/students'); setStudents(res.data); } catch(e) {} };

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    try {
      if (editingCourse) await axios.put(`/api/admin/courses/${editingCourse._id}`, formData);
      else await axios.post('/api/admin/courses', formData);
      toast.success(editingCourse ? 'Course updated' : 'Course added');
      fetchCourses(); handleCloseModal();
    } catch(e) { toast.error(e.response?.data?.message || 'Operation failed'); } finally { setLoading(false); }
  };
  const handleDelete = async (id) => { if(confirm('Delete course?')) try { await axios.delete(`/api/admin/courses/${id}`); toast.success('Deleted'); fetchCourses(); } catch(e) { toast.error('Failed'); } };
  const handleEdit = (course) => { setEditingCourse(course); setFormData({ name: course.name, code: course.code, description: course.description||'', teacherId: course.teacherId?._id||course.teacherId||'' }); setShowModal(true); };
  const handleEnroll = async (e) => { e.preventDefault(); setLoading(true); try { await axios.post('/api/admin/enroll', enrollData); toast.success('Enrolled'); setShowEnrollModal(false); setEnrollData({ studentId:'', courseId:'' }); } catch(e) { toast.error(e.response?.data?.message); } finally { setLoading(false); } };
  const handleCloseModal = () => { setShowModal(false); setEditingCourse(null); setFormData({ name:'', code:'', description:'', teacherId:'' }); };
  const openEnrollModal = (course) => { setSelectedCourse(course); setEnrollData({ studentId:'', courseId:course._id }); setShowEnrollModal(true); };

  return (
    <div>
      <div className="flex justify-between items-center mb-6"><div><h2 className="text-2xl font-bold">Manage Courses</h2><p className="text-gray-600">Add, edit, remove courses and enroll students</p></div><button onClick={()=>setShowModal(true)} className="btn-primary">+ Add Course</button></div>
      <div className="grid gap-4">
        {courses.map(c => (
          <div key={c._id} className="card">
            <div className="flex justify-between items-start">
              <div><div className="flex gap-3 mb-2"><h3 className="text-lg font-semibold">{c.name}</h3><span className="px-2 py-1 bg-gray-100 rounded text-sm">{c.code}</span></div><p className="text-gray-600 text-sm mb-2">{c.description}</p><p className="text-sm text-gray-500">Teacher: {c.teacherId?.name || 'Not assigned'}</p></div>
              <div className="flex gap-2"><button onClick={()=>openEnrollModal(c)} className="text-primary-600 text-sm">Enroll Student</button><button onClick={()=>handleEdit(c)} className="text-primary-600 text-sm">Edit</button><button onClick={()=>handleDelete(c._id)} className="text-red-600 text-sm">Delete</button></div>
            </div>
          </div>
        ))}
        {courses.length===0 && <div className="card text-center py-8 text-gray-500">No courses found</div>}
      </div>
      {showModal && (<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"><div className="bg-white rounded-xl p-6 max-w-md w-full"><h3 className="text-xl font-bold mb-4">{editingCourse ? 'Edit Course' : 'Add New Course'}</h3><form onSubmit={handleSubmit} className="space-y-4"><div><label>Course Name</label><input type="text" value={formData.name} onChange={(e)=>setFormData({...formData,name:e.target.value})} className="input" required /></div><div><label>Course Code</label><input type="text" value={formData.code} onChange={(e)=>setFormData({...formData,code:e.target.value})} className="input" required /></div><div><label>Description</label><textarea value={formData.description} onChange={(e)=>setFormData({...formData,description:e.target.value})} className="input" rows="3" /></div><div><label>Assign Teacher</label><select value={formData.teacherId} onChange={(e)=>setFormData({...formData,teacherId:e.target.value})} className="input"><option value="">Select Teacher</option>{teachers.map(t=><option key={t._id} value={t._id}>{t.name}</option>)}</select></div><div className="flex gap-3 pt-4"><button type="submit" disabled={loading} className="flex-1 btn-primary">{loading ? 'Saving...' : (editingCourse ? 'Update' : 'Add')}</button><button type="button" onClick={handleCloseModal} className="flex-1 btn-secondary">Cancel</button></div></form></div></div>)}
      {showEnrollModal && (<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"><div className="bg-white rounded-xl p-6 max-w-md w-full"><h3 className="text-xl font-bold mb-4">Enroll Student in {selectedCourse?.name}</h3><form onSubmit={handleEnroll} className="space-y-4"><div><label>Select Student</label><select value={enrollData.studentId} onChange={(e)=>setEnrollData({...enrollData,studentId:e.target.value})} className="input" required><option value="">Select Student</option>{students.map(s=><option key={s._id} value={s._id}>{s.name}</option>)}</select></div><div className="flex gap-3 pt-4"><button type="submit" disabled={loading} className="flex-1 btn-primary">{loading ? 'Enrolling...' : 'Enroll'}</button><button type="button" onClick={()=>setShowEnrollModal(false)} className="flex-1 btn-secondary">Cancel</button></div></form></div></div>)}
    </div>
  );
};

export default ManageCourses;