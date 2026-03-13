const mongoose = require("mongoose");

const problemSchema = new mongoose.Schema(
  {
    topicId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Topic",
      required: true
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    slug: {
      type: String,
      required: true,
      unique: true
    },
    description: {
      type: String
    },
    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      required: true
    },
    order: {
      type: Number,
      required: true
    },
    links: {
      leetcode: String,
      youtube: String,
      article: String
    },
    tags: [
      {
        type: String
      }
    ],
    isPublished: {
      type: Boolean,
      default: true
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  { timestamps: true }
);

problemSchema.index({ topicId: 1, order: 1 });
problemSchema.index({ difficulty: 1 });

module.exports = mongoose.model("Problem", problemSchema);
