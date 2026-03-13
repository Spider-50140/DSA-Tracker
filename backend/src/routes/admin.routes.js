const express = require("express");
const { 
  createTopic, updateTopic, deleteTopic,
  createProblem, updateProblem, deleteProblem,
  importJson, reorderProblems
} = require("../controllers/admin.controller");
const { validate } = require("../middlewares/validate.middleware");
const { 
  createTopicSchema, updateTopicSchema, 
  createProblemSchema, updateProblemSchema, jsonImportSchema, reorderProblemsSchema
} = require("../validators/admin.validator");
const { authMiddleware } = require("../middlewares/auth.middleware");
const { adminMiddleware } = require("../middlewares/admin.middleware");

const router = express.Router();

router.use(authMiddleware);
router.use(adminMiddleware);

router.post("/topics", validate(createTopicSchema), createTopic);
router.patch("/topics/:topicId", validate(updateTopicSchema), updateTopic);
router.delete("/topics/:topicId", deleteTopic);

router.post("/problems", validate(createProblemSchema), createProblem);
router.patch("/problems/:problemId", validate(updateProblemSchema), updateProblem);
router.delete("/problems/:problemId", deleteProblem);

router.post("/import", validate(jsonImportSchema), importJson);
router.patch("/reorder/problems", validate(reorderProblemsSchema), reorderProblems);

module.exports = router;
