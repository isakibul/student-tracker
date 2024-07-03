const safeJsonParse = (raw, fallback = null) => {
  if (typeof raw !== "string") {
    return fallback;
  }
  try {
    return JSON.parse(raw);
  } catch (_e) {
    return fallback;
  }
};

module.exports = { safeJsonParse };
