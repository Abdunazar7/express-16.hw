import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected");
  } catch (err) {
    console.error("MongoDb error:", err.message);
    process.exit(1);
  }
};

export default connectDB;
