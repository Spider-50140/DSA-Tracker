const analyticsService = require("../services/analytics.service");
const ApiResponse = require("../utils/ApiResponse");

const getSummary = async (req, res, next) => {
  try {
    const data = await analyticsService.getProgressSummary(req.user._id);
    res.status(200).json(new ApiResponse(200, data, "Summary fetched successfully"));
  } catch (error) {
    next(error);
  }
};

const getDifficultyBreakdown = async (req, res, next) => {
  try {
    const data = await analyticsService.getDifficultyBreakdown(req.user._id);
    res.status(200).json(new ApiResponse(200, data, "Difficulty fetched successfully"));
  } catch (error) {
    next(error);
  }
};

const getTopicProgress = async (req, res, next) => {
  try {
    const data = await analyticsService.getTopicProgress(req.user._id);
    res.status(200).json(new ApiResponse(200, data, "Topic progress fetched successfully"));
  } catch (error) {
    next(error);
  }
};

const getWeeklyTrend = async (req, res, next) => {
  try {
    const data = await analyticsService.getWeeklyTrend(req.user._id);
    res.status(200).json(new ApiResponse(200, data, "Weekly trend fetched successfully"));
  } catch (error) {
    next(error);
  }
};

const getRevisionList = async (req, res, next) => {
  try {
    const data = await analyticsService.getRevisionList(req.user._id);
    res.status(200).json(new ApiResponse(200, data, "Revision list fetched successfully"));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSummary,
  getDifficultyBreakdown,
  getTopicProgress,
  getWeeklyTrend,
  getRevisionList
};
