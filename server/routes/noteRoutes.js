const express = require('express');
const { getNotes, getNote, createNote, updateNote, deleteNote } = require('../controllers/noteController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getNotes);
router.get('/:id', getNote);
router.post('/', protect, adminOnly, createNote);
router.put('/:id', protect, adminOnly, updateNote);
router.delete('/:id', protect, adminOnly, deleteNote);
router.get('/', protect, getNotes);
router.get('/:id', protect, getNote);

module.exports = router;