import express from "express";

import httpError from "./middleware/HttpError.js";
import connectDB from "./config/db.js";

import authRoutes from "./routes/auth.route.js";
import profileRouter from "./routes/profile.route.js";
import Passport from "./config/passport.js";

import session from "express-session";
import dotenv from "dotenv";

dotenv.config({ path: "./.env" });
const app = express();

app.use(
  session({
    secret: process.env.SESSION_SECRET || "local-development-session-secret",
    resave: false,
    saveUninitialized: false,
  }),
);
app.use(express.json());
app.use(Passport.initialize());
app.use(Passport.session());

app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("home", { user: req.user });
});

app.use("/auth", authRoutes);
app.use("/profile", profileRouter);

app.use((req, res, next) => {
  next(new httpError("requested route not found", 404));
});

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }
  res
    .status(error.statusCode || 500)
    .json({ message: error.message || "internal server error" });
});

const port = process.env.PORT || 5000;

async function startServer() {
  try {
    const connect = await connectDB();
    if (!connect) {
      throw new Error("DB connect failed");
    }
    app.listen(port, (err) => {
      if (err) {
        return console.log(err.message);
      }
      console.log(`server is running on port ${port}`);
    });
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
}
startServer();
