const express = require('express');
const Style = require('./Style');
const auth = require('./middleware');
const router = express.Router();

// Get all styles
router.get('/', async (req, res) => {
  try {
    const styles = await Style.find({ isActive: true });
    res.json(styles);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add style (Admin only)
router.post('/', auth, async (req, res) => {
  try {
    const { name, description, image, difficulty, duration } = req.body;
    
    if (!req.user.isAdmin) {
      return res.status(403).json({ message: 'Admin access required' });
    }

    const style = new Style({ name, description, image, difficulty, duration });
    await style.save();
    
    res.status(201).json({ message: 'Style added successfully', style });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update style (Admin only)
router.put('/:id', auth, async (req, res) => {
  try {
    if (!req.user.isAdmin) {
      return res.status(403).json({ message: 'Admin access required' });
    }

    const style = await Style.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!style) {
      return res.status(404).json({ message: 'Style not found' });
    }
    
    res.json({ message: 'Style updated successfully', style });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete style (Admin only)
router.delete('/:id', auth, async (req, res) => {
  try {
    if (!req.user.isAdmin) {
      return res.status(403).json({ message: 'Admin access required' });
    }

    await Style.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ message: 'Style deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;