import { Document, model, Schema } from "mongoose";

export type AttendanceStatus = "RUNNING" | "COMPLETED";

export interface IAdminAttendance extends Document {
  timeLimit: number;
  status: AttendanceStatus;
  title?: string;
  notes?: string;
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
    title: {
      type: String,
      trim: true,
      maxlength: 120,
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 500,
    },
  },
  { timestamps: true }
);

adminAttendanceSchema.index({ status: 1, createdAt: -1 });

const AdminAttendance = model<IAdminAttendance>(
  "AdminAttendance",
  adminAttendanceSchema
);

export default AdminAttendance;
