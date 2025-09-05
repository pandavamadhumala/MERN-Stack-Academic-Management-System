const express = require('express');
const authMiddleware = require('./middleware/authMiddleware');
const router = express.Router();

// Protected route for teacher dashboard
router.get('/dashboard', authMiddleware, (req, res) => {
  if (req.user.role === 'teacher') {
    res.json({ message: 'Teacher Dashboard', user: req.user });
  } else {
    res.status(403).json({ message: 'Access denied. Not a teacher.' });
  }
});

module.exports = router;
