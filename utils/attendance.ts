export const isAttendanceExpired = (
  createdAt: Date,
  timeLimitMinutes: number,
  now: Date = new Date()
): boolean => {
  const expiresAt = createdAt.getTime() + timeLimitMinutes * 60 * 1000;
  return now.getTime() > expiresAt;
};
