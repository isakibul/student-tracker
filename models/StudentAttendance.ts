import { Document, model, Schema, Types } from "mongoose";

export interface IStudentAttendance extends Document {
  user: Types.ObjectId;
  adminAttendance: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const studentAttendanceSchema = new Schema<IStudentAttendance>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    adminAttendance: {
      type: Schema.Types.ObjectId,
      ref: "AdminAttendance",
      required: true,
    },
  },
  { timestamps: true }
);

studentAttendanceSchema.index({ user: 1, adminAttendance: 1 }, { unique: true });
studentAttendanceSchema.index({ createdAt: -1 });

const StudentAttendance = model<IStudentAttendance>(
  "StudentAttendance",
  studentAttendanceSchema
);

export default StudentAttendance;
