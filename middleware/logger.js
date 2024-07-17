const requestLogger = (req, res, next) => {
  const start = Date.now();
  const originalEnd = res.end;

  res.end = function (...args) {
    const duration = Date.now() - start;
    if (!res.headersSent) {
      res.setHeader("X-Response-Time", `${duration}ms`);
    }
    return originalEnd.apply(this, args);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    const reqId = req.requestId ? ` [${req.requestId}]` : "";
    console.log(
      `[${new Date().toISOString()}]${reqId} ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`
    );
  });

  next();
};

module.exports = requestLogger;
