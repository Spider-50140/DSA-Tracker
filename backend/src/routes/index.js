const express = require("express");

const authRoutes = require("./auth.routes");
const userRoutes = require("./user.routes");
const topicRoutes = require("./topic.routes");
const problemRoutes = require("./problem.routes");
const progressRoutes = require("./progress.routes");
const analyticsRoutes = require("./analytics.routes");
const adminRoutes = require("./admin.routes");

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/topics", topicRoutes);
router.use("/problems", problemRoutes);
router.use("/progress", progressRoutes);
router.use("/analytics", analyticsRoutes);
router.use("/admin", adminRoutes);

module.exports = router;
