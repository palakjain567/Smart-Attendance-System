// Path: backend/models/ClassSession.js
const mongoose = require('mongoose');

const ClassSessionSchema = new mongoose.Schema({
  facultyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  className: {
    type: String,
    required: true,
  },
  // The unique string encoded in the QR code (often the _id itself, but stored explicitly)
  qrString: {
    type: String,
    required: true,
    unique: true,
  },
  // Index for automatic removal after expiry
  createdAt: {
    type: Date,
    default: Date.now,
    // TTL index: documents expire after QR_EXPIRY_SECONDS (configured in server.js/index)
  },
  expiresAt: {
    type: Date,
    required: true,
  },
}, { timestamps: true });

const ClassSession = mongoose.model('ClassSession', ClassSessionSchema);

module.exports = ClassSession;