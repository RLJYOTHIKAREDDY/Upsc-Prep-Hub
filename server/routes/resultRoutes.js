const express = require('express');
const { getMyResults, getResult } = require('../controllers/resultController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', protect, getMyResults);
router.get('/:id', protect, getResult);

module.exports = router;