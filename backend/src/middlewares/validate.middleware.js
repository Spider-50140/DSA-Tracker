const ApiError = require("../utils/ApiError");

const validate = (schema) => (req, res, next) => {
  try {
    const result = schema.safeParse({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    
    if (!result.success) {
      const errors = result.error.errors.map(err => ({
        path: err.path.join('.'),
        message: err.message
      }));
      throw new ApiError(400, "Validation Error", errors);
    }
    
    // Only overwrite fields that were actually defined in the schema
    if (result.data.body !== undefined) req.body = result.data.body;
    if (result.data.query !== undefined) req.query = result.data.query;
    if (result.data.params !== undefined) req.params = result.data.params;
    
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = { validate };
