const ApiError = require("../utils/ApiError");

const errorMiddleware = (error, _req, res, _next) => {
  if (error.message === "CORS origin denied.") {
    return res.status(403).json({
      message: "Request origin is not allowed by CORS policy.",
    });
  }

  if (error instanceof ApiError) {
    return res.status(error.statusCode).json({
      message: error.message,
    });
  }

  if (error.name === "SequelizeValidationError") {
    return res.status(400).json({
      message: error.errors?.[0]?.message || "Validation error.",
    });
  }

  console.error(error);

  return res.status(500).json({
    message: "Something went wrong. Please try again.",
  });
};

module.exports = errorMiddleware;
