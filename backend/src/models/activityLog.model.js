const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  actionType: {
    type: String,
    required: true
  },
  problemId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Problem"
  },
  topicId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Topic"
  },
  metadata: {
    problemTitle: String,
    topicName: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

activitySchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model("ActivityLog", activitySchema);
