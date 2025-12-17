const express = require('express');
const User = require('./User');
const Style = require('./Style');
const Instructor = require('./Instructor');
const auth = require('./middleware');
const router = express.Router();

// Get all users (Admin only)
router.get('/users', auth, async (req, res) => {
  try {
    if (!req.user.isAdmin) {
      return res.status(403).json({ message: 'Admin access required' });
    }

    const users = await User.find({}, '-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete user (Admin only)
router.delete('/users/:id', auth, async (req, res) => {
  try {
    if (!req.user.isAdmin) {
      return res.status(403).json({ message: 'Admin access required' });
    }

    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get dashboard stats (Admin only)
router.get('/stats', auth, async (req, res) => {
  try {
    if (!req.user.isAdmin) {
      return res.status(403).json({ message: 'Admin access required' });
    }

    const totalUsers = await User.countDocuments();
    const totalStyles = await Style.countDocuments({ isActive: true });
    const totalInstructors = await Instructor.countDocuments({ isActive: true });
    
    const recentUsers = await User.find({}, '-password').sort({ createdAt: -1 }).limit(5);

    res.json({
      totalUsers,
      totalStyles,
      totalInstructors,
      recentUsers,
      chartData: [
        { name: 'Jan', users: 12, styles: 8 },
        { name: 'Feb', users: 19, styles: 10 },
        { name: 'Mar', users: 25, styles: 12 },
        { name: 'Apr', users: 32, styles: 15 },
        { name: 'May', users: 28, styles: 18 },
        { name: 'Jun', users: 35, styles: 20 }
      ]
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;