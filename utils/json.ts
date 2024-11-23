export const safeJsonParse = <T = unknown>(
  raw: unknown,
  fallback: T | null = null
): T | null => {
  if (typeof raw !== "string") {
    return fallback;
  }
  try {
    return JSON.parse(raw) as T;
  } catch (_e) {
    return fallback;
  }
};
