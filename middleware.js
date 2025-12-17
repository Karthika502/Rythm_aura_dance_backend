const jwt = require('jsonwebtoken');
const User = require('./User');

const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ message: 'No token, authorization denied' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId);
    
    if (!user) {
      return res.status(401).json({ message: 'Token is not valid' });
    }

    // Check session timeout (5 minutes)
    const now = new Date();
    const lastActivity = new Date(user.lastActivity);
    const timeDiff = now - lastActivity;
    
    if (timeDiff > 300000) { // 5 minutes in milliseconds
      return res.status(401).json({ message: 'Session expired' });
    }

    // Update last activity
    user.lastActivity = now;
    await user.save();

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

module.exports = auth;