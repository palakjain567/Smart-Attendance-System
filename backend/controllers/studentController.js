const asyncHandler = require('express-async-handler');
const Attendance = require('../models/Attendance');
const ClassSession = require('../models/ClassSession');
const { isWithinRadius } = require('../utils/geo');

// JECRC Coordinates (Fixed)
const JECRC_LAT = 26.8123;
const JECRC_LNG = 75.8940;
const RADIUS_METERS = 150;
const LATE_BUFFER_MINUTES = 15; // 15 min baad Late

const markAttendance = asyncHandler(async (req, res) => {
  const { sessionId, lat, lng } = req.body;

  const session = await ClassSession.findById(sessionId);
  if (!session) { res.status(404); throw new Error('Session not found'); }

  // Expiry Check
  if (new Date() > session.expiresAt) { res.status(400); throw new Error('QR Code Expired'); }

  // Duplicate Check
  const existing = await Attendance.findOne({ studentId: req.user.id, sessionId });
  if (existing) { res.status(400); throw new Error('Already Marked'); }

  // --- MAIN LOGIC START ---
  const isInside = isWithinRadius(parseFloat(lat), parseFloat(lng), JECRC_LAT, JECRC_LNG, RADIUS_METERS);
  
  const now = new Date();
  const sessionStart = new Date(session.createdAt);
  const isLate = now > new Date(sessionStart.getTime() + LATE_BUFFER_MINUTES * 60000);

  let status = 'Present';
  let message = '✅ Attendance Marked Successfully!';

  if (!isInside) {
      status = 'Absent'; // 150m ke bahar
      message = '⚠️ Marked ABSENT: You are outside JECRC Campus.';
  } else if (isLate) {
      status = 'Late'; // 15 min late
      message = '⚠️ Marked LATE: You checked in after 15 mins.';
  }
  // --- MAIN LOGIC END ---

  await Attendance.create({
    studentId: req.user.id,
    sessionId,
    lat,
    lng,
    status
  });

  res.status(201).json({ message, status });
});

const getAttendanceHistory = asyncHandler(async (req, res) => {
    const history = await Attendance.find({ studentId: req.user.id })
        .populate('sessionId', 'className expiresAt')
        .sort({ timestamp: -1 });
    res.status(200).json(history);
});

module.exports = { markAttendance, getAttendanceHistory };