const express = require('express');
const { getTargets, createTarget, updateTarget, deleteTarget } = require('../controllers/targetController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', protect, getTargets);
router.post('/', protect, createTarget);
router.put('/:id', protect, updateTarget);
router.delete('/:id', protect, deleteTarget);

module.exports = router;