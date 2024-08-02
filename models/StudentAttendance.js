const { model, Schema } = require("mongoose");

const studentAttendanceSchema = new Schema(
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

const StudentAttendance = model("StudentAttendance", studentAttendanceSchema);

module.exports = StudentAttendance;
