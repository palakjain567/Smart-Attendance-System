const asyncHandler = require('express-async-handler');
const ClassSession = require('../models/ClassSession');
const Attendance = require('../models/Attendance');
const { generateSessionQR } = require('../utils/qrcodeGenerator');

// Create Session
const createSession = asyncHandler(async (req, res) => {
  const { className } = req.body;
  if (!className) { res.status(400); throw new Error('Class name required'); }

  const expiresAt = new Date(Date.now() + 180 * 1000); // 3 Mins expiry
  
  const session = await ClassSession.create({
    facultyId: req.user.id, className, expiresAt, qrString: 'temp'
  });
  
  const { qrString, qrBase64 } = await generateSessionQR(session._id.toString());
  session.qrString = qrString;
  await session.save();

  res.status(201).json({ sessionId: session._id, qrBase64 });
});

// NEW: Get Faculty Dashboard (Class List + Counts)
const getFacultyDashboard = asyncHandler(async (req, res) => {
    // Aaj subah se abhi tak ki classes
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const sessions = await ClassSession.find({
        facultyId: req.user.id,
        createdAt: { $gte: startOfDay }
    }).sort({ createdAt: -1 });

    const dashboardData = await Promise.all(sessions.map(async (session) => {
        const attendees = await Attendance.find({ sessionId: session._id })
                                .populate('studentId', 'name studentId');
        
        // Count Logic
        const presentCount = attendees.filter(a => a.status === 'Present' || a.status === 'Late').length;
        const absentCount = attendees.filter(a => a.status === 'Absent').length;

        return {
            id: session._id,
            className: session.className,
            time: session.createdAt,
            totalPresent: presentCount,
            totalAbsent: absentCount,
            students: attendees // Student List with names
        };
    }));

    res.json(dashboardData);
});

module.exports = { createSession, getFacultyDashboard };