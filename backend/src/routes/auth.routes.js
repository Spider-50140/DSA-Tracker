const express = require("express");
const { register, login, logout } = require("../controllers/auth.controller");
const { validate } = require("../middlewares/validate.middleware");
const { authLimiter } = require("../middlewares/rateLimit.middleware");
const { registerSchema, loginSchema } = require("../validators/auth.validator");
const { authMiddleware } = require("../middlewares/auth.middleware");

const router = express.Router();

router.post("/register", authLimiter, validate(registerSchema), register);
router.post("/login", authLimiter, validate(loginSchema), login);
router.post("/logout", authMiddleware, logout);

module.exports = router;
