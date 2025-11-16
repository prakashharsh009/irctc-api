const jwt = require('jsonwebtoken');
const JWT_SECRET = 'supersecret123'; // must match your login code

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authorization token missing or invalid' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    console.log('✅ Middleware >> Decoded JWT:', decoded); // 🔍 DEBUG

    // ✅ Properly attach both userId and role
    req.user = {
      userId: decoded.userId,
      role: decoded.role
    };

    next(); // continue after setting req.user
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};
