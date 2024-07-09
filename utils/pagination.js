const parsePagination = (
  rawPage,
  rawLimit,
  defaultLimit = 20,
  maxLimit = 100
) => {
  const parsedPage = Number(rawPage);
  const parsedLimit = Number(rawLimit);

  const page =
    Number.isFinite(parsedPage) && parsedPage >= 1 ? Math.floor(parsedPage) : 1;
  const limit =
    Number.isFinite(parsedLimit) && parsedLimit >= 1
      ? Math.min(maxLimit, Math.floor(parsedLimit))
      : defaultLimit;

  return {
    page,
    limit,
    skip: (page - 1) * limit,
  };
};

const calculateTotalPages = (total, limit) => {
  if (!limit || limit <= 0) {
    return 0;
  }
  return Math.ceil(Math.max(0, total) / limit);
};

module.exports = { parsePagination, calculateTotalPages };
