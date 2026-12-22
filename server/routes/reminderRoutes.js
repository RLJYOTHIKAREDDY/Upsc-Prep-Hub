const express = require('express');
const {
  getReminders, createReminder, scheduleRevision, setDone, deleteReminder,
} = require('../controllers/reminderController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', protect, getReminders);
router.post('/', protect, createReminder);
router.post('/schedule', protect, scheduleRevision);
router.put('/:id/done', protect, setDone);
router.delete('/:id', protect, deleteReminder);

module.exports = router;