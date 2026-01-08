// Path: backend/controllers/adminController.js
const asyncHandler = require('express-async-handler');
const ClassSession = require('../models/ClassSession');
const Attendance = require('../models/Attendance');
const User = require('../models/User');
const xlsx = require('xlsx');

// @desc    Generate a comprehensive attendance report for a date range
// @route   GET /api/admin/report?start=YYYY-MM-DD&end=YYYY-MM-DD
// @access  Private/Admin
const generateReport = asyncHandler(async (req, res) => {
  const { start, end } = req.query;

  if (!start || !end) {
    res.status(400);
    throw new Error('Please provide start and end dates (YYYY-MM-DD)');
  }

  const startDate = new Date(start);
  // Set end date to the end of the day
  const endDate = new Date(new Date(end).setHours(23, 59, 59, 999));

  if (isNaN(startDate) || isNaN(endDate)) {
    res.status(400);
    throw new Error('Invalid date format');
  }

  // 1. Get relevant sessions
  const sessions = await ClassSession.find({
    createdAt: { $gte: startDate, $lte: endDate },
  }).populate('facultyId', 'name employeeId');
  
  const sessionIds = sessions.map(s => s._id);

  // 2. Get attendance for those sessions
  const attendanceRecords = await Attendance.find({ sessionId: { $in: sessionIds } })
    .populate('studentId', 'name studentId email')
    .populate('sessionId', 'className createdAt');
    
  // 3. Transform data for Excel
  const reportData = attendanceRecords.map(record => ({
    'Class Name': record.sessionId.className,
    'Session Date': record.sessionId.createdAt.toLocaleDateString(),
    'Time Marked': record.timestamp.toLocaleTimeString(),
    'Student Name': record.studentId.name,
    'Student ID': record.studentId.studentId || 'N/A',
    'Student Email': record.studentId.email,
    'Status': record.status,
    'Marked Latitude': record.lat,
    'Marked Longitude': record.lng,
  }));

  // Create Excel workbook
  const workSheet = xlsx.utils.json_to_sheet(reportData);
  const workBook = xlsx.utils.book_new();
  xlsx.utils.book_append_sheet(workBook, workSheet, 'Attendance Report');
  
  // Write buffer
  const buffer = xlsx.write(workBook, { type: 'buffer', bookType: 'xlsx' });

  // Send the file
  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.setHeader('Content-Disposition', `attachment; filename=Attendance_Report_${start}_to_${end}.xlsx`);
  res.send(buffer);
});

module.exports = {
  generateReport,
};