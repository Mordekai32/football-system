const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection (deprecated options removed)
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/mordekai')
  .then(async () => {
    // Create default admin if none exists
    await createDefaultAdmin();
    // Display the exact message requested by user
    console.log('Connected to MongoDB - Database: mordekai add this message Default admin created: admin@mordekai.com / admin123');
  })
  .catch(err => console.error('MongoDB connection error:', err));

// ==================== SCHEMAS ====================

// User Schema
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'teacher', 'student'], required: true },
  profilePicture: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

// Course Schema
const courseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  code: { type: String, required: true, unique: true },
  description: { type: String },
  teacherId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
});

// Enrollment Schema
const enrollmentSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  enrolledAt: { type: Date, default: Date.now }
});
enrollmentSchema.index({ studentId: 1, courseId: 1 }, { unique: true });

// Attendance Schema
const attendanceSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  date: { type: Date, required: true },
  status: { type: String, enum: ['present', 'absent'], required: true },
  markedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});

// Marks Schema
const markSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  marksObtained: { type: Number, required: true, min: 0 },
  totalMarks: { type: Number, required: true, min: 0 },
  examType: { type: String, enum: ['Midterm', 'Final', 'Assignment', 'Quiz'], required: true },
  date: { type: Date, default: Date.now }
});

// Models
const User = mongoose.model('User', userSchema);
const Course = mongoose.model('Course', courseSchema);
const Enrollment = mongoose.model('Enrollment', enrollmentSchema);
const Attendance = mongoose.model('Attendance', attendanceSchema);
const Mark = mongoose.model('Mark', markSchema);

// ==================== MIDDLEWARE ====================

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }
  
  jwt.verify(token, process.env.JWT_SECRET || 'default_secret_key', (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid or expired token' });
    req.user = user;
    next();
  });
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Access denied' });
    }
    next();
  };
};

// ==================== HELPER FUNCTIONS ====================

const createDefaultAdmin = async () => {
  const adminExists = await User.findOne({ role: 'admin' });
  if (!adminExists) {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await User.create({
      name: 'System Administrator',
      email: 'admin@mordekai.com',
      password: hashedPassword,
      role: 'admin'
    });
    // Admin creation done – the main log will be printed after this resolves
  }
};

// ==================== AUTH ROUTES ====================

