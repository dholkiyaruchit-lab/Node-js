import express from "express";

import httpError from "./middleware/HttpError.js";
import connectDB from "./config/db.js";

import authRoute from "./routes/auth.route.js"
import profileRoute from "./routes/profile.route.js"
import passport from "./config/passport.js";

import session from "express-session"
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
app.use(passport.initialize());
app.use(passport.session());
app.use(express.json());
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("home");
});

app.use("/auth", authRoute);
app.use("/profile", profileRoute);

app.use((req, res, next) => {
  return next(new httpError("requested route not found", 404));
});
app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(new httpError(error.message));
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
      throw new Error("Failed to connect DB");
    }
    app.listen(port, (err) => {
      if (err) {
        return console.log(err.message);
      }
      console.log(`server running on port ${port}`);
    });
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
}
startServer();
