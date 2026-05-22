const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/football')
.then(() => console.log('Connected to MongoDB - football database'))
.catch(err => console.error('MongoDB connection error:', err));

// ==================== MODELS ====================

// User Model
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'coach', 'player', 'accountant'], required: true },
  profileId: { type: mongoose.Schema.Types.ObjectId, refPath: 'profileModel' },
  profileModel: { type: String, enum: ['Player', 'Coach'] }
});
const User = mongoose.model('User', userSchema);

// Player Model
const playerSchema = new mongoose.Schema({
  playerName: { type: String, required: true },
  age: { type: Number, required: true },
  position: { type: String, required: true },
  jerseyNumber: { type: Number, required: true, unique: true },
  nationality: { type: String, required: true }
});
const Player = mongoose.model('Player', playerSchema);

// Coach Model
const coachSchema = new mongoose.Schema({
  coachName: { type: String, required: true },
  role: { type: String, required: true },
  phone: { type: String, required: true }
});
const Coach = mongoose.model('Coach', coachSchema);

// Match Model
const matchSchema = new mongoose.Schema({
  opponent: { type: String, required: true },
  matchDate: { type: Date, required: true },
  stadium: { type: String, required: true },
  result: { type: String, default: 'Not Played' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});
const Match = mongoose.model('Match', matchSchema);

// Attendance Model
const attendanceSchema = new mongoose.Schema({
  playerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Player', required: true },
  trainingDate: { type: Date, required: true },
  status: { type: String, enum: ['Present', 'Absent', 'Late'], required: true },
  performance: { type: String, default: 'Average' }
});
const Attendance = mongoose.model('Attendance', attendanceSchema);

// Training Schedule Model
const trainingSchema = new mongoose.Schema({
  coachId: { type: mongoose.Schema.Types.ObjectId, ref: 'Coach', required: true },
  title: { type: String, required: true },
  date: { type: Date, required: true },
  description: { type: String },
  location: { type: String }
});
const Training = mongoose.model('Training', trainingSchema);

// Finance Model
const financeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  amount: { type: Number, required: true },
  date: { type: Date, default: Date.now },
  type: { type: String, enum: ['expense', 'salary'], required: true },
  playerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Player' },
  description: { type: String }
});
const Finance = mongoose.model('Finance', financeSchema);

// ==================== MIDDLEWARE ====================
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Access denied' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secretkey');
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

const checkRole = (roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ message: 'Access forbidden' });
  }
  next();
};

// ==================== AUTH ROUTES ====================
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ message: 'Invalid credentials' });
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'secretkey',
      { expiresIn: '1d' }
    );
    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role, profileId: user.profileId }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin only: Register new user (player/coach/accountant)
