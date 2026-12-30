import express from "express"
import facultyController from "../controller/faculty.controller.js"
import auth from "../middleware/auth.js"


const facultyRouter = express.Router()

facultyRouter.post("/add", facultyController.addFaculty)
facultyRouter.get("/getById/:id",facultyController.getFacultyById);

facultyRouter.post("/login",facultyController.login)
facultyRouter.post("/logout",auth,facultyController.logout);

facultyRouter.delete("/delete/:id",auth,facultyController.deleteFacultyById)
facultyRouter.patch("/update/:id",auth,facultyController.updateFaculty)


export default facultyRouter;