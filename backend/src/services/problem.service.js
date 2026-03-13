const Problem = require("../models/problem.model");
const ApiError = require("../utils/ApiError");

const getProblemById = async (problemId) => {
  const problem = await Problem.findById(problemId);
  if (!problem) {
    throw new ApiError(404, "Problem not found");
  }
  return problem;
};

module.exports = {
  getProblemById,
};
