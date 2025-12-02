import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("MongoDB Connected Successfully");
  } catch (err) {
    console.log("Database connection error:", err.message);
  }
};

export default connectDB;
