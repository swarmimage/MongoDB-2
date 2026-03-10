import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";

const DB_URI = process.env.DB_URI;

export async function connectDB() {
  try {
    if (!DB_URI) {
      throw new Error("DB_URI not found in .env");
    }

    await mongoose.connect(DB_URI);

    console.log("MongoDB connected ✅");
  } catch (error) {
    console.error("Error connecting to DB:", error.message);
    process.exit(1);
  }
}
