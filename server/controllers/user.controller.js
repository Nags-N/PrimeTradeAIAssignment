const userService = require('../services/user.service');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');

// @desc    Get user profile
// @route   GET /api/v1/users/profile
// @access  Private
const getProfile = asyncHandler(async (req, res, next) => {
    const user = await userService.getProfile(req.user._id);
    res.json({
        success: true,
        data: user,
    });
});

// @desc    Update user profile
// @route   PUT /api/v1/users/profile
// @access  Private
const updateProfile = asyncHandler(async (req, res, next) => {
    const user = await userService.updateProfile(req.user._id, req.body);
    res.json({
        success: true,
        data: user,
    });
});

module.exports = {
    getProfile,
    updateProfile,
};
