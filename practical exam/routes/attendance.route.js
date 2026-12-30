import express from "express";
import auth from "../middleware/auth.js";
import attendanceController from "../controller/attendance.controller.js";
const attendanceRoute = express.Router();

attendanceRoute.post("/mark", auth, attendanceController.markAttendance);
attendanceRoute.get("/today", auth, attendanceController.TodayAttendance);

export default attendanceRoute;
