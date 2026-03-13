const adminService = require("../services/admin.service");
const ApiResponse = require("../utils/ApiResponse");

// Topic Controllers
const createTopic = async (req, res, next) => {
  try {
    const topic = await adminService.createTopic(req.body, req.user._id);
    res.status(201).json(new ApiResponse(201, topic, "Topic created successfully"));
  } catch (error) {
    if (error.code === 11000) return next(new Error("Slug or name already exists"));
    next(error);
  }
};

const updateTopic = async (req, res, next) => {
  try {
    const topic = await adminService.updateTopic(req.params.topicId, req.body);
    res.status(200).json(new ApiResponse(200, topic, "Topic updated successfully"));
  } catch (error) {
    next(error);
  }
};

const deleteTopic = async (req, res, next) => {
  try {
    const result = await adminService.deleteTopic(req.params.topicId);
    res.status(200).json(new ApiResponse(200, result, "Topic deleted successfully"));
  } catch (error) {
    next(error);
  }
};

// Problem Controllers
const createProblem = async (req, res, next) => {
  try {
    const problem = await adminService.createProblem(req.body, req.user._id);
    res.status(201).json(new ApiResponse(201, problem, "Problem created successfully"));
  } catch (error) {
    if (error.code === 11000) return next(new Error("Slug already exists"));
    next(error);
  }
};

const updateProblem = async (req, res, next) => {
  try {
    const problem = await adminService.updateProblem(req.params.problemId, req.body);
    res.status(200).json(new ApiResponse(200, problem, "Problem updated successfully"));
  } catch (error) {
    next(error);
  }
};

const deleteProblem = async (req, res, next) => {
  try {
    const result = await adminService.deleteProblem(req.params.problemId);
    res.status(200).json(new ApiResponse(200, result, "Problem deleted successfully"));
  } catch (error) {
    next(error);
  }
};

// JSON Import Controller
const importJson = async (req, res, next) => {
  try {
    const result = await adminService.importJson(req.body, req.user._id);
    res.status(201).json(new ApiResponse(201, result, "JSON imported successfully"));
  } catch (error) {
    next(error);
  }
};

const reorderProblems = async (req, res, next) => {
  try {
    const { topicId, orderedIds } = req.body;
    const result = await adminService.reorderProblems(topicId, orderedIds);
    res.status(200).json(new ApiResponse(200, result, "Problems reordered successfully"));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTopic, updateTopic, deleteTopic,
  createProblem, updateProblem, deleteProblem,
  importJson, reorderProblems
};
