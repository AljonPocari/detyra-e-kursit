const GymClass = require('../models/GymClass');

const getClasses = async (req, res) => {
  try {
    const classes = await GymClass.find().sort({ createdAt: -1 });
    res.json(classes);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const getClass = async (req, res) => {
  try {
    const gymClass = await GymClass.findById(req.params.id);
    if (!gymClass) return res.status(404).json({ message: 'Class not found' });
    res.json(gymClass);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const createClass = async (req, res) => {
  try {
    const gymClass = await GymClass.create(req.body);
    res.status(201).json(gymClass);
  } catch (err) { res.status(400).json({ message: err.message }); }
};

const updateClass = async (req, res) => {
  try {
    const gymClass = await GymClass.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!gymClass) return res.status(404).json({ message: 'Class not found' });
    res.json(gymClass);
  } catch (err) { res.status(400).json({ message: err.message }); }
};

const deleteClass = async (req, res) => {
  try {
    const gymClass = await GymClass.findByIdAndDelete(req.params.id);
    if (!gymClass) return res.status(404).json({ message: 'Class not found' });
    res.json({ message: 'Class deleted successfully' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

module.exports = { getClasses, getClass, createClass, updateClass, deleteClass };
