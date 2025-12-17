const express = require('express');
const Instructor = require('./Instructor');
const auth = require('./middleware');
const router = express.Router();

// Get all instructors
router.get('/', async (req, res) => {
  try {
    const instructors = await Instructor.find({ isActive: true });
    res.json(instructors);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add instructor (Admin only)
router.post('/', auth, async (req, res) => {
  try {
    const { name, speciality, experience, image, bio } = req.body;
    
    if (!req.user.isAdmin) {
      return res.status(403).json({ message: 'Admin access required' });
    }

    const instructor = new Instructor({ name, speciality, experience, image, bio });
    await instructor.save();
    
    res.status(201).json({ message: 'Instructor added successfully', instructor });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update instructor (Admin only)
router.put('/:id', auth, async (req, res) => {
  try {
    if (!req.user.isAdmin) {
      return res.status(403).json({ message: 'Admin access required' });
    }

    const instructor = await Instructor.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!instructor) {
      return res.status(404).json({ message: 'Instructor not found' });
    }
    
    res.json({ message: 'Instructor updated successfully', instructor });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete instructor (Admin only)
router.delete('/:id', auth, async (req, res) => {
  try {
    if (!req.user.isAdmin) {
      return res.status(403).json({ message: 'Admin access required' });
    }

    await Instructor.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ message: 'Instructor deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;