const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH"]);

const requireJsonContentType = (req, res, next) => {
  if (!MUTATING_METHODS.has(req.method)) {
    return next();
  }

  const contentLength = Number(req.headers["content-length"] || 0);
  if (contentLength === 0 && (!req.body || Object.keys(req.body).length === 0)) {
    return next();
  }

  const contentType = req.headers["content-type"] || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return res.status(415).json({
      message: "Unsupported Media Type: expected application/json",
    });
  }

  next();
};

module.exports = requireJsonContentType;
