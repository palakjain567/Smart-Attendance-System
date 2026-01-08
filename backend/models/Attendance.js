// Path: backend/models/Attendance.js
const mongoose = require('mongoose');

const AttendanceSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  sessionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ClassSession',
    required: true,
  },
  // Location data at the time of marking attendance
  lat: { type: Number, required: true },
  lng: { type: Number, required: true },
  // Status will indicate if they were in the allowed zone
  status: {
    type: String,
    enum: ['Present', 'Absent', 'Location_Missmatch'],
    default: 'Location_Missmatch',
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

// Ensure a student can only mark attendance ONCE per session
AttendanceSchema.index({ studentId: 1, sessionId: 1 }, { unique: true });

const Attendance = mongoose.model('Attendance', AttendanceSchema);

module.exports = Attendance;