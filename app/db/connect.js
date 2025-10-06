import mongoose from "mongoose";

const connectDB = async () => {
  try {
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(process.env.DB_URI);
      console.log("MongoDB connected successfully!");
    }
  } catch (error) {
    // edits
    console.log("MongoDB connection error:", error);
  }
};

export default connectDB;
