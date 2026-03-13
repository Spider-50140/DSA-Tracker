const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcrypt");
const User = require("../models/user.model");
const Topic = require("../models/topic.model");
const Problem = require("../models/problem.model");

dotenv.config({ path: __dirname + "/../../.env" });

const dbData = {
  "topics": [
    {
      "name": "Arrays",
      "problems": [
        { "title": "Linear Search", "youtube": "https://youtu.be/8wmn7k1TTcI", "leetcode": "https://leetcode.com/problems/search-insert-position", "difficulty": "easy" },
        { "title": "Reverse Array", "youtube": "https://youtu.be/8wmn7k1TTcI", "leetcode": "https://leetcode.com/problems/reverse-string", "difficulty": "easy" },
        { "title": "Largest Element in Array", "youtube": "https://youtu.be/8wmn7k1TTcI", "leetcode": "https://leetcode.com/problems/find-the-highest-altitude", "difficulty": "easy" },
        { "title": "Pair Sum", "youtube": "https://youtu.be/qsbCBduIs40", "leetcode": "https://leetcode.com/problems/two-sum", "difficulty": "easy" },
        { "title": "Maximum Subarray (Kadane)", "youtube": "https://youtu.be/8wmn7k1TTcI", "leetcode": "https://leetcode.com/problems/maximum-subarray", "difficulty": "medium" },
        { "title": "Majority Element", "youtube": "https://youtu.be/qsbCBduIs40", "leetcode": "https://leetcode.com/problems/majority-element", "difficulty": "easy" },
        { "title": "Trapping Rain Water", "youtube": "https://youtu.be/ZI2z5pq0TqA", "leetcode": "https://leetcode.com/problems/trapping-rain-water", "difficulty": "hard" },
        { "title": "Container With Most Water", "youtube": "https://youtu.be/UuiTKBwPgAo", "leetcode": "https://leetcode.com/problems/container-with-most-water", "difficulty": "medium" },
        { "title": "Buy and Sell Stock", "youtube": "https://youtu.be/1pkOgXD63yU", "leetcode": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock", "difficulty": "easy" },
        { "title": "Remove Duplicates from Sorted Array", "youtube": "https://youtu.be/UuiTKBwPgAo", "leetcode": "https://leetcode.com/problems/remove-duplicates-from-sorted-array", "difficulty": "easy" },
        { "title": "Rotate Array", "youtube": "https://youtu.be/UuiTKBwPgAo", "leetcode": "https://leetcode.com/problems/rotate-array", "difficulty": "medium" },
        { "title": "Merge Sorted Arrays", "youtube": "https://youtu.be/UuiTKBwPgAo", "leetcode": "https://leetcode.com/problems/merge-sorted-array", "difficulty": "easy" }
      ]
    },
    {
      "name": "Binary Search",
      "problems": [
        { "title": "Binary Search", "youtube": "https://youtu.be/TbbSJrY5GqQ", "leetcode": "https://leetcode.com/problems/binary-search", "difficulty": "easy" },
        { "title": "Search Insert Position", "youtube": "https://youtu.be/TbbSJrY5GqQ", "leetcode": "https://leetcode.com/problems/search-insert-position", "difficulty": "easy" },
        { "title": "Single Element in Sorted Array", "youtube": "https://youtu.be/qsbCBduIs40", "leetcode": "https://leetcode.com/problems/single-element-in-a-sorted-array", "difficulty": "medium" },
        { "title": "Find Peak Element", "youtube": "https://youtu.be/TbbSJrY5GqQ", "leetcode": "https://leetcode.com/problems/find-peak-element", "difficulty": "medium" }
      ]
    },
    {
      "name": "Strings",
      "problems": [
        { "title": "Valid Anagram", "youtube": "https://youtu.be/IRN1VcA8CGc", "leetcode": "https://leetcode.com/problems/valid-anagram", "difficulty": "easy" },
        { "title": "Reverse String", "youtube": "https://youtu.be/8wmn7k1TTcI", "leetcode": "https://leetcode.com/problems/reverse-string", "difficulty": "easy" },
        { "title": "Longest Substring Without Repeating Characters", "youtube": "https://youtu.be/T9fAqjJkGzQ", "leetcode": "https://leetcode.com/problems/longest-substring-without-repeating-characters", "difficulty": "medium" }
      ]
    },
    {
      "name": "Linked List",
      "problems": [
        { "title": "Reverse Linked List", "youtube": "https://youtu.be/G0_I-ZF0S38", "leetcode": "https://leetcode.com/problems/reverse-linked-list", "difficulty": "easy" },
        { "title": "Linked List Cycle", "youtube": "https://youtu.be/gBTe7lFR3vc", "leetcode": "https://leetcode.com/problems/linked-list-cycle", "difficulty": "easy" },
        { "title": "Merge Two Sorted Lists", "youtube": "https://youtu.be/XIdigk956u0", "leetcode": "https://leetcode.com/problems/merge-two-sorted-lists", "difficulty": "easy" },
        { "title": "Remove Nth Node From End", "youtube": "https://youtu.be/XVuQxVej6y8", "leetcode": "https://leetcode.com/problems/remove-nth-node-from-end-of-list", "difficulty": "medium" },
        { "title": "Middle of Linked List", "youtube": "https://youtu.be/G0_I-ZF0S38", "leetcode": "https://leetcode.com/problems/middle-of-the-linked-list", "difficulty": "easy" }
      ]
    },
    {
      "name": "Stack & Queue",
      "problems": [
        { "title": "Valid Parentheses", "youtube": "https://youtu.be/WTzjTskDFMg", "leetcode": "https://leetcode.com/problems/valid-parentheses", "difficulty": "easy" },
        { "title": "Next Greater Element", "youtube": "https://youtu.be/WTzjTskDFMg", "leetcode": "https://leetcode.com/problems/next-greater-element-i", "difficulty": "easy" },
        { "title": "Largest Rectangle in Histogram", "youtube": "https://youtu.be/WTzjTskDFMg", "leetcode": "https://leetcode.com/problems/largest-rectangle-in-histogram", "difficulty": "hard" }
      ]
    }
  ]
};

const seedDatabase = async () => {
  try {
    if (mongoose.connection.readyState !== 1) {
      await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/dsa-tracker");
      console.log("MongoDB Connected for seeding...");
    }

    // Clear existing data
    await User.deleteMany();
    await Topic.deleteMany();
    await Problem.deleteMany();
    console.log("Collections cleared");

    // Create Admin User
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash("admin123", salt);

    const admin = await User.create({
      name: "Admin User",
      email: "admin@email.com",
      passwordHash,
      role: "admin",
      collegeName: "Admin Institute"
    });
    
    // Create Default Student User
    const studentPass = await bcrypt.hash("student123", salt);
    await User.create({
      name: "Student User",
      email: "student@email.com",
      passwordHash: studentPass,
      role: "student",
      collegeName: "Tech University"
    });
    console.log("Users created");

    // Create Topics & Problems
    let topicOrder = 1;
    for (const t of dbData.topics) {
      const topicSlug = t.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const topic = await Topic.create({
        name: t.name,
        slug: topicSlug,
        order: topicOrder++,
        totalProblems: t.problems.length,
        createdBy: admin._id
      });

      let problemOrder = 1;
      const problemDocs = t.problems.map(p => ({
        topicId: topic._id,
        title: p.title,
        slug: p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Math.random().toString(36).substring(7),
        difficulty: p.difficulty,
        order: problemOrder++,
        links: {
          leetcode: p.leetcode,
          youtube: p.youtube,
          article: ""
        },
        createdBy: admin._id
      }));

      await Problem.insertMany(problemDocs);
    }
    
    console.log("Topics & Problems seeded successfully");
    if (require.main === module) process.exit();
  } catch (error) {
    console.error("Error seeding data:", error);
    if (require.main === module) process.exit(1);
  }
};

if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
