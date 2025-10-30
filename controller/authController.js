const User = require('../models/user');
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'Strelema2025!';

const HARDCODED_USER = {
  name: 'Admin',
  phone: '7768860976',
  email: 'Strelema@2026',
  password: 'Strelema@2026'
};


// Register new user
exports.register = async (req, res) => {
    try {
        const { name, phone, email, password } = req.body;
        if (!name || !phone || !password) {
            return res.status(400).json({ message: 'Name, phone, and password are required.' });
        }
      

        const user = new User({ name, phone, email, password: password });
        await user.save();
        res.status(201).json({ status:true, message: 'User registered successfully.' });
    } catch (err) {
        res.status(500).json({ status:false, message: 'Server error', error: err.message });
    }
};



exports.login = async (req, res) => {
  try {
    const { phone, password } = req.body;

    // Basic validation
    if (!phone || !password) {
      return res.status(400).json({
        status: false,
        message: 'Phone and password are required.'
      });
    }

    // Check hardcoded credentials
    if (phone !== HARDCODED_USER.phone) {
      return res.status(401).json({
        status: false,
        message: 'Invalid phone number.'
      });
    }

    if (password !== HARDCODED_USER.password) {
      return res.status(401).json({
        status: false,
        message: 'Invalid password.'
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: 1, phone: HARDCODED_USER.phone },
      JWT_SECRET,
      { expiresIn: '1h' }
    );

    // Success response
    res.json({
      status: true,
      message: 'Login successful.',
      token,
      user: {
        id: 1,
        name: HARDCODED_USER.name,
        phone: HARDCODED_USER.phone,
        email: HARDCODED_USER.email
      }
    });

  } catch (err) {
    res.status(500).json({
      status: false,
      message: 'Server error',
      error: err.message
    });
  }
};