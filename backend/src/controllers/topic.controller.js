const topicService = require("../services/topic.service");
const ApiResponse = require("../utils/ApiResponse");

const getTopics = async (req, res, next) => {
  try {
    const topics = await topicService.getAllTopics();
    res.status(200).json(new ApiResponse(200, topics, "Topics fetched successfully"));
  } catch (error) {
    next(error);
  }
};

const getProblemsUnderTopic = async (req, res, next) => {
  try {
    const { topicId } = req.params;
    const problems = await topicService.getTopicProblems(topicId);
    res.status(200).json(new ApiResponse(200, problems, "Problems fetched successfully"));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTopics,
  getProblemsUnderTopic,
};
