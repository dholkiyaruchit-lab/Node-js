import express from "express";
import userController from "./user.controller.js";
import registerSchema from "./user.valid.js";
import validate from "../../shared/middleware/validation.js";

const UserRoute = express.Router();

UserRoute.post("/register",validate(registerSchema), userController.registerUser);
UserRoute.get("/getUser/:id",userController.getUserById);
UserRoute.put("/updateUser/:id",userController.updateUser)
UserRoute.delete("/deleteUser/:id",userController.deleteUser);

export default UserRoute;