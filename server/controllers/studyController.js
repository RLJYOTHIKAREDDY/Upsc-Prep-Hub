const StudySession = require('../models/StudySession');

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const toDay = (s) => {
  const [y, m, d] = s.split('-').map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / 86400000);
};
const toDate = (n) => new Date(n * 86400000).toISOString().slice(0, 10);
const validDate = (s) => typeof s === 'string' && DATE_RE.test(s) && toDate(toDay(s)) === s;

exports.addSession = async (req, res) => {
  try {
    const { date, subject } = req.body;
    const seconds = Math.round(Number(req.body.seconds));

    if (!validDate(date)) return res.status(400).json({ message: 'Invalid date' });
    if (toDay(date) > toDay(new Date().toISOString().slice(0, 10)) + 1)
      return res.status(400).json({ message: 'Date cannot be in the future' });
    if (!(seconds >= 60 && seconds <= 43200))
      return res.status(400).json({ message: 'A session must be between 1 minute and 12 hours' });

    const data = { user: req.user._id, date, seconds };
    if (subject) data.subject = subject;

    const session = await StudySession.create(data);
    res.status(201).json(session);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// GET /api/study/summary?today=YYYY-MM-DD
exports.getSummary = async (req, res) => {
  try {
    const today = req.query.today;
    if (!validDate(today)) return res.status(400).json({ message: 'today=YYYY-MM-DD is required' });

    const rows = await StudySession.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: '$date', seconds: { $sum: '$seconds' } } },
    ]);
    const byDate = {};
    rows.forEach((r) => { byDate[r._id] = r.seconds; });

    const t = toDay(today);

    // current streak
    let current = 0;
    let cursor = byDate[today] ? t : t - 1; // today not studied yet: streak still alive via yesterday
    while (byDate[toDate(cursor)]) { current++; cursor--; }

    // longest streak
    const days = Object.keys(byDate).map(toDay).sort((a, b) => a - b);
    let longest = 0, run = 0, prev = null;
    for (const d of days) {
      run = prev !== null && d === prev + 1 ? run + 1 : 1;
      longest = Math.max(longest, run);
      prev = d;
    }

    const last7 = [];
    for (let i = 6; i >= 0; i--) {
      const date = toDate(t - i);
      last7.push({ date, seconds: byDate[date] || 0 });
    }

    const month = today.slice(0, 7);
    const monthSeconds = rows.filter((r) => r._id.startsWith(month)).reduce((a, r) => a + r.seconds, 0);
    const totalSeconds = rows.reduce((a, r) => a + r.seconds, 0);

    res.json({
      todaySeconds: byDate[today] || 0,
      currentStreak: current,
      longestStreak: longest,
      activeDays: rows.length,
      totalSeconds,
      monthSeconds,
      last7,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getRecent = async (req, res) => {
  try {
    const items = await StudySession.find({ user: req.user._id })
      .populate('subject', 'name icon')
      .sort('-createdAt')
      .limit(10);
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteSession = async (req, res) => {
  try {
    const item = await StudySession.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!item) return res.status(404).json({ message: 'Session not found' });
    res.json({ message: 'Session deleted' });
  } catch (err) {
    res.status(400).json({ message: 'Invalid session id' });
  }
};