const jwt = require("jsonwebtoken");
const envVars = require("../config/env");

const generateToken = (userId, role) => {
  return jwt.sign({ userId, role }, envVars.jwtSecret, {
    expiresIn: envVars.jwtExpiresIn,
  });
};

module.exports = { generateToken };
