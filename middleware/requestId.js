const crypto = require("crypto");

const createRequestIdMiddleware = (headerName = "X-Request-Id") => {
  const lowerHeader = headerName.toLowerCase();

  return (req, res, next) => {
    const incoming = req.headers[lowerHeader];
    const id =
      typeof incoming === "string" && incoming.trim()
        ? incoming.trim()
        : crypto.randomUUID();

    req.requestId = id;
    res.setHeader(headerName, id);
    next();
  };
};

const requestIdMiddleware = createRequestIdMiddleware();

module.exports = requestIdMiddleware;
module.exports.createRequestIdMiddleware = createRequestIdMiddleware;
