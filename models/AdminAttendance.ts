import { Document, model, Schema } from "mongoose";

export type AttendanceStatus = "RUNNING" | "COMPLETED";

export interface IAdminAttendance extends Document {
  timeLimit: number;
  status: AttendanceStatus;
  createdAt: Date;
  updatedAt: Date;
}

const adminAttendanceSchema = new Schema<IAdminAttendance>(
  {
    timeLimit: {
      type: Number,
      required: true,
      max: 180,
      min: 1,
      default: 5,
    },
    status: {
      type: String,
      required: true,
      enum: ["RUNNING", "COMPLETED"],
      default: "RUNNING",
    },
  },
  { timestamps: true }
);

const AdminAttendance = model<IAdminAttendance>(
  "AdminAttendance",
  adminAttendanceSchema
);

export default AdminAttendance;
