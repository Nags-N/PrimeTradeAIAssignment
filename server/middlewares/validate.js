const Joi = require('joi');
const logger = require('../utils/logger');

const validate = (schema) => (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });

    if (error) {
        // Extract error messages
        const errorMessages = error.details.map((detail) => detail.message);
        logger.warn(`Validation Error: ${errorMessages.join(', ')}`);

        return res.status(400).json({
            success: false,
            message: 'Validation Error',
            errors: errorMessages,
        });
    }

    next();
};

module.exports = validate;
