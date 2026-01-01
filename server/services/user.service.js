const User = require('../models/User');
const ErrorResponse = require('../utils/ErrorResponse');

// Get user profile
const getProfile = async (userId) => {
    const user = await User.findById(userId).select('-password');
    if (!user) {
        throw new ErrorResponse('User not found', 404);
    }
    return user;
};

const updateProfile = async (userId, updateData) => {
    const user = await User.findByIdAndUpdate(userId, updateData, {
        new: true,
        runValidators: true,
    }).select('-password');
    if (!user) {
        throw new ErrorResponse('User not found', 404);
    }
    return user;
};

module.exports = {
    getProfile,
    updateProfile,
};
