const User = require('../models/User');
const Subject = require('../models/Subject');
const Note = require('../models/Note');
const Quiz = require('../models/Quiz');

exports.getStats = async (req, res) => {
  try {
    const [subjects, notes, tests, students] = await Promise.all([
      Subject.countDocuments(),
      Note.countDocuments(),
      Quiz.countDocuments(),
      User.countDocuments({ role: 'user' }),
    ]);
    res.json({ subjects, notes, tests, students });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};