import express from "express";
import connectDB from "./lib/db.js";
import pagesrouter from "./router/MedicalScienceRouter.js";
import cors from 'cors';
import dotenv from "dotenv";
const app = express();

dotenv.config();
app.use(cors(
  { origin: "http://localhost:3000" },
  { credentials: true },
  { methods: ["GET", "POST", "PUT", "DELETE"] },
));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use("/api/v1", pagesrouter);
app.use("/uploads", express.static("src/uploads"));

const PORT = 3000;

const startServer = async () => {
  try {
    await connectDB();
    console.log(" MongoDB Connected");

    app.listen(PORT, () => {
      console.log(` Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error(" DB Connection Failed:", err);
    process.exit(1);
  }
};

startServer();

