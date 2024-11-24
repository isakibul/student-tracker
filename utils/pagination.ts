export interface PaginationParams {
  page: number;
  limit: number;
  skip: number;
}

export const clampNumber = (value: number, min: number, max: number): number => {
  return Math.min(max, Math.max(min, value));
};

export const parsePagination = (
  rawPage?: unknown,
  rawLimit?: unknown,
  defaultLimit = 20,
  maxLimit = 100
): PaginationParams => {
  const parsedPage = Number(rawPage);
  const parsedLimit = Number(rawLimit);

  const page =
    Number.isFinite(parsedPage) && parsedPage >= 1 ? Math.floor(parsedPage) : 1;
  const limit =
    Number.isFinite(parsedLimit) && parsedLimit >= 1
      ? clampNumber(Math.floor(parsedLimit), 1, maxLimit)
      : defaultLimit;

  return {
    page,
    limit,
    skip: (page - 1) * limit,
  };
};

export const calculateTotalPages = (total: number, limit: number): number => {
  if (!limit || limit <= 0) {
    return 0;
  }
  return Math.ceil(Math.max(0, total) / limit);
};
