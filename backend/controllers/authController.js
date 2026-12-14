const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const { errorHttp } = require('../middlewares/errorHandler');

exports.register = async (req, res) => {
  const { username, password } = req.body || {};
  if (typeof password !== 'string' || password.length < 8) {
    throw errorHttp(400, 'Password minimal 8 karakter');
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({ username, password: hashedPassword, role: 'user' });
  res.status(201).json({ id: user._id, username: user.username, role: user.role });
};

exports.login = async (req, res) => {
  const { username, password } = req.body || {};
  const user = await User.findOne({ username });
  if (!user || typeof password !== 'string' || !(await bcrypt.compare(password, user.password))) {
    throw errorHttp(401, 'Username atau password salah');
  }

  const token = jwt.sign(
    { id: user._id.toString(), username: user.username, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
  );
  res.status(200).json({ token });
};

exports.me = async (req, res) => {
  res.status(200).json({
    id: req.user.id,
    username: req.user.username,
    role: req.user.role,
    berlakuSampai: new Date(req.user.exp * 1000).toISOString(),
  });
};