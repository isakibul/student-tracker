const validate = (schema, target = "body") => {
  return (req, res, next) => {
    const result = schema.safeParse(req[target]);

    if (!result.success) {
      const details = result.error.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      }));
      return res.status(400).json({
        message: "Validation failed",
        errors: details,
      });
    }

    if (target === "body") {
      req.body = result.data;
    }

    next();
  };
};

module.exports = validate;
