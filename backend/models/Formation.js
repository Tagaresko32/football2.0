import mongoose from "mongoose";

const formationSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: String
});

export default mongoose.model("Formation", formationSchema);