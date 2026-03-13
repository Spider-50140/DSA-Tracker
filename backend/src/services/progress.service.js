const UserProblemProgress = require("../models/userProblemProgress.model");
const Problem = require("../models/problem.model");
const ActivityLog = require("../models/activityLog.model");
const Topic = require("../models/topic.model");
const ApiError = require("../utils/ApiError");

const updateProblemStatus = async ({ userId, problemId, status }) => {
  const problem = await Problem.findById(problemId).populate('topicId');
  if (!problem) {
    throw new ApiError(404, "Problem not found");
  }

  const topicId = problem.topicId._id;

  // Track existing to figure out activity logs
  const existingProgress = await UserProblemProgress.findOne({ userId, problemId });

  if (status === "pending") {
    // pending means delete record if it exists
    if (existingProgress) {
      await UserProblemProgress.deleteOne({ _id: existingProgress._id });
    }
    return null;
  }

  let progressRecord = existingProgress;
  
  if (progressRecord) {
    // Update existing
    progressRecord.status = status;
    progressRecord.lastActionAt = new Date();
    if (status === "completed") {
      progressRecord.completedAt = new Date();
    } else if (status === "revisit_later") {
      progressRecord.revisitMarkedAt = new Date();
    }
    await progressRecord.save();
  } else {
    // Create new
    const now = new Date();
    progressRecord = new UserProblemProgress({
      userId,
      problemId,
      topicId,
      status,
      completedAt: status === "completed" ? now : undefined,
      revisitMarkedAt: status === "revisit_later" ? now : undefined,
      lastActionAt: now
    });
    await progressRecord.save();
  }

  // Create Activity Log
  await ActivityLog.create({
    userId,
    actionType: status === "completed" ? "PROBLEM_COMPLETED" : "PROBLEM_MARKED_REVISIT",
    problemId,
    topicId,
    metadata: {
      problemTitle: problem.title,
      topicName: problem.topicId.name
    }
  });

  return progressRecord;
};

const getUserProgress = async (userId) => {
  // We only return problemId and status efficiently
  const progressList = await UserProblemProgress.find({ userId }).select("problemId status -_id");
  return progressList;
};

module.exports = {
  updateProblemStatus,
  getUserProgress
};
