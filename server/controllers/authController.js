const bcrypt = require("bcryptjs");
const { User } = require("../models");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");
const { signToken, setAuthCookie, clearAuthCookie } = require("../utils/token");

const sanitizeUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  createdAt: user.createdAt,
});

const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    throw new ApiError(400, "Name, email, and password are required.");
  }

  if (password.length < 8) {
    throw new ApiError(400, "Password must be at least 8 characters.");
  }

  const existingUser = await User.findOne({ where: { email } });

  if (existingUser) {
    throw new ApiError(409, "Email is already registered.");
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  const token = signToken(user.id);
  setAuthCookie(res, token);

  return res.status(201).json({
    message: "Registration successful.",
    user: sanitizeUser(user),
  });
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "Email and password are required.");
  }

  const user = await User.findOne({ where: { email } });

  if (!user) {
    throw new ApiError(401, "Invalid email or password.");
  }

  const isValidPassword = await bcrypt.compare(password, user.password);

  if (!isValidPassword) {
    throw new ApiError(401, "Invalid email or password.");
  }

  const token = signToken(user.id);
  setAuthCookie(res, token);

  return res.status(200).json({
    message: "Login successful.",
    user: sanitizeUser(user),
  });
});

const logout = asyncHandler(async (_req, res) => {
  clearAuthCookie(res);

  return res.status(200).json({
    message: "Logout successful.",
  });
});

const me = asyncHandler(async (req, res) => {
  return res.status(200).json({
    user: req.user,
  });
});

module.exports = {
  register,
  login,
  logout,
  me,
};
