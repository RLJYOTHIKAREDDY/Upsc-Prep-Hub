const StudySession = require('../models/StudySession');
const Result = require('../models/Result');
const Target = require('../models/Target');
const Reminder = require('../models/Reminder');
const Bookmark = require('../models/Bookmark');
const { validDate } = require('../utils/dateUtils');

// GET /api/dashboard?today=YYYY-MM-DD
exports.getDashboard = async (req, res) => {
  try {
    const today = req.query.today;
    if (!validDate(today)) return res.status(400).json({ message: 'today=YYYY-MM-DD is required' });

    const user = req.user._id;
    const month = today.slice(0, 7);
    const [y, m] = month.split('-').map(Number);
    const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();
    const monthMatch = { user, date: { $regex: `^${month}` } };

    // study time per day this month
    const dayRows = await StudySession.aggregate([
      { $match: monthMatch },
      { $group: { _id: '$date', seconds: { $sum: '$seconds' } } },
    ]);
    const byDay = {};
    dayRows.forEach((r) => { byDay[r._id] = r.seconds; });
    const monthDaily = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const date = `${month}-${String(d).padStart(2, '0')}`;
      monthDaily.push({ date, seconds: byDay[date] || 0 });
    }

    // study time per subject this month
    const subjectRows = await StudySession.aggregate([
      { $match: monthMatch },
      { $group: { _id: '$subject', seconds: { $sum: '$seconds' } } },
      { $lookup: { from: 'subjects', localField: '_id', foreignField: '_id', as: 'subject' } },
      { $sort: { seconds: -1 } },
    ]);
    const subjectTime = subjectRows.map((r) => ({
      name: r.subject[0]?.name || 'No subject',
      seconds: r.seconds,
    }));

    // tests
    const results = await Result.find({ user }).select('quizTitle score total correct createdAt').sort('-createdAt');
    const accuracy = (r) => (r.total ? (r.correct / r.total) * 100 : 0);
    const averageAccuracy = results.length
      ? Math.round(results.reduce((a, r) => a + accuracy(r), 0) / results.length)
      : 0;
    const trend = results.slice(0, 10).reverse().map((r) => ({
      title: r.quizTitle,
      accuracy: Math.round(accuracy(r)),
      date: r.createdAt,
    }));

    // targets and reminders
    const [open, overdue, dueToday, completed, dueNow, upcoming, bookmarks] = await Promise.all([
      Target.countDocuments({ user, completed: false }),
      Target.countDocuments({ user, completed: false, dueDate: { $lt: today } }),
      Target.countDocuments({ user, completed: false, dueDate: today }),
      Target.countDocuments({ user, completed: true }),
      Reminder.countDocuments({ user, done: false, remindOn: { $lte: today } }),
      Reminder.countDocuments({ user, done: false, remindOn: { $gt: today } }),
      Bookmark.countDocuments({ user }),
    ]);

    res.json({
      monthDaily,
      subjectTime,
      tests: { attempts: results.length, averageAccuracy, trend },
      targets: { open, overdue, dueToday, completed },
      reminders: { dueNow, upcoming },
      bookmarks,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};