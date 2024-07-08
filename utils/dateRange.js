const isValidDate = (value) => {
  return value instanceof Date && !Number.isNaN(value.getTime());
};

const parseDateRange = (rawFrom, rawTo) => {
  const result = {};

  if (typeof rawFrom === "string" && rawFrom.trim()) {
    const parsed = new Date(rawFrom);
    if (isValidDate(parsed)) {
      result.from = parsed;
    }
  }

  if (typeof rawTo === "string" && rawTo.trim()) {
    const parsed = new Date(rawTo);
    if (isValidDate(parsed)) {
      result.to = parsed;
    }
  }

  return result;
};

module.exports = { isValidDate, parseDateRange };
