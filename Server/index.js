import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import userRoutes from "./routes/userRoutes.js";
import tripRoutes from "./routes/tripRoutes.js";



dotenv.config();

const app = express();

// middleware
app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);

app.use("/api/trips", tripRoutes);

mongoose.connect("mongodb://localhost:27017/ztripto")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log(err));

  mongoose.connection.on("connected", () => {
  console.log("Connected to DB:", mongoose.connection.name);
});

// test route
app.get("/", (req, res) => {
  res.send("Ztripto API Running 🚀");
});

// server start
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
