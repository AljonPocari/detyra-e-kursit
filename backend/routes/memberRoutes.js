const express = require('express');
const router = express.Router();
const { getMembers, getMember, createMember, updateMember, deleteMember } = require('../controllers/memberController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

router.use(protect); // all routes require login

router.get('/', getMembers);
router.get('/:id', getMember);
router.post('/', adminOnly, createMember);
router.put('/:id', adminOnly, updateMember);
router.delete('/:id', adminOnly, deleteMember);

module.exports = router;
