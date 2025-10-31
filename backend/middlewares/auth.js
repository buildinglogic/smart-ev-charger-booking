// backend/middlewares/auth.js
const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  // Expect token in Authorization header as "Bearer TOKEN"
  const authHeader = req.header('Authorization');
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token, authorization denied' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Contains userId and isAdmin
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
  }
};
