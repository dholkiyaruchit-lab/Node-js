import express from "express";
import passport from "passport";
import HttpError from "../middleware/HttpError.js";

const authRoutes = express.Router();
authRoutes.get("/login", (req, res) => {
  res.render("login");
});

authRoutes.get(
  "/google/login",
  passport.authenticate("google", { scope: ["email", "profile"] }),
);

authRoutes.get(
  "/google/redirect",
  passport.authenticate("google", { failureRedirect: "/" }),
  (req, res) => {
    res.redirect("/profile");
  },
);
authRoutes.get("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) {
      next(new HttpError(err.message, 500));
    }
  });

  res.redirect("/");
});

export default authRoutes;
