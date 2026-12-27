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