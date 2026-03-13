const jwt = require("jsonwebtoken");
const envVars = require("../config/env");
const User = require("../models/user.model");
const ApiError = require("../utils/ApiError");

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new ApiError(401, "Not authorized, no token provided");
    }

    const token = authHeader.split(" ")[1];
    
    try {
      const decoded = jwt.verify(token, envVars.jwtSecret);
      const user = await User.findById(decoded.userId).select("-passwordHash");
      
      if (!user) {
        throw new ApiError(401, "Not authorized, user not found");
      }
      
      if (!user.isActive) {
        throw new ApiError(401, "User account is disabled");
      }
      
      req.user = user;
      next();
    } catch (error) {
      throw new ApiError(401, "Not authorized, token failed");
    }
  } catch (error) {
    next(error);
  }
};

module.exports = { authMiddleware };
