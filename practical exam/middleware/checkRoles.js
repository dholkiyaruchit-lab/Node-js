import httpError from "./HttpError.js";
const checkRoles =
  (...Roles) =>
  (req, res, next) => {
    try {
      if (!req.faculty) {
        return next(new httpError("please authenticate", 400));
      }
      if (!Roles.includes(req.Employee.Role)) {
        return next(new httpError("forbidden access denied", 403));
      }
      next();
    } catch (error) {
      next(new httpError(error.message));
    }
  };
export default checkRoles;