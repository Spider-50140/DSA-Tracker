const ApiError = require("../utils/ApiError");

const notFoundMiddleware = (req, res, next) => {
  next(new ApiError(404, `Not Found - ${req.originalUrl}`));
};

module.exports = { notFoundMiddleware };
