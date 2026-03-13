const express = require("express");
const { getTopics, getProblemsUnderTopic } = require("../controllers/topic.controller");
const { authMiddleware } = require("../middlewares/auth.middleware");

const router = express.Router();

router.use(authMiddleware);

router.get("/", getTopics);
router.get("/:topicId/problems", getProblemsUnderTopic);

module.exports = router;
