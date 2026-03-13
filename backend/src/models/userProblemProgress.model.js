const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    problemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Problem",
      required: true
    },
    topicId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Topic",
      required: true
    },
    status: {
      type: String,
      enum: ["completed", "revisit_later"],
      required: true
    },
    completedAt: {
      type: Date
    },
    revisitMarkedAt: {
      type: Date
    },
    lastActionAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

progressSchema.index({ userId: 1, problemId: 1 }, { unique: true });
progressSchema.index({ userId: 1, status: 1 });
progressSchema.index({ userId: 1, topicId: 1 });

module.exports = mongoose.model("UserProblemProgress", progressSchema);
