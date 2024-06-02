const { Types } = require("mongoose");

const validateObjectId = (paramName = "id") => {
  return (req, res, next) => {
    const value = req.params[paramName];

    if (typeof value !== "string" || !Types.ObjectId.isValid(value)) {
      return res.status(400).json({ message: `Invalid ${paramName} format` });
    }

    next();
  };
};

module.exports = validateObjectId;
