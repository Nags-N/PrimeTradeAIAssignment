const sanitize = (v) => {
    if (v instanceof Object) {
        for (let key in v) {
            if (/^\$/.test(key)) {
                delete v[key];
            } else {
                sanitize(v[key]);
            }
        }
    }
    return v;
};

const mongoSanitize = (req, res, next) => {
    // In Express 5, req.query is often a getter and cannot be directly reassigned.
    // We sanitize the data inside the objects recursively without reassigning the root objects.
    if (req.body) sanitize(req.body);
    if (req.params) sanitize(req.params);
    // For query, we need to be careful as it might be immutable or a getter.
    // We'll attempt to sanitize its properties.
    if (req.query) {
        try {
            sanitize(req.query);
        } catch (e) {
            // If it's a getter/immutable, we might need to skip or handle differently
            // but usually properties are still writable.
        }
    }

    next();
};

module.exports = mongoSanitize;
