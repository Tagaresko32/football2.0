import mongoose from "mongoose";
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import formationRoutes from "./routes/formations.js";
import drillRoutes from "./routes/drills.js";
import playerRoutes from "./routes/players.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/formations", formationRoutes);
app.use("/api/drills", drillRoutes);
app.use("/api/players", playerRoutes);

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)  // ← no deprecated options
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => console.log(`🚀 Backend running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("🚩 MongoDB error:", err);
    app.listen(PORT, () => console.log(`🚀 Backend running on http://localhost:${PORT}`));
  });
