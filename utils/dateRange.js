const parseDateRange = (rawFrom, rawTo) => {
  const result = {};

  if (typeof rawFrom === "string" && rawFrom.trim()) {
    const parsed = new Date(rawFrom);
    if (!Number.isNaN(parsed.getTime())) {
      result.from = parsed;
    }
  }

  if (typeof rawTo === "string" && rawTo.trim()) {
    const parsed = new Date(rawTo);
    if (!Number.isNaN(parsed.getTime())) {
      result.to = parsed;
    }
  }

  return result;
};

module.exports = { parseDateRange };
