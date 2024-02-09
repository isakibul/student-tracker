import { Document, model, Schema, Types } from "mongoose";

export interface IStudentAttendance extends Document {
  createdAt?: Date;
  user?: Types.ObjectId;
  adminAttendance?: Types.ObjectId;
}

const studentAttendanceSchema = new Schema<IStudentAttendance>({
  createdAt: Date,
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  adminAttendance: {
    type: Schema.Types.ObjectId,
    ref: "AdminAttendance",
  },
});

const StudentAttendance = model<IStudentAttendance>(
  "StudentAttendance",
  studentAttendanceSchema
);

export default StudentAttendance;
