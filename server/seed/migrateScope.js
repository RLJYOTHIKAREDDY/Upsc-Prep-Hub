require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const Quiz = require('../models/Quiz');

(async () => {
  await mongoose.connect(process.env.MONGO_URI);

  // previous papers: all subjects, no subject link
  const a = await Quiz.updateMany(
    { type: 'previous-paper' },
    { $set: { scope: 'all' }, $unset: { subject: '' } }
  );
  // quizzes and mocks that already have a subject: each-subject tests
  const b = await Quiz.updateMany(
    { type: { $in: ['quiz', 'mock'] }, subject: { $exists: true, $ne: null } },
    { $set: { scope: 'subject' } }
  );
  // everything else: all subjects
  const c = await Quiz.updateMany({ scope: { $exists: false } }, { $set: { scope: 'all' } });

  console.log(`Papers: ${a.modifiedCount}, subject tests: ${b.modifiedCount}, others: ${c.modifiedCount}`);
  await mongoose.disconnect();
})().catch((e) => { console.error(e.message); process.exit(1); });