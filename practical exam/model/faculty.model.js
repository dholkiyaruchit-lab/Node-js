import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const facultySchema = new mongoose.Schema(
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
    },
    password: {
      type: String,
      required: true,
      validate: (value) => {
        if (value.toLowerCase() === "password") {
          throw new Error("password can not set as a password");
        }
      },
    },
    role: {
      type: String,
      enum: ["faculty", "admin"],
      default: "faculty",
    },
    address: {
      type: String,
      required: true,
    },

    tokens: [
      {
        token: {
          type: String,
          required: true,
        },
      },
    ],
  },
  {
    timestamps: true,
  },
);

facultySchema.pre("save", async function () {
  const faculty = this;
  if (faculty.isModified("password")) {
    faculty.password = await bcrypt.hash(faculty.password, 10);
  }
});

facultySchema.statics.findByCredential = async function (email, password) {
  try {
    const faculty = await this.findOne({ email });

    if (!faculty) {
      throw new Error("unable to login");
    }

    const isMatched = await bcrypt.compare(password, faculty.password);

    if (!isMatched) {
      throw new Error("unable to login");
    }

    return faculty;
  } catch (error) {
    throw new Error(error.message);
  }
};

facultySchema.methods.generateAuthToken = async function () {
  try {
    const faculty = this;

    const token = jwt.sign(
      { _id: faculty._id.toString() },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    if (!token) {
      throw new Error("failed to generate auth token");
    }

    faculty.tokens = faculty.tokens.concat({ token });

    await faculty.save();

    return token;
  } catch (error) {
    throw new Error(error.message);
  }
};

const facultyModel = mongoose.model("faculty", facultySchema);

export default facultyModel;