// Register (public - for teacher/student)
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    
    if (!['teacher', 'student'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role for registration' });
    }
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role
    });
    
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'default_secret_key',
      { expiresIn: '7d' }
    );
    
    res.status(201).json({
      message: 'Registration successful',
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'default_secret_key',
      { expiresIn: '7d' }
    );
    
    res.json({
      message: 'Login successful',
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get current user
app.get('/api/auth/me', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==================== ADMIN ROUTES ====================

// Manage Teachers
app.get('/api/admin/teachers', authenticateToken, authorize('admin'), async (req, res) => {
  try {
    const teachers = await User.find({ role: 'teacher' }).select('-password');
    res.json(teachers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/admin/teachers', authenticateToken, authorize('admin'), async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const teacher = await User.create({
      name,
      email,
      password: hashedPassword,
      role: 'teacher'
    });
    res.status(201).json({ id: teacher._id, name: teacher.name, email: teacher.email, role: teacher.role });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.put('/api/admin/teachers/:id', authenticateToken, authorize('admin'), async (req, res) => {
  try {
    const { name, email } = req.body;
    const teacher = await User.findByIdAndUpdate(
      req.params.id,
      { name, email },
      { new: true }
    ).select('-password');
    res.json(teacher);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.delete('/api/admin/teachers/:id', authenticateToken, authorize('admin'), async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'Teacher deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Manage Students
app.get('/api/admin/students', authenticateToken, authorize('admin'), async (req, res) => {
  try {
    const students = await User.find({ role: 'student' }).select('-password');
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/admin/students', authenticateToken, authorize('admin'), async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const student = await User.create({
      name,
      email,
      password: hashedPassword,
      role: 'student'
    });
    res.status(201).json({ id: student._id, name: student.name, email: student.email, role: student.role });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.put('/api/admin/students/:id', authenticateToken, authorize('admin'), async (req, res) => {
  try {
    const { name, email } = req.body;
    const student = await User.findByIdAndUpdate(
      req.params.id,
      { name, email },
      { new: true }
    ).select('-password');
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.delete('/api/admin/students/:id', authenticateToken, authorize('admin'), async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Manage Courses
app.get('/api/admin/courses', authenticateToken, authorize('admin'), async (req, res) => {
  try {
    const courses = await Course.find().populate('teacherId', 'name email');
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/admin/courses', authenticateToken, authorize('admin'), async (req, res) => {
  try {
    const { name, code, description, teacherId } = req.body;
    const course = await Course.create({ name, code, description, teacherId });
    res.status(201).json(course);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.put('/api/admin/courses/:id', authenticateToken, authorize('admin'), async (req, res) => {
  try {
    const { name, code, description, teacherId } = req.body;
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      { name, code, description, teacherId },
      { new: true }
    );
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.delete('/api/admin/courses/:id', authenticateToken, authorize('admin'), async (req, res) => {
  try {
    await Course.findByIdAndDelete(req.params.id);
    res.json({ message: 'Course deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Enroll Student in Course
app.post('/api/admin/enroll', authenticateToken, authorize('admin'), async (req, res) => {
  try {
    const { studentId, courseId } = req.body;
    await Enrollment.create({ studentId, courseId });
    res.json({ message: 'Student enrolled successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Reports
app.get('/api/admin/reports', authenticateToken, authorize('admin'), async (req, res) => {
  try {
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalTeachers = await User.countDocuments({ role: 'teacher' });
    const totalCourses = await Course.countDocuments();
    
    const averageMarks = await Mark.aggregate([
      { $group: { _id: null, avgMarks: { $avg: { $divide: ['$marksObtained', '$totalMarks'] } } } }
    ]);
    
    const attendanceStats = await Attendance.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    
    res.json({
      totalStudents,
      totalTeachers,
      totalCourses,
      averageAttendance: attendanceStats,
      averageMarks: averageMarks[0]?.avgMarks * 100 || 0
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==================== TEACHER ROUTES ====================

// Get all students (for teacher)
app.get('/api/teacher/students', authenticateToken, authorize('teacher'), async (req, res) => {
  try {
    const students = await User.find({ role: 'student' }).select('-password');
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get courses for teacher
app.get('/api/teacher/courses', authenticateToken, authorize('teacher'), async (req, res) => {
  try {
    const courses = await Course.find({ teacherId: req.user.id });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get students enrolled in a course
app.get('/api/teacher/courses/:courseId/students', authenticateToken, authorize('teacher'), async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ courseId: req.params.courseId }).populate('studentId', 'name email');
    const students = enrollments.map(e => e.studentId);
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Record Attendance
app.post('/api/teacher/attendance', authenticateToken, authorize('teacher'), async (req, res) => {
  try {
    const { courseId, date, attendance } = req.body;
    
    for (const record of attendance) {
      await Attendance.findOneAndUpdate(
        { studentId: record.studentId, courseId, date: new Date(date) },
        { status: record.status, markedBy: req.user.id },
        { upsert: true, new: true }
      );
    }
    
    res.json({ message: 'Attendance recorded successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get attendance for a course
app.get('/api/teacher/attendance/:courseId', authenticateToken, authorize('teacher'), async (req, res) => {
  try {
    const attendance = await Attendance.find({ courseId: req.params.courseId })
      .populate('studentId', 'name email');
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Enter Marks
app.post('/api/teacher/marks', authenticateToken, authorize('teacher'), async (req, res) => {
  try {
    const { studentId, courseId, marksObtained, totalMarks, examType } = req.body;
    
    const mark = await Mark.create({
      studentId,
      courseId,
      marksObtained,
      totalMarks,
      examType
    });
    
    res.status(201).json(mark);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get marks for a course
app.get('/api/teacher/marks/:courseId', authenticateToken, authorize('teacher'), async (req, res) => {
  try {
    const marks = await Mark.find({ courseId: req.params.courseId })
      .populate('studentId', 'name email');
    res.json(marks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==================== STUDENT ROUTES ====================

// Get student's courses
app.get('/api/student/courses', authenticateToken, authorize('student'), async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ studentId: req.user.id }).populate('courseId');
    const courses = enrollments.map(e => e.courseId);
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get student's attendance
app.get('/api/student/attendance', authenticateToken, authorize('student'), async (req, res) => {
  try {
    const attendance = await Attendance.find({ studentId: req.user.id })
      .populate('courseId', 'name code');
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get student's marks
app.get('/api/student/marks', authenticateToken, authorize('student'), async (req, res) => {
  try {
    const marks = await Mark.find({ studentId: req.user.id })
      .populate('courseId', 'name code');
    res.json(marks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get student's profile
app.get('/api/student/profile', authenticateToken, authorize('student'), async (req, res) => {
  try {
    const student = await User.findById(req.user.id).select('-password');
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==================== START SERVER ====================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});