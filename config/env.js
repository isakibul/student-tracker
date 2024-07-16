require("dotenv").config();

const parsePositiveInt = (value, fallback) => {
  const num = Number(value);
  return Number.isInteger(num) && num > 0 ? num : fallback;
};

const env = {
  port: parsePositiveInt(process.env.PORT, 4000),
  nodeEnv: process.env.NODE_ENV || "development",
  corsOrigin: process.env.CORS_ORIGIN || "*",
  mongodbUri: process.env.MONGODB_URI || "",
  jwtSecret: process.env.JWT_SECRET || "secret-key",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "1h",
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET || "refresh-secret-key",
  jwtRefreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || "7d",
  rateLimitWindowMs: parsePositiveInt(
    process.env.RATE_LIMIT_WINDOW_MS,
    15 * 60 * 1000
  ),
  rateLimitMax: parsePositiveInt(process.env.RATE_LIMIT_MAX, 100),
  defaultPageSize: parsePositiveInt(process.env.DEFAULT_PAGE_SIZE, 20),
  appVersion: process.env.npm_package_version || "1.0.0",
};

module.exports = env;
