require("dotenv").config();
const mongoose = require("mongoose");
const Project = require("./models/Project");

const sampleProjects = [
  {
    title: "College Information Chatbot",
    description: "A student-support chatbot concept designed to answer common questions about college facilities, departments and academic information. Replace this description with your actual implementation details.",
    techStack: ["Python", "Streamlit", "RAG"],
    category: "AI / ML"
  },
  {
    title: "AI-Based Interview Assistant",
    description: "A concept for an interview practice assistant that can organize questions and help learners review their responses. Update this card when your project is ready.",
    techStack: ["Python", "AI / ML"],
    category: "AI / ML"
  },
  {
    title: "Personal Portfolio Website",
    description: "A responsive full-stack portfolio with a project gallery and a contact form connected to MongoDB.",
    techStack: ["HTML", "CSS", "JavaScript", "Node.js", "MongoDB"],
    category: "Web Development"
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await Project.deleteMany({});
    await Project.insertMany(sampleProjects);
    console.log("Sample projects added successfully.");
  } catch (error) {
    console.error(error);
  } finally {
    await mongoose.disconnect();
  }
}
seed();
