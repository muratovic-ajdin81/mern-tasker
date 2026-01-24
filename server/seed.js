import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import Task from "./models/Task.js";

dotenv.config();

async function run() {
  if (!process.env.MONGO_URL) {
    console.error("Nedostaje MONGO_URL u env varijablama.");
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGO_URL);

  // 1) obriši kolekcije (sigurno jer je test app)
  await User.deleteMany({});
  await Task.deleteMany({});

  // 2) napravi 2 korisnika
  const adminPass = await bcrypt.hash("admin123", 10);
  const userPass = await bcrypt.hash("user123", 10);

  await User.create([
    { email: "admin@test.com", passwordHash: adminPass, role: "admin" },
    { email: "user@test.com", passwordHash: userPass, role: "user" },
  ]);

  // 3) ubaci fiksne taskove (ponovljiv baseline)
  await Task.create([
    { title: "Task 01 - baseline", completed: false },
    { title: "Task 02 - baseline", completed: true },
    { title: "Task 03 - baseline", completed: false },
    { title: "Task 04 - baseline", completed: false },
    { title: "Task 05 - baseline", completed: true },
  ]);

  console.log("Seed OK: users + tasks su ubaceni.");
  await mongoose.disconnect();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
