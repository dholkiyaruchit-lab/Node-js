import facultyModel from "../model/faculty.model.js";
import httpError from "../middleware/HttpError.js";

const addFaculty = async function (req, res, next) {
  try {
    const { name, email, password, role, address } = req.body;

    const newFaculty = await facultyModel({
      name,
      email,
      password,
      role,
      address,
    });

    await newFaculty.save();

    res.status(201).json({
      success: true,
      message: "new faculty added successfully",
      newFaculty,
    });
  } catch (error) {
    next(new httpError(error.message, 500));
  }
};
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const faculty = await facultyModel.findByCredential(email, password);

    if (!faculty) {
      return next(new httpError("faculty note found", 404));
    }

    const token = await faculty.generateAuthToken();

    res.status(200).json({
      success: true,
      message: "faculty login successfully",
      faculty,
      token,
    });
  } catch (error) {
    next(new httpError(error.message, 500));
  }
};
const getFacultyById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const faculty = await facultyModel.findById(id);

    if (!faculty) {
      return next(new httpError("faculty not found with this id", 404));
    }

    return res
      .status(200)
      .json({ success: true, message: "faculty found", faculty });
  } catch (error) {
    return next(new httpError(error.message, 500));
  }
};

const deleteFacultyById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const faculty = await facultyModel.findByIdAndDelete(id);

    if (!faculty) {
      return next(new httpError("faculty not found with this id", 404));
    }

    res
      .status(200)
      .json({ success: true, message: "faculty deleted successfully" });
  } catch (error) {
    return next(new httpError(error.message, 500));
  }
};

const updateFaculty = async (req, res, next) => {
  try {
    const { id } = req.params;

    const faculty = await facultyModel.findById(id);

    if (!faculty) {
      return next(new httpError("faculty not found with this id", 404));
    }

    const updates = Object.keys(req.body);

    const allowedUpdates = ["name", "email", "mobile"];

    const isValidUpdates = updates.every((u) => allowedUpdates.includes(u));

    if (!isValidUpdates) {
      return next(new httpError("only allowed field can be updates", 400));
    }

    updates.forEach((update) => (faculty[update] = req.body[update]));

    await faculty.save();

    res.status(200).json({
      success: true,
      message: "faculty data updated successfully",
      faculty,
    });
  } catch (error) {
    return next(new httpError(error.message, 500));
  }
};

const logout = async (req, res, next) => {
  try {
    const faculty = req.faculty;

    if (!faculty) {
      return next(new httpError("please authenticate", 401));
    }

    faculty.tokens = faculty.tokens.filter((t) => t.token !== req.token);
    await faculty.save();

    res
      .status(200)
      .json({ success: true, message: "faculty logout successfully" });
  } catch (error) {
    next(new httpError(error.message, 500));
  }
};
export default {addFaculty,login,getFacultyById,logout,updateFaculty,deleteFacultyById}
