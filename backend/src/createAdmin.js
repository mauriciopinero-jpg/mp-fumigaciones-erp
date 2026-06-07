import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "./models/User.js";

dotenv.config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const passwordHash = await bcrypt.hash("123456", 10);

    await User.create({
      email: "admin@mp.com",
      password: passwordHash,
      role: "admin",
    });

    console.log("Admin creado");

    process.exit();
  } catch (error) {
    console.log(error);
  }
};

createAdmin();