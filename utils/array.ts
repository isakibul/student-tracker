export const uniqueArray = <T>(items: T[]): T[] => {
  return Array.from(new Set(items));
};
