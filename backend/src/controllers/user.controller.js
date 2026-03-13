const userService = require("../services/user.service");
const ApiResponse = require("../utils/ApiResponse");

const getMyProfile = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const profile = await userService.getUserProfile(userId);
    res.status(200).json(new ApiResponse(200, profile, "Profile fetched successfully"));
  } catch (error) {
    next(error);
  }
};

const updateMyProfile = async (req, res, next) => {
  try {
    const userId = req.user._id;
    await userService.updateUserProfile(userId, req.body);
    res.status(200).json(new ApiResponse(200, null, "Profile updated successfully"));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMyProfile,
  updateMyProfile,
};
