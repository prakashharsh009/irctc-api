const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable is required');
}

// Register new user
exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: 'Email already registered' });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role: role || 'user'
    });

    await newUser.save();

    res.status(201).json({ message: 'Registration successful' });
  } catch (err) {
    // Don't expose internal error details
    res.status(500).json({ error: 'Registration failed. Please try again.' });
  }
};

// Login user
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid email or password' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid email or password' });

     const token = jwt.sign(
  { userId: user._id, role: user.role },  // ✅ role must be included
  JWT_SECRET,
  { expiresIn: '1d' }
);


    // ✅ Only one response!
    res.status(200).json({ message: 'Login successful', token });

  } catch (err) {
    // Don't expose internal error details
    res.status(500).json({ error: 'Login failed. Please try again.' });
  }
};

//Logout
exports.logout = async (req, res) => {
  res.json({ message: "Logout successful — please delete token on client" });
};