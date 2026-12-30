import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema(
  {
    facultyName: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "faculty",
      required: true,
    },

    status: {
      type: String,
      enum: ["Present", "Absent"],
      required: true,
    },

    date: {
      type: Date,
      default: Date.now,
    },

    markedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "faculty",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const AttendanceModel = mongoose.model("Attendance", attendanceSchema);

export default AttendanceModel;
