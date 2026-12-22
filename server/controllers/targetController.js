const Target = require('../models/Target');
const { validDate } = require('../utils/dateUtils');

exports.getTargets = async (req, res) => {
  try {
    const items = await Target.find({ user: req.user._id }).sort('completed dueDate');
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createTarget = async (req, res) => {
  try {
    const { title, dueDate } = req.body;
    if (!title || !title.trim()) return res.status(400).json({ message: 'Title is required' });
    if (!validDate(dueDate)) return res.status(400).json({ message: 'Invalid due date' });
    const item = await Target.create({ user: req.user._id, title, dueDate });
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateTarget = async (req, res) => {
  try {
    const item = await Target.findOne({ _id: req.params.id, user: req.user._id });
    if (!item) return res.status(404).json({ message: 'Target not found' });

    const { title, dueDate, completed } = req.body;
    if (typeof completed === 'boolean') {
      item.completed = completed;
      item.completedAt = completed ? new Date() : null;
    }
    if (title !== undefined) {
      if (!String(title).trim()) return res.status(400).json({ message: 'Title cannot be empty' });
      item.title = title;
    }
    if (dueDate !== undefined) {
      if (!validDate(dueDate)) return res.status(400).json({ message: 'Invalid due date' });
      item.dueDate = dueDate;
    }
    await item.save();
    res.json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteTarget = async (req, res) => {
  try {
    const item = await Target.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!item) return res.status(404).json({ message: 'Target not found' });
    res.json({ message: 'Target deleted' });
  } catch (err) {
    res.status(400).json({ message: 'Invalid target id' });
  }
};