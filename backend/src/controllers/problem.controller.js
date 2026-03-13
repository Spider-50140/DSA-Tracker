const problemService = require("../services/problem.service");
const ApiResponse = require("../utils/ApiResponse");

const getProblemDetails = async (req, res, next) => {
  try {
    const { problemId } = req.params;
    const problem = await problemService.getProblemById(problemId);
    res.status(200).json(new ApiResponse(200, problem, "Problem fetched successfully"));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProblemDetails,
};
