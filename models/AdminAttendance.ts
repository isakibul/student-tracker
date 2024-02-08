import { Document, model, Schema } from "mongoose";

export interface IAdminAttendance extends Document {
  timeLimit?: number;
  status?: string;
  createdAt?: Date;
}

const adminAttendanceSchema = new Schema<IAdminAttendance>({
  timeLimit: Number,
  status: String,
  createdAt: Date,
});

const AdminAttendance = model<IAdminAttendance>(
  "AdminAttendance",
  adminAttendanceSchema
);

export default AdminAttendance;
