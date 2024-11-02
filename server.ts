import cors from "cors";
import express, { Request, Response } from "express";
import helmet from "helmet";
import mongoose from "mongoose";
import env from "./config/env";
import connectDatabase, { disconnectDatabase } from "./db";
import authenticate from "./middleware/authenticate";
import requireJsonContentType from "./middleware/contentType";
import errorHandler from "./middleware/errorHandler";
import requestLogger from "./middleware/logger";
import notFoundHandler from "./middleware/notFound";
import apiRateLimiter from "./middleware/rateLimiter";
import requestIdMiddleware from "./middleware/requestId";
import createTimeoutMiddleware from "./middleware/timeout";
import routes from "./routes";
import { formatDuration } from "./utils/duration";

export const app = express();
const PORT = env.port;

app.use(helmet());
app.use(cors({ origin: env.corsOrigin }));
app.use(requestIdMiddleware);
app.use(createTimeoutMiddleware());
app.use(requestLogger);
app.use(apiRateLimiter);
app.use(express.json({ limit: "1mb" }));
app.use(requireJsonContentType);

app.get("/health", (_req: Request, res: Response) => {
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

app.get("/private", authenticate, (req: Request, res: Response) => {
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

    const shutdown = async (signal: string) => {
      console.log(`Received ${signal}, shutting down gracefully...`);
      server.close(async () => {
        await disconnectDatabase();
        process.exit(0);
      });
    };

    process.on("SIGTERM", () => void shutdown("SIGTERM"));
    process.on("SIGINT", () => void shutdown("SIGINT"));
  })
  .catch((err: unknown) => {
    console.error("Error connecting to MongoDB:", err);
  });
