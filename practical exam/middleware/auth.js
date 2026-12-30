
import jwt from "jsonwebtoken";

import httpError from "./HttpError.js";
import faculty from "../model/faculty.model.js";

const auth = async (req, res, next) => {
  try {
    const authHeader = req.header("Authorization");

    if (!authHeader) {
      return next(new httpError("auth header is required", 404));
    }
    const token = authHeader.replace("Bearer ", "");

    const decode = jwt.verify(token, process.env.JWT_SECRET);

    const faculties = await faculty.findOne({
      _id: decode._id,
      "tokens.token": token,
    });
    

    if (!faculties) {
      return next(new httpError("Authentication failed", 404));
    }

    req.faculty = faculties;
    req.token = token;

    next();
  } catch (error) {
    next(new httpError("please authenticate", 401));
  }
};


export default auth;