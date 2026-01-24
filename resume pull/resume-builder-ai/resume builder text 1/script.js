/* =========================
   GLOBAL STATE
========================= */
let currentStep = 1;
let selectedTemplate = "modern";
let experienceCount = 0;
let educationCount = 0;

// Resume data object
let resumeData = {
  personal: {},
  experience: [],
  education: [],
  skills: [],
  template: "modern",
  accentColor: "#3b82f6"
};

/* =========================
   INITIALIZATION
========================= */
document.addEventListener("DOMContentLoaded", function() {
  loadResume();
  initializeExperienceSection();
  initializeEducationSection();
  updatePreview();
});

/* =========================
   STEP NAVIGATION
========================= */
function nextStep() {
  if (currentStep < 5) {
    validateStep(currentStep);
    document.getElementById(`step${currentStep}`).classList.add("hidden");
    currentStep++;
    document.getElementById(`step${currentStep}`).classList.remove("hidden");
    updateProgress();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function prevStep() {
  if (currentStep > 1) {
    document.getElementById(`step${currentStep}`).classList.add("hidden");
    currentStep--;
    document.getElementById(`step${currentStep}`).classList.remove("hidden");
    updateProgress();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function updateProgress() {
  document.getElementById("currentStep").textContent = currentStep;
  const progressPercent = (currentStep / 5) * 100;
  document.getElementById("progressBar").style.width = progressPercent + "%";
}

/* =========================
   FORM VALIDATION
========================= */
function validateStep(step) {
  switch(step) {
    case 1:
      const name = document.getElementById("fullName").value.trim();
      if (!name) {
        alert("Please enter your full name");
        return false;
      }
      break;
  }
  return true;
}

/* =========================
   EXPERIENCE MANAGEMENT
========================= */
function initializeExperienceSection() {
  const container = document.getElementById("experienceContainer");
  container.innerHTML = "";
  
  if (resumeData.experience.length === 0) {
    addExperience();
  } else {
    resumeData.experience.forEach((exp, index) => {
      addExperienceField(index, exp);
    });
  }
}

function addExperience() {
  const newExp = {
    jobTitle: "",
    company: "",
    startDate: "",
    endDate: "",
    description: ""
  };
  resumeData.experience.push(newExp);
  addExperienceField(resumeData.experience.length - 1, newExp);
}

function addExperienceField(index, exp) {
  const container = document.getElementById("experienceContainer");
  const expDiv = document.createElement("div");
  expDiv.className = "experience-block";
  expDiv.id = `exp-${index}`;
  expDiv.innerHTML = `
    <div class="section-header">
      <h4>Position ${index + 1}</h4>
      <button class="btn-remove" onclick="removeExperience(${index})">Remove</button>
    </div>
    <input type="text" placeholder="Job Title" value="${exp.jobTitle}" 
           onchange="resumeData.experience[${index}].jobTitle=this.value;autoSave();updatePreview()">
    <input type="text" placeholder="Company" value="${exp.company}" 
           onchange="resumeData.experience[${index}].company=this.value;autoSave();updatePreview()">
    <div class="date-inputs">
      <input type="month" value="${exp.startDate}" 
             onchange="resumeData.experience[${index}].startDate=this.value;autoSave();updatePreview()">
      <input type="month" value="${exp.endDate}" 
             onchange="resumeData.experience[${index}].endDate=this.value;autoSave();updatePreview()">
    </div>
    <textarea placeholder="Job description" rows="3" 
              onchange="resumeData.experience[${index}].description=this.value;autoSave();updatePreview()">${exp.description}</textarea>
  `;
  container.appendChild(expDiv);
}

function removeExperience(index) {
  resumeData.experience.splice(index, 1);
  initializeExperienceSection();
  autoSave();
  updatePreview();
}

/* =========================
   EDUCATION MANAGEMENT
========================= */
function initializeEducationSection() {
  const container = document.getElementById("educationContainer");
  container.innerHTML = "";
  
  if (resumeData.education.length === 0) {
    addEducation();
  } else {
    resumeData.education.forEach((edu, index) => {
      addEducationField(index, edu);
    });
  }
}

function addEducation() {
  const newEdu = {
    school: "",
    degree: "",
    field: "",
    graduationDate: ""
  };
  resumeData.education.push(newEdu);
  addEducationField(resumeData.education.length - 1, newEdu);
}

function addEducationField(index, edu) {
  const container = document.getElementById("educationContainer");
  const eduDiv = document.createElement("div");
  eduDiv.className = "education-block";
  eduDiv.id = `edu-${index}`;
  eduDiv.innerHTML = `
    <div class="section-header">
      <h4>Education ${index + 1}</h4>
      <button class="btn-remove" onclick="removeEducation(${index})">Remove</button>
    </div>
    <input type="text" placeholder="School/University" value="${edu.school}" 
           onchange="resumeData.education[${index}].school=this.value;autoSave();updatePreview()">
    <input type="text" placeholder="Degree" value="${edu.degree}" 
           onchange="resumeData.education[${index}].degree=this.value;autoSave();updatePreview()">
    <input type="text" placeholder="Field of Study" value="${edu.field}" 
           onchange="resumeData.education[${index}].field=this.value;autoSave();updatePreview()">
    <input type="month" value="${edu.graduationDate}" 
           onchange="resumeData.education[${index}].graduationDate=this.value;autoSave();updatePreview()">
  `;
  container.appendChild(eduDiv);
}

function removeEducation(index) {
  resumeData.education.splice(index, 1);
  initializeEducationSection();
  autoSave();
  updatePreview();
}

/* =========================
   SKILLS MANAGEMENT
========================= */
document.addEventListener("DOMContentLoaded", function() {
  const skillsField = document.getElementById("skills");
  if (skillsField) {
    skillsField.addEventListener("change", updateSkillTags);
  }
});

function updateSkillTags() {
  const skillsInput = document.getElementById("skills").value;
  const skills = skillsInput.split(",").map(s => s.trim()).filter(s => s);
  resumeData.skills = skills;
  
  const skillsContainer = document.getElementById("skillTags");
  skillsContainer.innerHTML = "";
  
  skills.forEach(skill => {
    const tag = document.createElement("span");
    tag.className = "skill-tag";
    tag.innerHTML = `${skill} <span class="remove-skill" onclick="removeSkill('${skill}')">×</span>`;
    skillsContainer.appendChild(tag);
  });
}

function removeSkill(skill) {
  resumeData.skills = resumeData.skills.filter(s => s !== skill);
  document.getElementById("skills").value = resumeData.skills.join(", ");
  updateSkillTags();
  autoSave();
  updatePreview();
}

/* =========================
   TEMPLATE SELECTION
========================= */
function selectTemplate(template) {
  selectedTemplate = template;
  resumeData.template = template;
  
  // Update UI
  document.querySelectorAll(".template-card").forEach(card => {
    card.classList.remove("selected");
  });
  event.currentTarget.classList.add("selected");
  
  autoSave();
  updatePreview();
}

/* =========================
   LIVE PREVIEW UPDATE
========================= */
function updatePreview() {
  // Collect form data
  resumeData.personal = {
    fullName: document.getElementById("fullName").value || "Your Name",
    email: document.getElementById("email").value || "email@example.com",
    phone: document.getElementById("phone").value || "000-000-0000",
    location: document.getElementById("location").value || "City, Country",
    summary: document.getElementById("summary").value || "Professional summary goes here"
  };
  
  resumeData.accentColor = document.getElementById("accentColor")?.value || "#3b82f6";
  
  const preview = document.getElementById("resumePreview");
  preview.innerHTML = generateResumeHTML(resumeData);
  preview.className = `resume-preview ${selectedTemplate}`;
}

function generateResumeHTML(data) {
  const { personal, experience, education, skills, template, accentColor } = data;
  
  let html = "";

  // Header
  html += `
    <div class="resume-header" style="border-color: ${accentColor}">
      <h1>${personal.fullName}</h1>
      <div class="contact-info">
        ${personal.email ? `<span>📧 ${personal.email}</span>` : ""}
        ${personal.phone ? `<span>📱 ${personal.phone}</span>` : ""}
        ${personal.location ? `<span>📍 ${personal.location}</span>` : ""}
      </div>
    </div>
  `;

  // Summary
  if (personal.summary) {
    html += `
      <section class="resume-section">
        <h3 style="color: ${accentColor}">Professional Summary</h3>
        <p>${personal.summary}</p>
      </section>
    `;
  }

  // Experience
  if (experience.length > 0 && experience[0].jobTitle) {
    html += `<section class="resume-section">
      <h3 style="color: ${accentColor}">Work Experience</h3>`;
    
    experience.forEach(exp => {
      if (exp.jobTitle) {
        const startDate = exp.startDate ? new Date(exp.startDate + "-01").toLocaleDateString("en-US", {month: "short", year: "numeric"}) : "";
        const endDate = exp.endDate ? new Date(exp.endDate + "-01").toLocaleDateString("en-US", {month: "short", year: "numeric"}) : "";
        
        html += `
          <div class="resume-item">
            <div class="item-header">
              <h4>${exp.jobTitle}</h4>
              <span class="date">${startDate} – ${endDate}</span>
            </div>
            <p class="company">${exp.company}</p>
            ${exp.description ? `<p>${exp.description}</p>` : ""}
          </div>
        `;
      }
    });
    html += `</section>`;
  }

  // Education
  if (education.length > 0 && education[0].school) {
    html += `<section class="resume-section">
      <h3 style="color: ${accentColor}">Education</h3>`;
    
    education.forEach(edu => {
      if (edu.school) {
        const gradDate = edu.graduationDate ? new Date(edu.graduationDate + "-01").toLocaleDateString("en-US", {month: "short", year: "numeric"}) : "";
        
        html += `
          <div class="resume-item">
            <div class="item-header">
              <h4>${edu.degree} ${edu.field ? `in ${edu.field}` : ""}</h4>
              <span class="date">${gradDate}</span>
            </div>
            <p class="school">${edu.school}</p>
          </div>
        `;
      }
    });
    html += `</section>`;
  }

  // Skills
  if (skills.length > 0) {
    html += `
      <section class="resume-section">
        <h3 style="color: ${accentColor}">Skills</h3>
        <div class="skills-list">
          ${skills.map(skill => `<span class="skill-badge" style="background-color: ${accentColor}30; color: ${accentColor}">${skill}</span>`).join("")}
        </div>
      </section>
    `;
  }

  return html;
}

/* =========================
   LOCAL STORAGE (AUTO-SAVE)
========================= */
function autoSave() {
  localStorage.setItem("resumeData", JSON.stringify(resumeData));
}

function loadResume() {
  const saved = localStorage.getItem("resumeData");
  if (saved) {
    resumeData = JSON.parse(saved);
    
    // Restore form fields
    document.getElementById("fullName").value = resumeData.personal.fullName || "";
    document.getElementById("email").value = resumeData.personal.email || "";
    document.getElementById("phone").value = resumeData.personal.phone || "";
    document.getElementById("location").value = resumeData.personal.location || "";
    document.getElementById("summary").value = resumeData.personal.summary || "";
    document.getElementById("skills").value = resumeData.skills.join(", ") || "";
    document.getElementById("accentColor").value = resumeData.accentColor || "#3b82f6";
    
    selectedTemplate = resumeData.template || "modern";
    initializeExperienceSection();
    initializeEducationSection();
  }
}

function resetResume() {
  if (confirm("Are you sure you want to clear all data? This cannot be undone.")) {
    localStorage.removeItem("resumeData");
    location.reload();
  }
}

/* =========================
   PDF DOWNLOAD
========================= */
function downloadPDF() {
  const element = document.getElementById("resumePreview");
  const filename = `${resumeData.personal.fullName || "Resume"}.pdf`;
  
  const opt = {
    margin: 10,
    filename: filename,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
  };
  
  html2pdf().set(opt).from(element).save();
}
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

