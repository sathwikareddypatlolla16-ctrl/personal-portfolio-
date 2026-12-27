const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();

const projectsGrid = document.getElementById("projectsGrid");
async function loadProjects() {
  try {
    const response = await fetch("/api/projects");
    if (!response.ok) throw new Error("Could not load projects");
    const projects = await response.json();
    if (!projects.length) {
      projectsGrid.innerHTML = '<p class="loading">No projects added yet. Add projects to MongoDB to display them here.</p>';
      return;
    }
    projectsGrid.innerHTML = projects.map((project, index) => `
      <article class="project-card">
        <div class="project-top"><span class="project-number">0${index + 1}</span><span class="project-category">${escapeHtml(project.category || "Project")}</span></div>
        <h3>${escapeHtml(project.title)}</h3>
        <p>${escapeHtml(project.description)}</p>
        <div class="tags">${(project.techStack || []).map(item => `<span>${escapeHtml(item)}</span>`).join("")}</div>
      </article>
    `).join("");
  } catch (error) {
    projectsGrid.innerHTML = '<p class="loading">Projects are temporarily unavailable. Please check that the server and database are running.</p>';
  }
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}
loadProjects();

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
contactForm.addEventListener("submit", async event => {
  event.preventDefault();
  formStatus.textContent = "Sending...";
  formStatus.classList.remove("error");
  const payload = Object.fromEntries(new FormData(contactForm).entries());
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "Unable to send message.");
    formStatus.textContent = result.message;
    contactForm.reset();
  } catch (error) {
    formStatus.textContent = error.message || "Something went wrong. Please try again.";
    formStatus.classList.add("error");
  }
});
