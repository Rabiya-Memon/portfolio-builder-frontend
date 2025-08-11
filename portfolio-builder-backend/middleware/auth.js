// authMiddleware.js
const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  // Extract the token from the Authorization header
  const token = req.header('Authorization')?.replace('Bearer ', '');

  // If there's no token, return an unauthorized error
  if (!token) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  try {
    // Verify the token using the secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user data to the request object (req.user)
    req.user = decoded.user;

    // Proceed to the next middleware/route handler
    next();
  } catch (err) {
    // If the token is invalid or expired
    res.status(401).json({ msg: 'Token is not valid' });
  }
};

module.exports = authMiddleware;
