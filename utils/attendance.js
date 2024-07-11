const isAttendanceExpired = (createdAt, timeLimitMinutes, now = new Date()) => {
  const expiresAt = createdAt.getTime() + timeLimitMinutes * 60 * 1000;
  return now.getTime() > expiresAt;
};

const isAttendanceActive = (session, now = new Date()) => {
  if (!session || session.status !== "RUNNING") {
    return false;
  }
  return !isAttendanceExpired(session.createdAt, session.timeLimit, now);
};

const calculateAttendancePercentage = (attendedCount, totalSessions) => {
  if (totalSessions <= 0) {
    return 0;
  }
  return Number(((attendedCount / totalSessions) * 100).toFixed(2));
};

const escapeCsvField = (value) => {
  if (value.includes(",") || value.includes('"') || value.includes("\n")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
};

const formatAttendeesCsv = (rows) => {
  const header = "studentId,name,email,submittedAt";
  const lines = rows.map((row) =>
    [
      escapeCsvField(row.studentId),
      escapeCsvField(row.name),
      escapeCsvField(row.email),
      escapeCsvField(row.submittedAt),
    ].join(",")
  );
  return [header, ...lines].join("\n");
};

const getRemainingMinutes = (createdAt, timeLimitMinutes, now = new Date()) => {
  const expiresAt = createdAt.getTime() + timeLimitMinutes * 60 * 1000;
  const diffMs = expiresAt - now.getTime();
  if (diffMs <= 0) {
    return 0;
  }
  return Math.ceil(diffMs / 60000);
};

const formatSessionSummary = (session, now = new Date()) => {
  return {
    id: session._id,
    title: session.title || null,
    status: session.status,
    timeLimit: session.timeLimit,
    remainingMinutes: getRemainingMinutes(session.createdAt, session.timeLimit, now),
    createdAt: session.createdAt,
  };
};

module.exports = {
  isAttendanceExpired,
  isAttendanceActive,
  calculateAttendancePercentage,
  formatAttendeesCsv,
  getRemainingMinutes,
  formatSessionSummary,
};
