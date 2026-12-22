import express from "express";
import userController from "./user.controller.js";

const UserRoute = express.Router();

UserRoute.post("/register",userController.registerUser);
UserRoute.get("/getUser/:id",userController.getUserById);
UserRoute.put("/updateUser/:id",userController.updateUser)
UserRoute.delete("/deleteUser/:id",userController.deleteUser);

export default UserRoute;