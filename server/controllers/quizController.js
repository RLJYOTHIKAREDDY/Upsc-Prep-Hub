const Quiz = require('../models/Quiz');
const Result = require('../models/Result');

// List: no answers, only question count
exports.getQuizzes = async (req, res) => {
  try {
    const { type, subject, scope } = req.query;
    const filter = {};
    if (type) filter.type = type;
    if (subject) filter.subject = subject;
    if (scope === 'all' || scope === 'subject') filter.scope = scope;

    const quizzes = await Quiz.find(filter)
      .select('-questions.options -questions.correctIndex -questions.explanation')
      .populate('subject', 'name icon')
      .sort('-createdAt')
      .lean();

    res.json(quizzes.map(({ questions, ...q }) => ({ ...q, questionCount: questions.length })));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// For attempting: correct answers and explanations are removed
exports.getQuizForAttempt = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id)
      .select('-questions.correctIndex -questions.explanation');
    if (!quiz) return res.status(404).json({ message: 'Test not found' });
    res.json(quiz);
  } catch (err) {
    res.status(400).json({ message: 'Invalid test id' });
  }
};

exports.createQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ _id: quiz._id, title: quiz.title, questionCount: quiz.questions.length });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteQuiz = async (req, res) => {
  try {
    await Quiz.findByIdAndDelete(req.params.id);
    res.json({ message: 'Test deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Scoring happens on the server
exports.submitQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ message: 'Test not found' });

    const submitted = Array.isArray(req.body.answers) ? req.body.answers : [];
    let correct = 0, wrong = 0, skipped = 0;

    const answers = quiz.questions.map((q, i) => {
      const sel = submitted[i];
      const valid = Number.isInteger(sel) && sel >= 0 && sel < q.options.length;
      if (!valid) { skipped++; return { selected: null, isCorrect: false }; }
      if (sel === q.correctIndex) { correct++; return { selected: sel, isCorrect: true }; }
      wrong++;
      return { selected: sel, isCorrect: false };
    });

    const score = Math.round((correct - wrong * quiz.negativeMarking) * 100) / 100;
    const timeTaken = Math.max(0, Number(req.body.timeTaken) || 0);

    const result = await Result.create({
      user: req.user._id,
      quiz: quiz._id,
      quizTitle: quiz.title,
      quizType: quiz.type,
      score,
      total: quiz.questions.length,
      correct, wrong, skipped, timeTaken, answers,
    });

    res.status(201).json({ resultId: result._id });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};