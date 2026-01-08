const express = require('express');
const router = express.Router();
const { protect, roleCheck } = require('../middleware/authMiddleware');

// IMPORT UPDATE: Yahan 'getFacultyDashboard' add kiya hai
const { createSession, getFacultyDashboard } = require('../controllers/facultyController');

// Saare routes protect rahenge (Sirf Faculty ke liye)
router.use(protect);
router.use(roleCheck(['faculty']));

// --- NEW ROUTE (Jo aapko add karna tha) ---
router.get('/dashboard', getFacultyDashboard);

// --- OLD ROUTE (Session create karne wala) ---
router.post('/session', createSession);

module.exports = router;