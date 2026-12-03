import passport from "passport";
import googlePassport from "passport-google-oauth20";

import dotenv from "dotenv";
import User from "../model/user.model.js";

dotenv.config({ path: "./.env" });

const googleStrategy = googlePassport.Strategy;

passport.use(
  new googleStrategy(
    {
      clientID: process.env.CLIENT_ID || process.env.gClient_ID,
      clientSecret: process.env.CLIENT_SECRET || process.env.gClient_SECRET,
      callbackURL: process.env.CALLBACK_URL || process.env.callBackURl,
    },
    async function (accessToken, refreshToken, profile, done) {
      try {
        const alreadyUser = await User.findOne({ googleId: profile.id });

        console.log("profile", profile);

        if (!alreadyUser) {
          const newUser = await User.create({
            googleId: profile.id,
            name: profile.displayName,
            email: profile.emails?.[0]?.value,
          });

          console.log(`OAuth user saved: ${newUser.email}`);
          return done(null, newUser);
        }

        return done(null, alreadyUser);
      } catch (error) {
        console.error("OAuth user save failed:", error.message);
        return done(error, null);
      }
    },
  ),
);
passport.serializeUser((user,done)=>{
  done(null,user.id);
})
passport.deserializeUser(async (id,done)=>{
  try {
    
    const user = await User.findById(id);
    done(null,user);
  } catch (error) {
    done(error,null);
  }
})
export default passport;
