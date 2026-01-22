/* =========================
   GLOBAL VARIABLES
========================= */
let selectedTemplate = "";
let selectedColor = "#38bdf8";

/* =========================
   POPUP CONTROLS
========================= */
function openPopup() {
  document.getElementById("popup").classList.remove("hidden");
}

function closePopup() {
  document.getElementById("popup").classList.add("hidden");
}

function startBuilder() {
  closePopup();
  document.getElementById("form-section").classList.remove("hidden");
  window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
}

/* =========================
   FORM → TEMPLATE FLOW
========================= */
function goToTemplates() {
  document.getElementById("form-section").classList.add("hidden");
  document.getElementById("template-section")?.classList.remove("hidden");
}

/* =========================
   TEMPLATE SELECTION
========================= */
function selectTemplate(template) {
  selectedTemplate = template;

  document.getElementById("template-section")?.classList.add("hidden");
  document.getElementById("palette-section")?.classList.remove("hidden");
}

/* =========================
   COLOR PALETTE
========================= */
function selectColor(color) {
  selectedColor = color;

  document.getElementById("palette-section")?.classList.add("hidden");
  generateResume();
}

/* =========================
   RESUME GENERATOR
========================= */
function generateResume() {
  document.getElementById("preview-section")?.classList.remove("hidden");

  const name = document.getElementById("name").value || "Your Name";
  const email = document.getElementById("email").value || "email@example.com";
  const phone = document.getElementById("phone").value || "+91 XXXXX XXXXX";
  const summary = document.getElementById("summary").value || "Your professional summary goes here.";
  const skills = document.getElementById("skills").value || "HTML, CSS, JavaScript";

  let resumeHTML = "";

  /* =========================
     SIMPLE TEMPLATE
  ========================= */
  if (selectedTemplate === "simple") {
    resumeHTML = `
      <h2 style="color:${selectedColor}">${name}</h2>
      <p>${email} | ${phone}</p>
      <hr>
      <h3>Summary</h3>
      <p>${summary}</p>
      <h3>Skills</h3>
      <p>${skills}</p>
    `;
  }

  /* =========================
     MODERN TEMPLATE
  ========================= */
  else if (selectedTemplate === "modern") {
    resumeHTML = `
      <div style="border-left:5px solid ${selectedColor}; padding-left:15px">
        <h2>${name}</h2>
        <p style="color:${selectedColor}">${email} • ${phone}</p>
      </div>
      <h3 style="color:${selectedColor}">Profile</h3>
      <p>${summary}</p>
      <h3 style="color:${selectedColor}">Skills</h3>
      <ul>
        ${skills.split(",").map(skill => `<li>${skill.trim()}</li>`).join("")}
      </ul>
    `;
  }

  /* =========================
     CREATIVE TEMPLATE
  ========================= */
  else if (selectedTemplate === "creative") {
    resumeHTML = `
      <div style="background:${selectedColor}; padding:20px; color:white">
        <h2>${name}</h2>
        <p>${email} | ${phone}</p>
      </div>
      <div style="padding:20px">
        <h3>About Me</h3>
        <p>${summary}</p>
        <h3>Skills</h3>
        <p>${skills}</p>
      </div>
    `;
  }

  document.getElementById("resume-preview").innerHTML = resumeHTML;
}

