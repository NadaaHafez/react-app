const AuditLog = require('../models/AuditLog');

async function logAction(userId, action, resource, resourceId, details) {
  try {
    await AuditLog.create({ user: userId, action, resource, resourceId, details });
  } catch (err) {
    console.error('Audit log error:', err);
  }
}

module.exports = { logAction };
