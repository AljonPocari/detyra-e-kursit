const express = require('express');
const router = express.Router();
const { getEquipment, getEquipmentById, createEquipment, updateEquipment, deleteEquipment } = require('../controllers/equipmentController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

router.use(protect);

router.get('/', getEquipment);
router.get('/:id', getEquipmentById);
router.post('/', adminOnly, createEquipment);
router.put('/:id', adminOnly, updateEquipment);
router.delete('/:id', adminOnly, deleteEquipment);

module.exports = router;
