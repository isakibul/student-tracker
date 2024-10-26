export interface DateRange {
  from?: Date;
  to?: Date;
}

export const isValidDate = (value: unknown): value is Date => {
  return value instanceof Date && !Number.isNaN(value.getTime());
};

export const parseDateRange = (rawFrom?: unknown, rawTo?: unknown): DateRange => {
  const result: DateRange = {};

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

export const formatIsoDate = (date: Date): string => {
  return date.toISOString().split("T")[0];
};
