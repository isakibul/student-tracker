export interface AttendanceSessionLike {
  _id?: unknown;
  title?: string;
  status: string;
  timeLimit: number;
  createdAt: Date;
}

export const isAttendanceExpired = (
  createdAt: Date,
  timeLimitMinutes: number,
  now: Date = new Date()
): boolean => {
  const expiresAt = createdAt.getTime() + timeLimitMinutes * 60 * 1000;
  return now.getTime() > expiresAt;
};

export const isAttendanceActive = (
  session: AttendanceSessionLike | null | undefined,
  now: Date = new Date()
): boolean => {
  if (!session || session.status !== "RUNNING") {
    return false;
  }
  return !isAttendanceExpired(session.createdAt, session.timeLimit, now);
};

export const calculateAttendancePercentage = (
  attendedCount: number,
  totalSessions: number
): number => {
  if (totalSessions <= 0) {
    return 0;
  }
  return Number(((attendedCount / totalSessions) * 100).toFixed(2));
};

export interface CsvAttendeeRow {
  studentId: string;
  name: string;
  email: string;
  submittedAt: string;
}

const escapeCsvField = (value: string): string => {
  if (value.includes(",") || value.includes('"') || value.includes("\n")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
};

export const formatAttendeesCsv = (rows: CsvAttendeeRow[]): string => {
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

export const getRemainingMinutes = (
  createdAt: Date,
  timeLimitMinutes: number,
  now: Date = new Date()
): number => {
  const expiresAt = createdAt.getTime() + timeLimitMinutes * 60 * 1000;
  const diffMs = expiresAt - now.getTime();
  if (diffMs <= 0) {
    return 0;
  }
  return Math.ceil(diffMs / 60000);
};

export const formatSessionSummary = (
  session: AttendanceSessionLike,
  now: Date = new Date()
) => {
  return {
    id: session._id,
    title: session.title || null,
    status: session.status,
    timeLimit: session.timeLimit,
    remainingMinutes: getRemainingMinutes(
      session.createdAt,
      session.timeLimit,
      now
    ),
    createdAt: session.createdAt,
  };
};
