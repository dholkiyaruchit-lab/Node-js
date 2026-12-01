import passport from "passport";
import googlePassport from "passport-google-oauth20";
import UserModel from "../model/user.model.js";

import dotenv from "dotenv";

dotenv.config({ path: "./.env" });

const googleStrategy = googlePassport.Strategy;

passport.use(
  new googleStrategy(
    {
      clientID: process.env.gClient_ID,
      clientSecret: process.env.gClient_SECRET,
      callbackURL: process.env.callbackURL,
    },
    async function (accessToken, refreshToken, profile, done) {
      try {
        const alreadyUser = await UserModel.findOne({ googleId: profile.id });

        if (!alreadyUser) {
          const newUser = await UserModel.create({
            googleId: profile.id,
            name: profile.displayName,
            email: profile.emails[0]?.value,
          });
          done(null,newUser);
        }
        done(null,alreadyUser);
      } catch (error) {
        console.log(error.message)
      }
    },
  ),
);
