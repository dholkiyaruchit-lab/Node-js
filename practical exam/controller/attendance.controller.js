import attendanceModel from "../model/attendance.model.js";
import httpError from "../middleware/HttpError.js";

const markAttendance = async (req, res, next) => {
  try {
    const { facultyName, status } = req.body;

    const attendance = await attendanceModel({
      facultyName,
      status,
      markedBy: req.faculty._id,
    });
    await attendance.save();

    await attendance.populate([
      {
        path: "facultyName",
        select: "name email role address",
      },
      {
        path: "markedBy",
        select: "name email role address",
      },
    ]);

    res.status(201).json({
      success: true,
      message: "Attendance marked successfully",
      attendance,
    });
  } catch (error) {
    next(new httpError(error.message, 500));
  }
};

const TodayAttendance = async (req, res, next) => {
  try {
    const start = new Date();
    start.setHours(0, 0, 0, 0);

    const end = new Date();
    end.setHours(23, 59, 59, 999);

    const attendance = await attendanceModel
      .find({
        date: {
          $gte: start,
          $lte: end,
        },
      })
      .populate("facultyName", "name email role")
      .populate("markedBy", "name email role");
    res.status(200).json({
      success: true,
      attendance,
    });
  } catch (error) {
    next(new httpError(error.message, 500));
  }
};

export default { markAttendance, TodayAttendance };
