import passport from "passport";
import googlePassport from "passport-google-oauth20";
import dotenv from "dotenv";
import userModel from "../model/user.model.js";

dotenv.config({path:"./.env"})
const googleStrategy = googlePassport.Strategy;

passport.use(
  new googleStrategy(
    {
      clientID: process.env.gClient_ID,
      clientSecret: process.env.gClient_SECRET,
      callbackURL: process.env.callBackURl,
    },
    async function (accessToken, refreshToken, profile, done) {
      try {
        const alreadyUser = await userModel.findOne({ googleId: profile.id });

        console.log("profile", profile);

        if (!alreadyUser) {
          const newUser = await userModel.create({
            googleId: profile.id,
            name: profile.displayName,
            email: profile.emails?.[0]?.value,
          });

          console.log(`OAuth user saved: ${newUser.email}`);
          return done(null, newUser);
        }

        return done(null, alreadyUser);
      } catch (error) {
        return done(error, null);
      }
    },
  ),
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await userModel.findById(id);
    done(null, user);
  } catch (error) {
    done(error);
  }
});

export default passport;
