const Note = require('../models/Note');

// GET /api/notes?subject=ID&type=note&search=text&page=1&limit=10
exports.getNotes = async (req, res) => {
  try {
    const { subject, type, search } = req.query;
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const filter = {};
    if (subject) filter.subject = subject;
    if (type) filter.type = type;
    if (search) filter.title = { $regex: search, $options: 'i' };

    const total = await Note.countDocuments(filter);
    const notes = await Note.find(filter)
      .populate('subject', 'name icon')
      .select('-content')
      .sort('-createdAt')
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({ notes, page, pages: Math.ceil(total / limit), total });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id).populate('subject', 'name icon');
    if (!note) return res.status(404).json({ message: 'Note not found' });
    res.json(note);
  } catch (err) {
    res.status(400).json({ message: 'Invalid note id' });
  }
};

exports.createNote = async (req, res) => {
  try {
    const note = await Note.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json(note);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateNote = async (req, res) => {
  try {
    const note = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!note) return res.status(404).json({ message: 'Note not found' });
    res.json(note);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteNote = async (req, res) => {
  try {
    await Note.findByIdAndDelete(req.params.id);
    res.json({ message: 'Note deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};