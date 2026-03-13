const express = require("express");
const { getProblemDetails } = require("../controllers/problem.controller");
const { authMiddleware } = require("../middlewares/auth.middleware");

const router = express.Router();

router.use(authMiddleware);

router.get("/:problemId", getProblemDetails);

module.exports = router;
