// backend/services/otpService.js
const speakeasy = require('speakeasy');
const nodemailer = require('nodemailer');

// Configure Nodemailer transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'tahmoushranim@gmail.com',
    pass: 'R@n!m2oo5', 
  },
});

// Generate OTP (TOTP)
exports.generateOTP = (email) => {
  const secret = speakeasy.generateSecret({ length: 20 });
  
  // Store the secret in the database for the user (you can store it securely in the database)
  // For simplicity, we will use a mock database object (in a real system, save it to the DB)
  const user = { email, secret: secret.base32 };

  // Generate the OTP based on the secret
  const token = speakeasy.totp({
    secret: user.secret,
    encoding: 'base32',
  });

  return { token, secret: user.secret };
};

// Send OTP to user’s email
exports.sendOTP = async (email, otp) => {
  try {
    const info = await transporter.sendMail({
      from: 'your-email@gmail.com', // Sender address
      to: email, // Recipient address
      subject: 'Your OTP Code',
      text: `Your OTP code is: ${otp}`, // Message body
    });

    console.log('OTP sent:', info.messageId);
  } catch (error) {
    console.error('Error sending OTP:', error);
  }
};