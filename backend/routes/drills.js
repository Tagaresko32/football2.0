import express from "express";
import Drill from "../models/Drill.js";

const router = express.Router();

router.get("/", async (req, res) => {
    const data = await Drill.find();
    res.json(data);
});

router.post("/", async (req, res) => {
    const newDrill = new Drill(req.body);
    await newDrill.save();
    res.json(newDrill);
});

export default router;