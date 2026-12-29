const jwt = require('jsonwebtoken');
const User = require('../models/User');

const makeToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

const publicUser = (u) => ({
  _id: u._id,
  name: u.name,
  email: u.email,
  role: u.role,
  dailyGoalMinutes: u.dailyGoalMinutes || 0,
});

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: 'All fields are required' });

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Email already registered' });

    const user = await User.create({ name, email, password });
    res.status(201).json({ ...publicUser(user), token: makeToken(user._id) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password)))
      return res.status(401).json({ message: 'Invalid email or password' });

    res.json({ ...publicUser(user), token: makeToken(user._id) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMe = async (req, res) => {
  res.json(publicUser(req.user));
};

// PUT /api/auth/profile  { name, dailyGoalMinutes }
exports.updateProfile = async (req, res) => {
  try {
    const { name, dailyGoalMinutes } = req.body;
    const updates = {};

    if (name !== undefined) {
      const n = String(name).trim();
      if (n.length < 2 || n.length > 50)
        return res.status(400).json({ message: 'Name must be 2 to 50 characters' });
      updates.name = n;
    }
    if (dailyGoalMinutes !== undefined) {
      const g = Number(dailyGoalMinutes);
      if (!Number.isInteger(g) || g < 0 || g > 1440)
        return res.status(400).json({ message: 'Daily goal must be 0 to 1440 minutes' });
      updates.dailyGoalMinutes = g;
    }
    if (!Object.keys(updates).length)
      return res.status(400).json({ message: 'Nothing to update' });

    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true,
    }).select('-password');
    res.json(publicUser(user));
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT /api/auth/password  { currentPassword, newPassword }
// A wrong current password returns 400, not 401, because the React app
// logs the user out on any 401.
exports.updatePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword)
      return res.status(400).json({ message: 'Both passwords are required' });
    if (String(newPassword).length < 6 || String(newPassword).length > 72)
      return res.status(400).json({ message: 'New password must be 6 to 72 characters' });
    if (newPassword === currentPassword)
      return res.status(400).json({ message: 'New password must be different' });

    const user = await User.findById(req.user._id);
    if (!(await user.matchPassword(currentPassword)))
      return res.status(400).json({ message: 'Current password is incorrect' });

    user.password = newPassword; // hashed by the pre-save hook
    await user.save();
    res.json({ message: 'Password updated' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};