const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const speakeasy = require('speakeasy');
const nodemailer = require('nodemailer');
const User = require('../models/userModel'); // Import User model
const otpService = require('../services/otpService'); // OTP service to generate and send OTPs

// Register User (No change needed)
exports.register = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role: 'user', // Default role
      isMFAEnabled: false, // MFA default disabled
    });

    await newUser.save();

    const token = jwt.sign({ userId: newUser._id, email }, 'secret_key', { expiresIn: '1h' });

    res.status(201).json({
      message: 'User registered successfully',
      token,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error registering user', error: error.message });
  }
};

// Login User (with MFA handling)
exports.login = async (req, res) => {
  const { email, password, otp } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    if (user.isMFAEnabled) {
      // Generate OTP and send it to the user's email
      const { token, secret } = otpService.generateOTP(email);
      await otpService.sendOTP(email, token);

      // Store secret in the database for this user (temporary for testing, in production use secure storage)
      user.mfaSecret = secret;
      await user.save();

      return res.status(200).json({
        message: 'OTP sent to email. Please verify to complete login.',
        otpRequired: true, // Indicating that OTP is required
      });
    }

    const token = jwt.sign({ userId: user._id, email }, 'secret_key', { expiresIn: '1h' });
    res.status(200).json({
      message: 'Login successful',
      token,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error during login', error: error.message });
  }
};

// Verify OTP during login
exports.verifyOTP = async (req, res) => {
  const { email, otp } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user || !user.mfaSecret) {
      return res.status(400).json({ message: 'No MFA secret found for this user' });
    }

    const verified = speakeasy.totp.verify({
      secret: user.mfaSecret,
      encoding: 'base32',
      token: otp,
    });

    if (!verified) {
      return res.status(400).json({ message: 'Invalid OTP' });
    }

    const token = jwt.sign({ userId: user._id, email }, 'secret_key', { expiresIn: '1h' });
    res.status(200).json({
      message: 'OTP verified successfully',
      token,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error verifying OTP', error: error.message });
  }
};