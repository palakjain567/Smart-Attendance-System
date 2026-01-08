// Path: backend/utils/qrcodeGenerator.js
const QRCode = require('qrcode');

/**
 * Generates a QR code string from session data and returns a Base64 image string.
 * @param {string} sessionId - The ID of the class session.
 * @returns {Promise<{qrString: string, qrBase64: string}>}
 */
const generateSessionQR = async (sessionId) => {
  // The QR string only needs to contain the Session ID, the client side will scan it.
  const qrString = sessionId;

  // Generate Base64 encoded QR code image
  const qrBase64 = await QRCode.toDataURL(qrString, {
    errorCorrectionLevel: 'H',
    type: 'image/png',
    margin: 1,
    scale: 8,
  });

  return { qrString, qrBase64 };
};

module.exports = { generateSessionQR };