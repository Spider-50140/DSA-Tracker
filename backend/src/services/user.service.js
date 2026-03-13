const User = require("../models/user.model");
const ApiError = require("../utils/ApiError");

const getUserProfile = async (userId) => {
  const user = await User.findById(userId).select("-passwordHash -__v -role");
  if (!user) {
    throw new ApiError(404, "User not found");
  }
  return user;
};

const updateUserProfile = async (userId, updateData) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(404, "User not found");
  }

  if (updateData.bio !== undefined) {
    user.bio = updateData.bio;
  }
  
  if (updateData.targets) {
    if (updateData.targets.weekly !== undefined) {
      user.targets.weekly = updateData.targets.weekly;
    }
    if (updateData.targets.monthly !== undefined) {
      user.targets.monthly = updateData.targets.monthly;
    }
  }

  await user.save();
  return user;
};

module.exports = {
  getUserProfile,
  updateUserProfile,
};
