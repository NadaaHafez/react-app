const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema({
    user: {type: String, required: true}, // Store user ID or email
    email: {type: String}, 
    action: {type: String, required: true}, // LOGIN, LOGOUT, REGISTER, CREATE_TODO, UPDATE_TODO, DELETE_TODO
    resource: {type: String}, // Todo, User
    resourceId: {type: String},
    details: {type: String},

}, {timestamps: true})

module.exports = mongoose.model('AuditLog', auditLogSchema);
