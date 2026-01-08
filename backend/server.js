// Path: backend/server.js
const express = require('express');
const dotenv = require('dotenv').config();
const morgan = require('morgan');
const cors = require('cors');
const connectDB = require('./config/db');
const { errorHandler } = require('./middleware/errorHandler');

// Import routes
const authRoutes = require('./routes/auth');
const facultyRoutes = require('./routes/faculty');
const studentRoutes = require('./routes/student');
const adminRoutes = require('./routes/admin');

// Database connection
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Allow cross-origin requests from frontend
app.use(express.json()); // Body parser for raw JSON
app.use(express.urlencoded({ extended: false })); // Body parser for form data
app.use(morgan('dev')); // HTTP request logger

// TTL Index for ClassSession (automatic session expiry)
const ClassSession = require('./models/ClassSession');
// The TTL index will ensure documents are deleted after QR_EXPIRY_SECONDS of the 'createdAt' time.
ClassSession.collection.createIndex({ "createdAt": 1 }, { expireAfterSeconds: parseInt(process.env.QR_EXPIRY_SECONDS) });
console.log(`ClassSession TTL Index set to ${process.env.QR_EXPIRY_SECONDS} seconds.`);


// Test endpoint
app.get('/api/ping', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Smart Attendance Backend is running' });
});

// Route Mounts
app.use('/api/auth', authRoutes);
app.use('/api/faculty', facultyRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/admin', adminRoutes);

// Error Handler Middleware (must be last)
app.use(errorHandler);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));