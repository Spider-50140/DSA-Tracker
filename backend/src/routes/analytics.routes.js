const express = require("express");
const { getSummary, getDifficultyBreakdown, getTopicProgress, getWeeklyTrend, getRevisionList } = require("../controllers/analytics.controller");
const { authMiddleware } = require("../middlewares/auth.middleware");

const router = express.Router();

router.use(authMiddleware);

router.get("/summary", getSummary);
router.get("/difficulty", getDifficultyBreakdown);
router.get("/topics", getTopicProgress);
router.get("/weekly", getWeeklyTrend);
router.get("/revision", getRevisionList);

module.exports = router;
