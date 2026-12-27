const express = require('express');
const {
  getResources, createResource, updateResource, deleteResource,
} = require('../controllers/resourceController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getResources);
router.post('/', protect, adminOnly, createResource);
router.put('/:id', protect, adminOnly, updateResource);
router.delete('/:id', protect, adminOnly, deleteResource);
router.get('/', protect, getResources);

module.exports = router;