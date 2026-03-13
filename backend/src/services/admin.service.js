const Topic = require("../models/topic.model");
const Problem = require("../models/problem.model");
const ApiError = require("../utils/ApiError");

const createTopic = async (data, adminId) => {
  return await Topic.create({ ...data, createdBy: adminId });
};

const updateTopic = async (topicId, data) => {
  const topic = await Topic.findByIdAndUpdate(topicId, data, { new: true });
  if (!topic) throw new ApiError(404, "Topic not found");
  return topic;
};

const deleteTopic = async (topicId) => {
  const topic = await Topic.findById(topicId);
  if (!topic) throw new ApiError(404, "Topic not found");

  await Problem.deleteMany({ topicId });
  await Topic.findByIdAndDelete(topicId);
  return { success: true };
};

const createProblem = async (data, adminId) => {
  const problem = await Problem.create({ ...data, createdBy: adminId });
  await Topic.findByIdAndUpdate(data.topicId, { $inc: { totalProblems: 1 } });
  return problem;
};

const updateProblem = async (problemId, data) => {
  const problem = await Problem.findByIdAndUpdate(problemId, data, { new: true });
  if (!problem) throw new ApiError(404, "Problem not found");
  return problem;
};

const deleteProblem = async (problemId) => {
  const problem = await Problem.findById(problemId);
  if (!problem) throw new ApiError(404, "Problem not found");

  await Problem.findByIdAndDelete(problemId);

  // Check if topic is now empty — if so, delete it too
  const remaining = await Problem.countDocuments({ topicId: problem.topicId });
  if (remaining === 0) {
    await Topic.findByIdAndDelete(problem.topicId);
  } else {
    await Topic.findByIdAndUpdate(problem.topicId, { $set: { totalProblems: remaining } });
  }

  return { success: true, topicDeleted: remaining === 0 };
};

const importJson = async (data, adminId) => {
  const { topic: topicName, problems } = data;
  
  const slug = topicName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  
  let topic = await Topic.findOne({ slug });
  if (!topic) {
    const orderCount = await Topic.countDocuments();
    topic = await Topic.create({
      name: topicName,
      slug,
      order: orderCount + 1,
      createdBy: adminId
    });
  }

  const existingProblemsCount = await Problem.countDocuments({ topicId: topic._id });

  const problemDocs = problems.map((p, index) => ({
    topicId: topic._id,
    title: p.title,
    slug: p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Math.random().toString(36).substring(7),
    difficulty: p.difficulty,
    order: existingProblemsCount + index + 1,
    links: {
      leetcode: p.leetcode,
      youtube: p.youtube,
      article: p.article
    },
    createdBy: adminId
  }));

  await Problem.insertMany(problemDocs);
  
  topic.totalProblems = await Problem.countDocuments({ topicId: topic._id });
  await topic.save();

  return { inserted: problemDocs.length, topicId: topic._id };
};

const reorderProblems = async (topicId, orderedIds) => {
  const bulkOps = orderedIds.map((id, index) => ({
    updateOne: {
      filter: { _id: id, topicId },
      update: { $set: { order: index + 1 } }
    }
  }));
  await Problem.bulkWrite(bulkOps);
  return { success: true };
};

module.exports = {
  createTopic, updateTopic, deleteTopic,
  createProblem, updateProblem, deleteProblem,
  importJson, reorderProblems
};
