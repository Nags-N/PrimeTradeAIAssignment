const jwt = require('jsonwebtoken');
const User = require('../models/User');
const logger = require('../utils/logger');
const ErrorResponse = require('../utils/ErrorResponse');
const asyncHandler = require('../utils/asyncHandler');

const protect = asyncHandler(async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        // Get token from header
        token = req.headers.authorization.split(' ')[1];

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Get user from the token
        req.user = await User.findById(decoded.id).select('-password');

        if (!req.user) {
            return next(new ErrorResponse('Not authorized, user not found', 401));
        }

        return next();
    }

    if (!token) {
        return next(new ErrorResponse('Not authorized, no token', 401));
    }
});

module.exports = { protect };
