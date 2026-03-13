const progressService = require("../services/progress.service");
const ApiResponse = require("../utils/ApiResponse");

const updateProblemStatus = async (req, res, next) => {
  try {
    const { problemId } = req.params;
    const { status } = req.body;
    const userId = req.user._id;

    const result = await progressService.updateProblemStatus({ userId, problemId, status });
    res.status(200).json(new ApiResponse(200, result, "Progress updated successfully"));
  } catch (error) {
    next(error);
  }
};

const getUserProgress = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const progress = await progressService.getUserProgress(userId);
    res.status(200).json(new ApiResponse(200, progress, "User progress fetched successfully"));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  updateProblemStatus,
  getUserProgress
};
