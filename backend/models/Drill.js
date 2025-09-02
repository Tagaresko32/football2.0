import mongoose from "mongoose";

const drillSchema = new mongoose.Schema({
    name: { type: String, required: true },
    type: { type: String, enum: ["Technical", "Tactical", "Physical"], required: true },
    difficulty: { type: String, enum: ["Easy", "Medium", "Hard"], required: true }
});

export default mongoose.model("Drill", drillSchema);