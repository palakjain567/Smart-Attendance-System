// Path: backend/routes/student.js
const express = require('express');
const router = express.Router();
const { protect, roleCheck } = require('../middleware/authMiddleware');
const { markAttendance, getAttendanceHistory } = require('../controllers/studentController');

// All student routes require authentication and the 'student' role
router.use(protect);
router.use(roleCheck(['student']));

// Mark attendance
router.post('/attendance', markAttendance);

// Get attendance history
router.get('/attendance/history', getAttendanceHistory);

module.exports = router;