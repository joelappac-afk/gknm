import mongoose from "mongoose";

const db = async () => {
  try {
    const url = process.env.MONGODB_URI;

    if (!url) {
      throw new Error("MONGODB_URI is missing");
    }

    await mongoose.connect(url);

  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1);
  }
};

export default db;
