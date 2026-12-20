const Result = require('../models/Result');
const Quiz = require('../models/Quiz');

exports.getMyResults = async (req, res) => {
  try {
    const results = await Result.find({ user: req.user._id }).select('-answers').sort('-createdAt');
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// One result with a full review (correct answers and explanations)
exports.getResult = async (req, res) => {
  try {
    const result = await Result.findOne({ _id: req.params.id, user: req.user._id }).lean();
    if (!result) return res.status(404).json({ message: 'Result not found' });

    const quiz = await Quiz.findById(result.quiz).lean();
    const review = quiz
      ? quiz.questions.map((q, i) => ({
          text: q.text,
          options: q.options,
          correctIndex: q.correctIndex,
          explanation: q.explanation,
          selected: result.answers[i]?.selected ?? null,
          isCorrect: result.answers[i]?.isCorrect || false,
        }))
      : [];

    res.json({ ...result, review });
  } catch (err) {
    res.status(400).json({ message: 'Invalid result id' });
  }
};