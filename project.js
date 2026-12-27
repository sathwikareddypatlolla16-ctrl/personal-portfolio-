const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  techStack: [{ type: String }],
  category: { type: String, default: "Development" },
  liveUrl: { type: String, default: "" },
  githubUrl: { type: String, default: "" }
}, { timestamps: true });

module.exports = mongoose.model("Project", projectSchema);
