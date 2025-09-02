// backend/seed.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Formation from "./models/Formation.js";
import Drill from "./models/Drill.js";
import Player from "./models/Player.js";

dotenv.config();

async function seed(option = "all") {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    if (option === "all" || option === "formations") {
      await Formation.deleteMany();
      const formations = await Formation.insertMany([
        { name: "4-3-3", description: "Attacking formation with width" },
        { name: "4-4-2", description: "Classic balanced setup" },
      ]);
      console.log(` Formations inserted: ${formations.length}`);
      formations.forEach(f => console.log(`   - ${f.name}`));
    }

    if (option === "all" || option === "drills") {
      await Drill.deleteMany();
      const drills = await Drill.insertMany([
        { name: "Passing Drill", type: "Technical", difficulty: "Easy" },
        { name: "Pressing Drill", type: "Tactical", difficulty: "Medium" },
      ]);
      console.log(` Drills inserted: ${drills.length}`);
      drills.forEach(d => console.log(`   - ${d.name} (${d.type}, ${d.difficulty})`));
    }

    if (option === "all" || option === "players") {
      await Player.deleteMany();
      const players = await Player.insertMany([
        { name: "John Doe", position: "Forward", progress: "Improving" },
        { name: "Mark Lee", position: "Midfielder", progress: "Strong" },
      ]);
      console.log(` Players inserted: ${players.length}`);
      players.forEach(p => console.log(`   - ${p.name} (${p.position}, ${p.progress})`));
    }

    console.log("\n✔ Database seeding complete!");
  } catch (err) {
    console.error(" Seeding error:", err);
  } finally {
    await mongoose.disconnect();
  }
}

// allow: `node seed.js drills` / `node seed.js players` / `node seed.js`
const option = process.argv[2] || "all";
seed(option);
