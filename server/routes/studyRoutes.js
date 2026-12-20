const express = require('express');
const { addSession, getSummary, getRecent, deleteSession } = require('../controllers/studyController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, addSession);
router.get('/summary', protect, getSummary);
router.get('/recent', protect, getRecent);
router.delete('/:id', protect, deleteSession);

module.exports = router;