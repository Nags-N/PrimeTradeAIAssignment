const authService = require('../services/auth.service');
const logger = require('../utils/logger');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');

// @desc    Register new user
// @route   POST /api/v1/auth/register
// @access  Public
const register = asyncHandler(async (req, res, next) => {
    const user = await authService.register(req.body);
    res.status(201).json({
        success: true,
        data: user,
    });
});

// @desc    Authenticate a user
// @route   POST /api/v1/auth/login
// @access  Public
const login = asyncHandler(async (req, res, next) => {
    const user = await authService.login(req.body);
    res.json({
        success: true,
        data: user,
    });
});

module.exports = {
    register,
    login,
};
