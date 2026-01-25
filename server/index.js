import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Task from "./models/Task.js";
import authRoutes from "./routes/auth.js";
import auth from "./middleware/auth.js";
import requireRole from "./middleware/requireRole.js";
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);


dotenv.config();

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));









app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello MERN world!" });
});

// Admin-only test ruta (za 403 scenarije)
app.get("/api/admin/ping", auth, requireRole("admin"), (req, res) => {
  res.json({ ok: true, message: "Admin access OK je sada triiiiii" });
});


app.post("/api/contact", (req, res) => {
  const { ime, email, poruka } = req.body;
  if (!ime || !email || !poruka) {
    return res.status(400).json({ error: "Sva polja su obavezna." });
  }
  console.log("Nova poruka:", ime, email, poruka);
  res.status(200).json({ success: true, poruka: "Poruka primljena, hvala!" });
});

// Ruta koja vraća sve taskove
app.get("/api/tasks", async (req, res) => {
  const tasks = await Task.find().sort({ _id: 1 });
  res.json(tasks);
});


// Ruta za kreiranje novog taska (Create)
app.post("/api/tasks", auth, async (req, res) => {
  try {
    const task = await Task.create({ title: req.body.title });
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// Ruta za ažuriranje statusa taska (Update)
// Ruta za ažuriranje statusa taska (Update) - Mongo verzija
app.put("/api/tasks/:id", async (req, res) => {
  try {
    const { completed } = req.body;

    // Serverska validacija tipa
    if (typeof completed !== "boolean") {
      return res
        .status(400)
        .json({ error: "Polje 'completed' mora biti boolean (true ili false)." });
    }

    const updated = await Task.findByIdAndUpdate(
      req.params.id,
      { completed },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ error: "Task sa datim ID-jem nije pronađen." });
    }

    res.json({ message: "Task je uspješno ažuriran.", task: updated });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});



// Ruta za brisanje taska (Delete)
app.delete("/api/tasks/:id", auth, requireRole("admin"), async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Zadatak obrisan" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Ruta koja vraća samo završene (completed) taskove
// Ruta koja vraća samo završene (completed) taskove - Mongo verzija
app.get("/api/tasks/completed", async (req, res) => {
  try {
    const completedTasks = await Task.find({ completed: true });
    res.json(completedTasks);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
