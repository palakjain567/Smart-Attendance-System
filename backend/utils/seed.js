// Path: backend/utils/seed.js
const dotenv = require('dotenv').config({ path: '../.env' });
const connectDB = require('../config/db');
const User = require('../models/User');
const ClassSession = require('../models/ClassSession');
const { generateSessionQR } = require('./qrcodeGenerator');

// Connect to the database
connectDB();

const seedData = async () => {
  try {
    // Clear existing data (optional, but good for clean testing)
    await User.deleteMany();
    await ClassSession.deleteMany();
    console.log('✅ Existing data cleared.');

    // 1. Create Users
    const adminUser = await User.create({
        name: 'Admin JECRC',
        email: 'admin@jecrc.ac.in',
        password: '123456', // Hashed by pre-save hook
        role: 'admin',
        employeeId: 'ADM001',
    });
    
    const facultyUser = await User.create({
        name: 'Dr. Neha Sharma',
        email: 'faculty@jecrc.ac.in',
        password: '123456', // Hashed by pre-save hook
        role: 'faculty',
        employeeId: 'FAC001',
    });

    const students = await User.insertMany([
      { name: 'Student Alpha', email: 'alpha@student.com', password: '123456', role: 'student', studentId: '2023CS001' },
      { name: 'Student Beta', email: 'beta@student.com', password: '123456', role: 'student', studentId: '2023CS002' },
      { name: 'Student Gamma', email: 'gamma@student.com', password: '123456', role: 'student', studentId: '2023CS003' },
    ]);

    console.log(`✅ ${await User.countDocuments()} users created (1 Admin, 1 Faculty, 3 Students).`);

    // 2. Create a Class Session (valid for 3 minutes from now)
    const qrExpirySeconds = parseInt(process.env.QR_EXPIRY_SECONDS, 10) || 180;
    const expiresAt = new Date(Date.now() + qrExpirySeconds * 1000);
    
    // Create session (use faculty ID)
    let session = await ClassSession.create({
        facultyId: facultyUser._id,
        className: 'CS-405 Database Management Systems',
        expiresAt: expiresAt,
        qrString: 'temp', 
    });
    
    // Generate QR using the session ID
    const { qrString, qrBase64 } = await generateSessionQR(session._id.toString());
    session.qrString = qrString;
    await session.save();

    console.log(`✅ Class Session created: ${session.className}`);
    console.log(`   - SESSION ID (QR String): ${session.qrString}`);
    console.log(`   - Expires At: ${session.expiresAt.toLocaleString()}`);

    process.exit(0); // Success
  } catch (error) {
    console.error(`🚨 Error during seeding: ${error.message}`);
    process.exit(1); // Failure
  }
};

seedData();