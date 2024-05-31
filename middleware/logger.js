const requestLogger = (req, res, next) => {
  const start = Date.now();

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
