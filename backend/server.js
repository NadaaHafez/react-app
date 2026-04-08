require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');

const app = express();

// DOTENV variables
const allowedOrigin = process.env.ALLOWED_ORIGIN === 'true' ? true : process.env.ALLOWED_ORIGIN || true;
app.use(cors({ origin: allowedOrigin, credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(morgan('dev'));

mongoose.connect(process.env.MONGO_URL || 'mongodb://localhost:27017/myapp')
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.log('MongoDB error:', err));

mongoose.connection.on('error', (err) => console.log('MongoDB connection error:', err));
mongoose.connection.on('disconnected', () => console.log('MongoDB disconnected'));

const authRoutes = require('./routes/auth');
const todoRoutes = require('./routes/todos');
const auditRoutes = require('./routes/audit');
app.use('/api', authRoutes);
app.use('/api/todos', todoRoutes);
app.use('/api/audit', auditRoutes);

app.listen(5000, () => {
  console.log('Server running on port 5000');
})