import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      trim: true,
      minlength: 6,
    },
    tokens: [
      {
        token: {
          type: String,
          required: true,
        },
      },
    ],
    role: {
      type: String,
      enum: ["customer", "admin", "organizer", "staff"],
      default: "customer",
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: String,
      enum: ["active", "inactive", "disabled"],
      default: "active",
    },
  },
  {
    timestamps: true,
  },
);
userSchema.pre("save", async function () {
  try {
    const user = this;

    if (user.isModified("password")) {
      user.password = await bcrypt.hash(user.password, 10);
    }
  } catch (error) {
    throw new Error("password hashing failed");
  }
});

userSchema.statics.findByCredential = async function (email, password) {
  try {
    const user = await this.findOne({ email });

    if (!user) {
      throw new Error("unable to login");
    }
    const isMAtched = await bcrypt.compare(password, user.password);
    if (!isMAtched) {
      throw new Error("unable to login");
    }
    return user;
  } catch (error) {
    throw new Error(error.message);
  }
};
userSchema.methods.generateAuthToken = async function () {
  try {
    const user = this;
    const token = jwt.sign(
      { _id: user._id.toString() },
      process.env.JWT_SECRET,
      { expireIn: "7d" },
    );
    if (!token) {
      throw new Error("failed to generate auth token");
    }
    user.tokens = user.tokens.concat({ token });
    await user.save();
    return token;
  } catch (error) {
    throw new Error(error.message);
  }
};

const userModel = mongoose.model("user", userSchema);
export default userModel;
