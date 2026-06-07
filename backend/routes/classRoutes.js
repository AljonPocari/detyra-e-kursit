const express = require('express');
const router = express.Router();
const { getClasses, getClass, createClass, updateClass, deleteClass } = require('../controllers/classController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

router.use(protect);

router.get('/', getClasses);
router.get('/:id', getClass);
router.post('/', adminOnly, createClass);
router.put('/:id', adminOnly, updateClass);
router.delete('/:id', adminOnly, deleteClass);

module.exports = router;
