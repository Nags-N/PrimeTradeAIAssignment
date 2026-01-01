const User = require('../models/User');
const { generateToken } = require('../utils/jwt');
const logger = require('../utils/logger');
const ErrorResponse = require('../utils/ErrorResponse');

// Register user
const register = async (userData) => {
    const { name, email, password } = userData;

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
        throw new ErrorResponse('User already exists', 400);
    }

    // Create user
    const user = await User.create({
        name,
        email,
        password,
    });

    if (user) {
        logger.info(`New user registered: ${user._id}`);
        return {
            _id: user._id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id),
        };
    } else {
        throw new ErrorResponse('Invalid user data', 400);
    }
};

// Login user
const login = async (credentials) => {
    const { email, password } = credentials;

    // Check for user email
    const user = await User.findOne({ email }).select('+password');

    if (user && (await user.matchPassword(password))) {
        logger.info(`User logged in: ${user._id}`);
        return {
            _id: user._id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id),
        };
    } else {
        throw new ErrorResponse('Invalid credentials', 401);
    }
};

module.exports = {
    register,
    login,
};
