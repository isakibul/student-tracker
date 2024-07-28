const cors = require("cors");
const express = require("express");
const helmet = require("helmet");
const mongoose = require("mongoose");
const env = require("./config/env");
const connectDatabase = require("./db");
const { disconnectDatabase } = require("./db");
const authenticate = require("./middleware/authenticate");
const requireJsonContentType = require("./middleware/contentType");
const errorHandler = require("./middleware/errorHandler");
const requestLogger = require("./middleware/logger");
const notFoundHandler = require("./middleware/notFound");
const apiRateLimiter = require("./middleware/rateLimiter");
const requestIdMiddleware = require("./middleware/requestId");
const routes = require("./routes");
const { formatDuration } = require("./utils/duration");

const app = express();
const PORT = env.port;

app.use(helmet());
app.use(cors({ origin: env.corsOrigin }));
app.use(requestIdMiddleware);
app.use(requestLogger);
app.use(apiRateLimiter);
app.use(express.json({ limit: "1mb" }));
app.use(requireJsonContentType);

app.get("/health", (_req, res) => {
  const dbStates = ["disconnected", "connected", "connecting", "disconnecting"];
  const mem = process.memoryUsage();
  const uptimeSeconds = process.uptime();
  return res.status(200).json({
    status: "ok",
    version: env.appVersion,
    environment: env.nodeEnv,
    uptime: uptimeSeconds,
    uptimeFormatted: formatDuration(uptimeSeconds),
    memoryMb: Math.round(mem.rss / 1024 / 1024),
    database: dbStates[mongoose.connection.readyState] || "unknown",
    timestamp: new Date().toISOString(),
  });
});

app.use(routes);

app.get("/private", authenticate, (req, res) => {
  return res.status(200).json({ message: "Iam private!", user: req.user });
});

app.use(notFoundHandler);
app.use(errorHandler);

const dbConnectionString = env.mongodbUri;

if (!dbConnectionString) {
  console.error("MONGODB_URI is not defined in environment variables");
  process.exit(1);
}

connectDatabase(dbConnectionString)
  .then(async () => {
    const server = app.listen(PORT, () => {
      console.log(`Serving on port ${PORT}`);
    });

    const shutdown = async (signal) => {
      console.log(`Received ${signal}, shutting down gracefully...`);
      server.close(async () => {
        await disconnectDatabase();
        process.exit(0);
      });
    };

    process.on("SIGTERM", () => void shutdown("SIGTERM"));
    process.on("SIGINT", () => void shutdown("SIGINT"));
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err);
  });

module.exports = { app };
