const express = require("express");
const { updateProblemStatus, getUserProgress } = require("../controllers/progress.controller");
const { validate } = require("../middlewares/validate.middleware");
const { updateProgressSchema } = require("../validators/progress.validator");
const { authMiddleware } = require("../middlewares/auth.middleware");

const router = express.Router();

router.use(authMiddleware);

router.get("/me", getUserProgress);
router.put("/:problemId", validate(updateProgressSchema), updateProblemStatus);

module.exports = router;
