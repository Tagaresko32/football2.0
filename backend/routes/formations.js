import express from "express";
import Formation from "../models/Formation.js";

const router = express.Router();

router.get("/", async (req, res) => {
    const data = await Formation.find();
    res.json(data);
});

router.post("/", async (req, res) => {
    const newFormation = new Formation (req.body);
    await newFormation.save();
    res.json(newFormation);
});

export default router;