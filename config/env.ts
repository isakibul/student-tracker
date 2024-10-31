import "dotenv/config";

const parsePositiveInt = (value: string | undefined, fallback: number): number => {
  const num = Number(value);
  return Number.isInteger(num) && num > 0 ? num : fallback;
};

const parseBooleanEnv = (value: string | undefined, fallback: boolean): boolean => {
  if (value === undefined) return fallback;
  const normalized = value.trim().toLowerCase();
  if (normalized === "true" || normalized === "1") return true;
  if (normalized === "false" || normalized === "0") return false;
  return fallback;
};

export interface EnvConfig {
  port: number;
  nodeEnv: string;
  corsOrigin: string;
  mongodbUri: string;
  jwtSecret: string;
  jwtExpiresIn: string;
  jwtRefreshSecret: string;
  jwtRefreshExpiresIn: string;
  rateLimitWindowMs: number;
  rateLimitMax: number;
  defaultPageSize: number;
  appVersion: string;
  enableRequestLogging: boolean;
}

const env: EnvConfig = {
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
  enableRequestLogging: parseBooleanEnv(process.env.ENABLE_REQUEST_LOGGING, true),
};

export default env;
