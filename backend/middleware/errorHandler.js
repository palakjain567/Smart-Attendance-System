// Path: backend/middleware/errorHandler.js

const errorHandler = (err, req, res, next) => {
  // Check if response has already been sent
  if (res.headersSent) {
    return next(err);
  }

  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  res.status(statusCode).json({
    message: err.message,
    // In development, send the stack trace for debugging
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    // Add custom error code if available
    code: err.code || null
  });
};

module.exports = { errorHandler };