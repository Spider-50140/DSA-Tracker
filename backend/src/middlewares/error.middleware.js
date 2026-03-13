const envVars = require("../config/env");

const errorMiddleware = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  
  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
    errors: err.errors || null,
    stack: envVars.nodeEnv === "development" ? err.stack : undefined,
  });
};

module.exports = { errorMiddleware };