// Supports both creating new profile OR linking to existing one via { _id: "..." }
app.post('/api/auth/register', verifyToken, checkRole(['admin']), async (req, res) => {
  const { name, email, password, role, playerData, coachData } = req.body;
  try {
    const hashed = await bcrypt.hash(password, 10);
    let profileId = null;
    let profileModel = null;

    if (role === 'player') {
      if (playerData && playerData._id) {
        // Link to existing player
        const existingPlayer = await Player.findById(playerData._id);
        if (!existingPlayer) {
          return res.status(400).json({ message: 'Player not found' });
        }
        profileId = existingPlayer._id;
        profileModel = 'Player';
      } else if (playerData) {
        // Create new player
        const player = new Player(playerData);
        await player.save();
        profileId = player._id;
        profileModel = 'Player';
      } else {
        return res.status(400).json({ message: 'Player data required' });
      }
    } 
    else if (role === 'coach') {
      if (coachData && coachData._id) {
        // Link to existing coach
        const existingCoach = await Coach.findById(coachData._id);
        if (!existingCoach) {
          return res.status(400).json({ message: 'Coach not found' });
        }
        profileId = existingCoach._id;
        profileModel = 'Coach';
      } else if (coachData) {
        // Create new coach
        const coach = new Coach(coachData);
        await coach.save();
        profileId = coach._id;
        profileModel = 'Coach';
      } else {
        return res.status(400).json({ message: 'Coach data required' });
      }
    }
    // For accountant role, profileId remains null

    const user = new User({ name, email, password: hashed, role, profileId, profileModel });
    await user.save();
    res.status(201).json({ message: 'User created successfully', user: { id: user._id, name, email, role } });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==================== PLAYER ROUTES ====================
app.get('/api/players', verifyToken, async (req, res) => {
  try {
    const players = await Player.find();
    res.json(players);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/players', verifyToken, checkRole(['admin']), async (req, res) => {
  try {
    const player = new Player(req.body);
    await player.save();
    res.status(201).json(player);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.put('/api/players/:id', verifyToken, checkRole(['admin']), async (req, res) => {
  try {
    const player = await Player.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(player);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.delete('/api/players/:id', verifyToken, checkRole(['admin']), async (req, res) => {
  try {
    await Player.findByIdAndDelete(req.params.id);
    res.json({ message: 'Player deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==================== COACH ROUTES ====================
app.get('/api/coaches', verifyToken, async (req, res) => {
  try {
    const coaches = await Coach.find();
    res.json(coaches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/coaches', verifyToken, checkRole(['admin']), async (req, res) => {
  try {
    const coach = new Coach(req.body);
    await coach.save();
    res.status(201).json(coach);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.put('/api/coaches/:id', verifyToken, checkRole(['admin']), async (req, res) => {
  try {
    const coach = await Coach.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(coach);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.delete('/api/coaches/:id', verifyToken, checkRole(['admin']), async (req, res) => {
  try {
    await Coach.findByIdAndDelete(req.params.id);
    res.json({ message: 'Coach deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==================== MATCH ROUTES ====================
app.get('/api/matches', verifyToken, async (req, res) => {
  try {
    const matches = await Match.find().sort({ matchDate: 1 });
    res.json(matches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/matches', verifyToken, checkRole(['admin']), async (req, res) => {
  try {
    const match = new Match({ ...req.body, createdBy: req.user.id });
    await match.save();
    res.status(201).json(match);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.put('/api/matches/:id', verifyToken, checkRole(['admin']), async (req, res) => {
  try {
    const match = await Match.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(match);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.delete('/api/matches/:id', verifyToken, checkRole(['admin']), async (req, res) => {
  try {
    await Match.findByIdAndDelete(req.params.id);
    res.json({ message: 'Match deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==================== ATTENDANCE ROUTES ====================
app.get('/api/attendance', verifyToken, async (req, res) => {
  try {
    const query = {};
    if (req.user.role === 'player' && req.user.profileId) {
      const player = await Player.findById(req.user.profileId);
      if (player) query.playerId = player._id;
    }
    const attendance = await Attendance.find(query).populate('playerId', 'playerName jerseyNumber');
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/attendance', verifyToken, checkRole(['coach', 'admin']), async (req, res) => {
  try {
    const attendance = new Attendance(req.body);
    await attendance.save();
    res.status(201).json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.put('/api/attendance/:id', verifyToken, checkRole(['coach', 'admin']), async (req, res) => {
  try {
    const attendance = await Attendance.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==================== TRAINING ROUTES ====================
app.get('/api/trainings', verifyToken, async (req, res) => {
  try {
    const trainings = await Training.find().populate('coachId', 'coachName');
    res.json(trainings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/trainings', verifyToken, checkRole(['coach', 'admin']), async (req, res) => {
  try {
    let coachId = req.body.coachId;
    if (req.user.role === 'coach' && req.user.profileId) {
      coachId = req.user.profileId;
    }
    const training = new Training({ ...req.body, coachId });
    await training.save();
    res.status(201).json(training);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.delete('/api/trainings/:id', verifyToken, checkRole(['coach', 'admin']), async (req, res) => {
  try {
    await Training.findByIdAndDelete(req.params.id);
    res.json({ message: 'Training deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==================== FINANCE ROUTES ====================
app.get('/api/finance', verifyToken, checkRole(['accountant', 'admin']), async (req, res) => {
  try {
    const transactions = await Finance.find().populate('playerId', 'playerName');
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/finance', verifyToken, checkRole(['accountant', 'admin']), async (req, res) => {
  try {
    const transaction = new Finance(req.body);
    await transaction.save();
    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.delete('/api/finance/:id', verifyToken, checkRole(['accountant', 'admin']), async (req, res) => {
  try {
    await Finance.findByIdAndDelete(req.params.id);
    res.json({ message: 'Transaction deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==================== REPORT ROUTES ====================
app.get('/api/reports/attendance-summary', verifyToken, async (req, res) => {
  try {
    const summary = await Attendance.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    res.json(summary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get('/api/reports/financial-summary', verifyToken, checkRole(['accountant', 'admin']), async (req, res) => {
  try {
    const totalExpenses = await Finance.aggregate([
      { $match: { type: 'expense' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    const totalSalaries = await Finance.aggregate([
      { $match: { type: 'salary' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    res.json({
      totalExpenses: totalExpenses[0]?.total || 0,
      totalSalaries: totalSalaries[0]?.total || 0,
      balance: (totalSalaries[0]?.total || 0) - (totalExpenses[0]?.total || 0)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==================== INIT ADMIN USER ====================
const initAdmin = async () => {
  const adminExists = await User.findOne({ role: 'admin' });
  if (!adminExists) {
    const hashed = await bcrypt.hash('admin123', 10);
    const admin = new User({ name: 'Admin', email: 'admin@football.com', password: hashed, role: 'admin' });
    await admin.save();
    console.log('Admin user created: admin@football.com / admin123');
  }
};

// ==================== START SERVER ====================
const PORT = process.env.PORT || 5000;
mongoose.connection.once('open', () => {
  initAdmin();
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});

mongoose.connection.on('error', err => {
  console.error('MongoDB connection error after initial connection:', err);
});