const express = require('express');
const {
  getQuizzes, getQuizForAttempt, createQuiz, deleteQuiz, submitQuiz,
} = require('../controllers/quizController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getQuizzes);
router.get('/:id', protect, getQuizForAttempt);
router.post('/', protect, adminOnly, createQuiz);
router.delete('/:id', protect, adminOnly, deleteQuiz);
router.post('/:id/submit', protect, submitQuiz);
router.get('/', protect, getQuizzes);
module.exports = router;