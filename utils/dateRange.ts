export interface DateRange {
  from?: Date;
  to?: Date;
}

export const parseDateRange = (rawFrom?: unknown, rawTo?: unknown): DateRange => {
  const result: DateRange = {};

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
