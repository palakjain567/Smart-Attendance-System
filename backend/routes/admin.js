// Path: backend/routes/admin.js
const express = require('express');
const router = express.Router();
const { protect, roleCheck } = require('../middleware/authMiddleware');
const { generateReport } = require('../controllers/adminController');

// All admin routes require authentication and the 'admin' role
router.use(protect);
router.use(roleCheck(['admin']));

// Generate report (returns Excel file)
router.get('/report', generateReport);

module.exports = router;