const jwt = require("jsonwebtoken");
const { env } = require("../config/env");
const { User } = require("../models");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");

const authMiddleware = asyncHandler(async (req, _res, next) => {
  const bearerToken = req.headers.authorization?.startsWith("Bearer ")
    ? req.headers.authorization.split(" ")[1]
    : null;

  const token = req.cookies.accessToken || bearerToken;

  if (!token) {
    throw new ApiError(401, "Authentication required.");
  }

  let decoded;

  try {
    decoded = jwt.verify(token, env.JWT_SECRET);
  } catch (_error) {
    throw new ApiError(401, "Invalid or expired token.");
  }

  const user = await User.findByPk(decoded.sub, {
    attributes: ["id", "name", "email", "createdAt"],
  });

  if (!user) {
    throw new ApiError(401, "User not found.");
  }

  req.user = user;
  next();
});

module.exports = authMiddleware;
