const User = require('../models/User');

async function admin(req, res, next) {
  try {
    const user = await User.findById(req.user.id);
    if (!user || user.role !== 'admin') {
      return res.status(403).json({ message: 'Admin access required' });
    }
    next();
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
}

module.exports = admin;


// The admin middleware checks if the logged-in user has an admin role. It's used for routes that should only be accessible by admins, like the audit log route (GET /audit). It looks up the user in the database using the ID from the auth middleware and checks their role. If they're not an admin, it returns a 403 Forbidden response.