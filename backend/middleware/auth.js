const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

function auth(req, res, next) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
}

module.exports = auth;


//The auth middleware is for protected routes — routes that require the user to already be logged in, like the todo routes (GET /todos, POST /todos, etc.). 
// It checks for the presence of a JWT token in the cookies, verifies it

// Auth routes → no middleware needed (public)
// Todo routes → auth middleware (protected)
// Audit routes → auth + admin middleware (admin only)  