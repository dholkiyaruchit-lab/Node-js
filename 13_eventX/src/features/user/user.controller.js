import userModel from "./user.model.js";
import httpError from "../../shared/middleware/HttpError.js";

const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const newUser = new userModel({
      name,
      email,
      password,
    });
    await newUser.save();
    res.status(201).json({
      success: true,
      message: "user added successfully",
      newUser,
    });
  } catch (error) {
    return next(new httpError(error.message, 500));
  }
};
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findByCredential(email, password);

    if (!user) {
      next(new httpError("unable to login", 400));
    }

    const token = await user.generateAuthToken();


    res.status(200).json({
      success: true,
      message: "user logged in successfully",
      user,
      token,
    });
  } catch (error) {
    return next(new httpError(error.message, 500));
  }
};
const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await userModel.findById(id);

    if (!user) {
      return next(new httpError("user not found with this id", 404));
    }

    return res
      .status(200)
      .json({ success: true, message: "user found", user });
  } catch (error) {
    return next(new httpError(error.message, 500));
  }
};
const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    const userUpdate = await userModel.findById(id);

    if (!userUpdate) {
      return next(new httpError("user not found with this id", 404));
    }

    const updates = Object.keys(req.body);


    const allowedFields = ["name", "email"];

    const isValidUpdate = updates.every((u) => allowedFields.includes(u));


    if (!isValidUpdate) {
      return next(new httpError("only allowed field can be update", 400));
    }

    updates.forEach((update) => (userUpdate[update] = req.body[update]));

    await userUpdate.save();

    res.status(200).json({
      success: true,
      message: "user updated successfully",
      userUpdate,
    });
  } catch (error) {
    return next(new httpError(error.message, 500));
  }
};
const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    const userStudent = await userModel.findByIdAndDelete(id);

    if (!userStudent) {
      return next(new httpError("user not deleted with this id", 400));
    }

    res
      .status(200)
      .json({ success: true, message: "user data deleted successfully" });
  } catch (error) {
    next(new httpError(error.message, 500));
  }
};
export default {registerUser,getUserById,updateUser,deleteUser}