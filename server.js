require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const Project = require("./models/Project");
const Message = require("./models/Message");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Portfolio API is running" });
});

app.get("/api/projects", async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: "Unable to load projects." });
  }
});

app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    if (![name, email, message].every(value => typeof value === "string" && value.trim())) {
      return res.status(400).json({ message: "Please enter your name, email and message." });
    }
    const savedMessage = await Message.create({
      name: name.trim(),
      email: email.trim(),
      subject: typeof subject === "string" ? subject.trim() : "",
      message: message.trim()
    });
    res.status(201).json({ message: "Thank you! Your message has been received.", id: savedMessage._id });
  } catch (error) {
    res.status(500).json({ message: "Message could not be sent. Please try again later." });
  }
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

async function startServer() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing. Copy .env.example to .env and configure it.");
    }
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");
    app.listen(PORT, () => console.log(`Portfolio running at http://localhost:${PORT}`));
  } catch (error) {
    console.error("Startup error:", error.message);
    process.exit(1);
  }
}
startServer();
