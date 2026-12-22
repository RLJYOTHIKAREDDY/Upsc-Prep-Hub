const Reminder = require('../models/Reminder');
const Note = require('../models/Note');
const { validDate, addDays } = require('../utils/dateUtils');

const GAPS = [1, 3, 7, 30]; // days after today

exports.getReminders = async (req, res) => {
  try {
    const items = await Reminder.find({ user: req.user._id })
      .populate('note', 'title')
      .sort('done remindOn');
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createReminder = async (req, res) => {
  try {
    const { title, remindOn } = req.body;
    if (!title || !title.trim()) return res.status(400).json({ message: 'Title is required' });
    if (!validDate(remindOn)) return res.status(400).json({ message: 'Invalid date' });
    const item = await Reminder.create({ user: req.user._id, title, remindOn });
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Creates revision reminders for a note at +1, +3, +7 and +30 days
exports.scheduleRevision = async (req, res) => {
  try {
    const { note, today } = req.body;
    if (!validDate(today)) return res.status(400).json({ message: 'today=YYYY-MM-DD is required' });

    const found = await Note.findById(note).select('title');
    if (!found) return res.status(404).json({ message: 'Note not found' });

    const pending = await Reminder.countDocuments({ user: req.user._id, note: found._id, done: false });
    if (pending > 0)
      return res.status(400).json({ message: 'Revision is already scheduled for this note' });

    const docs = GAPS.map((g) => ({
      user: req.user._id,
      note: found._id,
      title: `Revise: ${found.title}`,
      remindOn: addDays(today, g),
    }));
    await Reminder.insertMany(docs);
    res.status(201).json({ message: 'Revision scheduled', dates: docs.map((d) => d.remindOn) });
  } catch (err) {
    res.status(400).json({ message: 'Could not schedule revision' });
  }
};

exports.setDone = async (req, res) => {
  try {
    const done = req.body.done !== false;
    const item = await Reminder.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { done },
      { new: true }
    );
    if (!item) return res.status(404).json({ message: 'Reminder not found' });
    res.json(item);
  } catch (err) {
    res.status(400).json({ message: 'Invalid reminder id' });
  }
};

exports.deleteReminder = async (req, res) => {
  try {
    const item = await Reminder.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!item) return res.status(404).json({ message: 'Reminder not found' });
    res.json({ message: 'Reminder deleted' });
  } catch (err) {
    res.status(400).json({ message: 'Invalid reminder id' });
  }
};