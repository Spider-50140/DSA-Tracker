const Topic = require("../models/topic.model");
const Problem = require("../models/problem.model");
const UserProblemProgress = require("../models/userProblemProgress.model");

const getAllTopics = async () => {
  return await Topic.find({ isPublished: true }).sort({ order: 1 });
};

const getTopicProblems = async (topicId) => {
  return await Problem.find({ topicId, isPublished: true }).sort({ order: 1 });
};

module.exports = {
  getAllTopics,
  getTopicProblems,
};
