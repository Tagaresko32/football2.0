import express from "express";
import Player from "../models/Player.js";

const router = express.Router();

router.get("/", async (req, res) => {
    const data = await Player.find();
    res.json(data);
});

router.post("/", async (req, res) => {
    const newPlayer = new Player(req.body);
    await newPlayer.save();
    res.json(newPlayer);
});

export default router;

