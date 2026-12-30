import express from "express";
import auth from "../middleware/auth.js"
import checkRoles from "../middleware/checkRoles.js";
import facultyModel from "../model/faculty.model.js";
import facultyController from "../controller/faculty.controller.js";

const adminRouter = express.Router();

adminRouter.delete("/deleteFaculty/:id",auth,checkRoles("admin"),facultyController.deleteFacultyById);
adminRouter.patch("/updateFaculty/:id",auth,checkRoles("admin"),facultyController.updateFaculty);

export default adminRouter;