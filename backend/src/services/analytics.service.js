const UserProblemProgress = require("../models/userProblemProgress.model");
const Topic = require("../models/topic.model");
const Problem = require("../models/problem.model");

const getProgressSummary = async (userId) => {
  const totalProblems = await Problem.countDocuments({ isPublished: true });
  const completed = await UserProblemProgress.countDocuments({ userId, status: "completed" });
  const revisitLater = await UserProblemProgress.countDocuments({ userId, status: "revisit_later" });
  const pending = totalProblems - (completed + revisitLater);
  const completionPercentage = totalProblems > 0 ? Math.round((completed / totalProblems) * 100) : 0;

  return { totalProblems, completed, pending, revisitLater, completionPercentage };
};

const getDifficultyBreakdown = async (userId) => {
  const allProblems = await Problem.find({ isPublished: true });
  
  const breakdown = {
    easy: { completed: 0, total: 0 },
    medium: { completed: 0, total: 0 },
    hard: { completed: 0, total: 0 }
  };

  allProblems.forEach(p => breakdown[p.difficulty].total++);

  const completedProgress = await UserProblemProgress.find({ userId, status: "completed" }).populate('problemId');
  
  completedProgress.forEach(progress => {
    if (progress.problemId) {
      breakdown[progress.problemId.difficulty].completed++;
    }
  });

  return breakdown;
};

const getTopicProgress = async (userId) => {
  const topics = await Topic.find({ isPublished: true });
  const topicStats = [];

  for (const topic of topics) {
    const total = await Problem.countDocuments({ topicId: topic._id, isPublished: true });
    // This is naive and could be optimized with aggregations, but fine for scale
    const completed = await UserProblemProgress.countDocuments({ 
      userId, 
      topicId: topic._id, 
      status: "completed" 
    });
    
    topicStats.push({
      topic: topic.name,
      completed,
      total
    });
  }

  return topicStats;
};

const getWeeklyTrend = async (userId) => {
  // Simple aggregation for last 7 days solving stats
  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

  const stats = await UserProblemProgress.aggregate([
    {
      $match: {
        userId,
        status: "completed",
        completedAt: { $gte: oneWeekAgo }
      }
    },
    {
      $group: {
        _id: { $dateToString: { format: "%Y-%m-%d", date: "$completedAt" } },
        count: { $sum: 1 }
      }
    },
    { $sort: { _id: 1 } }
  ]);

  return stats.map(st => ({ date: st._id, count: st.count }));
};

const getRevisionList = async (userId) => {
  const revisions = await UserProblemProgress.find({ userId, status: "revisit_later" })
    .populate("problemId", "title difficulty")
    .populate("topicId", "name");

  return revisions.map(rev => ({
    problemId: rev.problemId._id,
    title: rev.problemId.title,
    topic: rev.topicId.name
  }));
};

module.exports = {
  getProgressSummary,
  getDifficultyBreakdown,
  getTopicProgress,
  getWeeklyTrend,
  getRevisionList
};
