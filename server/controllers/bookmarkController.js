const Bookmark = require('../models/Bookmark');

exports.getBookmarks = async (req, res) => {
  try {
    const items = await Bookmark.find({ user: req.user._id })
      .populate({ path: 'note', select: '-content', populate: { path: 'subject', select: 'name icon' } })
      .sort('-createdAt');
    res.json(items.filter((b) => b.note)); // skip bookmarks of deleted notes
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// toggle: adds if missing, removes if present
exports.toggleBookmark = async (req, res) => {
  try {
    const filter = { user: req.user._id, note: req.params.noteId };
    const existing = await Bookmark.findOne(filter);
    if (existing) {
      await existing.deleteOne();
      return res.json({ bookmarked: false });
    }
    await Bookmark.create(filter);
    res.status(201).json({ bookmarked: true });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};