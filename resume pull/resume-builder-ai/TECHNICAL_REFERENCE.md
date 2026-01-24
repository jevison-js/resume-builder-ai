# 🔧 Technical Reference Guide

## Architecture Overview

```
┌─────────────────────────────────────────────┐
│         User Interface Layer                 │
│  (HTML Form + Live Preview Panel)           │
└────────────┬────────────────────────────────┘
             │ User Input / Event Listeners
             ↓
┌─────────────────────────────────────────────┐
│      JavaScript Automation Layer             │
│  (Form Handling, Validation, Rendering)     │
└────────────┬────────────────────────────────┘
             │ Data Store
             ↓
┌─────────────────────────────────────────────┐
│       Browser Storage Layer                  │
│  (localStorage - Resume Data Persistence)   │
└────────────┬────────────────────────────────┘
             │ Retrieve / Save
             ↓
┌─────────────────────────────────────────────┐
│      Resume Preview & PDF Export             │
│  (HTML2PDF Library for Download)            │
└─────────────────────────────────────────────┘
```

---

## Data Flow Diagrams

### 1. User Input Flow
```
Input Field (oninput event)
    ↓
Event Handler Triggered
    ↓
Update resumeData Object
    ↓
autoSave() Function
    ↓
JSON.stringify()
    ↓
localStorage.setItem()
    ↓
updatePreview() Function
    ↓
generateResumeHTML()
    ↓
Display in Preview Panel
    ↓
User Sees Update (Instant)
```

### 2. Page Load Flow
```
Page Loads (DOMContentLoaded)
    ↓
loadResume() Function
    ↓
localStorage.getItem()
    ↓
JSON.parse() to resumeData
    ↓
Restore Form Fields
    ↓
Initialize Experience/Education
    ↓
updatePreview()
    ↓
Resume Displays with Saved Data
```

### 3. PDF Export Flow
```
User Clicks Download
    ↓
downloadPDF() Function
    ↓
Get Resume Element
    ↓
Configure html2pdf Options
    ↓
Auto-name File: [Your Name].pdf
    ↓
html2pdf().save()
    ↓
PDF Downloads to Device
```

---

## Function Reference

### Navigation Functions

#### `nextStep()`
```javascript
// Moves to next form step
// Validates current step before proceeding
// Updates progress bar
// Scrolls to top
if (currentStep < 5) {
  // Hide current step, show next
  // Increment step counter
  // Update progress bar
  // Scroll to top
}
```

#### `prevStep()`
```javascript
// Moves to previous form step
// Decreases step counter
// Updates progress bar
// No validation needed
if (currentStep > 1) {
  // Hide current step, show previous
  // Decrement step counter
  // Update progress bar
}
```

### Experience/Education Management

#### `addExperience()`
```javascript
// Creates new experience entry
// Adds to resumeData.experience array
// Creates form fields for entry
// Triggers auto-save
```

#### `addEducation()`
```javascript
// Creates new education entry
// Adds to resumeData.education array
// Creates form fields for entry
// Triggers auto-save
```

#### `removeExperience(index)`
```javascript
// Removes experience at index
// Splices from array
// Refreshes form UI
// Updates preview
```

#### `removeEducation(index)`
```javascript
// Removes education at index
// Splices from array
// Refreshes form UI
// Updates preview
```

### Persistence Functions

#### `autoSave()`
```javascript
// Serializes all form data
// Converts to JSON
// Stores in localStorage
// Called on every input change
localStorage.setItem("resumeData", JSON.stringify(resumeData));
```

#### `loadResume()`
```javascript
// Runs on page load
// Retrieves data from localStorage
// Parses JSON
// Restores form fields
// Rebuilds experience/education sections
const saved = localStorage.getItem("resumeData");
if (saved) {
  resumeData = JSON.parse(saved);
  // Restore fields...
}
```

#### `resetResume()`
```javascript
// Clears all data
// Requires user confirmation
// Removes localStorage entry
// Reloads page
localStorage.removeItem("resumeData");
location.reload();
```

### Preview Functions

#### `updatePreview()`
```javascript
// Called on every data change
// Collects form data
// Calls generateResumeHTML()
// Updates preview panel
// Real-time display
```

#### `generateResumeHTML(data)`
```javascript
// Creates formatted resume HTML
// Applies selected template styling
// Applies accent color
// Formats dates and sections
// Returns HTML string
```

### Template Functions

#### `selectTemplate(template)`
```javascript
// Updates selectedTemplate variable
// Updates resumeData.template
// Applies CSS class to preview
// Calls autoSave() and updatePreview()
selectedTemplate = template;
resumeData.template = template;
autoSave();
updatePreview();
```

### Export Functions

#### `downloadPDF()`
```javascript
// Gets resume preview element
// Creates pdf options object
// Auto-names with user's name
// Generates and downloads PDF
// Uses html2pdf library
const filename = `${resumeData.personal.fullName}.pdf`;
html2pdf().set(opt).from(element).save();
```

---

## Global Variables

```javascript
let currentStep = 1;              // Current form step (1-5)
let selectedTemplate = "modern";  // Selected template name
let resumeData = {                // Main data object
  personal: {},                   // Name, email, phone, etc.
  experience: [],                 // Array of job entries
  education: [],                  // Array of school entries
  skills: [],                     // Array of skill strings
  template: "modern",             // Template selection
  accentColor: "#3b82f6"         // Color preference
};
```

---

## Event Listeners

```javascript
// Form Input Events (Real-time Save & Preview)
<input oninput="autoSave();updatePreview()">
<textarea oninput="autoSave();updatePreview()">

// Button Click Events
<button onclick="nextStep()">
<button onclick="prevStep()">
<button onclick="addExperience()">
<button onclick="downloadPDF()">

// Page Load Event
document.addEventListener("DOMContentLoaded", function() {
  loadResume();
  initializeExperienceSection();
  initializeEducationSection();
  updatePreview();
});
```

---

## localStorage Structure

### Key Name
```
"resumeData"
```

### Storage Format
```json
{
  "personal": {
    "fullName": "string",
    "email": "string",
    "phone": "string",
    "location": "string",
    "summary": "string"
  },
  "experience": [
    {
      "jobTitle": "string",
      "company": "string",
      "startDate": "YYYY-MM",
      "endDate": "YYYY-MM",
      "description": "string"
    }
  ],
  "education": [
    {
      "school": "string",
      "degree": "string",
      "field": "string",
      "graduationDate": "YYYY-MM"
    }
  ],
  "skills": ["string", "string", "string"],
  "template": "string",
  "accentColor": "#hexcolor"
}
```

### Storage Size
- Typical resume: 20-50KB
- localStorage limit: Usually 5-10MB per domain
- No cleanup required

---

## CSS Architecture

### Layout System
```css
/* Main Container */
.container {
  display: grid;
  grid-template-columns: 1fr 1fr;  /* Form | Preview */
  gap: 20px;
}

/* Form Panel */
.form-panel {
  width: 100%;
  overflow-y: auto;
}

/* Preview Panel */
.preview-panel {
  width: 100%;
  overflow-y: auto;
}
```

### Responsive Breakpoints
```css
/* Desktop: 1024px+ */
.container {
  grid-template-columns: 1fr 1fr;
}

/* Tablet: 768px - 1024px */
@media (max-width: 1024px) {
  .container {
    grid-template-columns: 1fr;
  }
}

/* Mobile: < 768px */
@media (max-width: 768px) {
  .container {
    grid-template-columns: 1fr;
    padding: 10px;
  }
}
```

### Color System
```css
/* Primary Colors */
--primary: #667eea;      /* Purple Blue */
--secondary: #764ba2;    /* Dark Purple */
--accent: var(--user);   /* User selectable */

/* Neutral Colors */
--dark: #333;            /* Dark text */
--light: #f0f0f0;       /* Light background */
--border: #ddd;          /* Borders */
```

---

## Validation Rules

### Personal Information
- Full Name: Required, non-empty
- Email: Optional, format checked if provided
- Phone: Optional
- Location: Optional
- Summary: Optional

### Experience
- Job Title: Required if entry exists
- Company: Required if entry exists
- Dates: Optional

### Education
- School: Required if entry exists
- Degree: Required if entry exists
- Dates: Optional

### Skills
- Format: Comma-separated
- Auto-converts to array
- Auto-trimmed

---

## Browser API Usage

### localStorage
```javascript
// Save
localStorage.setItem("key", JSON.stringify(data));

// Load
const data = JSON.parse(localStorage.getItem("key"));

// Clear
localStorage.removeItem("key");
```

### DOM Manipulation
```javascript
// Select Elements
document.getElementById("id");
document.querySelector(".class");
document.querySelectorAll(".class");

// Modify Content
element.innerHTML = html;
element.textContent = text;
element.classList.add("class");
element.classList.remove("class");

// Create Elements
document.createElement("div");
parent.appendChild(child);
```

### Events
```javascript
// Input Events
oninput     - Real-time input
onchange    - Input completion
onclick     - Button clicks

// Page Events
DOMContentLoaded - Page fully loaded
```

---

## Performance Optimization

### Current Optimizations
- Minimal DOM operations
- Event delegation where possible
- CSS transforms instead of layout changes
- Efficient string templating
- Minimal reflows/repaints

### Further Optimization Ideas
- Debounce auto-save
- Lazy load preview
- Virtual scrolling for long lists
- Service Worker for offline support
- Compression for stored data

---

## Accessibility Features

### Already Implemented
- Semantic HTML
- Proper form labels
- Keyboard navigation
- ARIA-friendly structure
- High contrast colors
- Clear button labels

### Recommended Additions
- ARIA labels for dynamic sections
- Focus indicators
- Skip to main content link
- Form validation messages

---

## Security Considerations

### Current Implementation
- ✅ No server interaction
- ✅ No third-party data collection
- ✅ No cookies
- ✅ Client-side only
- ✅ No authentication needed

### Best Practices Followed
- No eval() usage
- Proper HTML escaping
- Safe DOM methods
- No inline scripts (except event handlers)
- Content Security Policy ready

---

## Testing Checklist

### Functionality
- [ ] All form inputs save correctly
- [ ] Preview updates in real-time
- [ ] All 5 steps complete successfully
- [ ] Previous data loads on refresh
- [ ] Reset button clears all data
- [ ] PDF downloads with correct name

### Responsive Design
- [ ] Desktop layout displays 2 columns
- [ ] Tablet layout responsive
- [ ] Mobile layout single column
- [ ] Touch buttons work on mobile
- [ ] No horizontal scrolling on mobile

### Data Persistence
- [ ] Data survives browser refresh
- [ ] Data survives browser close
- [ ] Multiple resumes work independently
- [ ] Reset clears data completely

### Browser Compatibility
- [ ] Works in Chrome
- [ ] Works in Firefox
- [ ] Works in Safari
- [ ] Works in Edge
- [ ] Mobile browsers supported

---

## Debugging Tips

### Check localStorage
```javascript
// In browser console:
console.log(JSON.parse(localStorage.getItem("resumeData")));
```

### Verify Function Calls
```javascript
// Add to any function:
console.log("Function called:", arguments);
```

### Check DOM Updates
```javascript
// Verify preview updates:
console.log(document.getElementById("resumePreview").innerHTML);
```

### Test Data Flow
```javascript
// Track data changes:
console.log("Current step:", currentStep);
console.log("Resume data:", resumeData);
```

---

## Code Quality Metrics

- **Lines of Code**: ~1100 total
  - HTML: 123 lines
  - CSS: 624 lines
  - JavaScript: 400+ lines
- **Functions**: 20+ utility functions
- **Comments**: Extensive documentation
- **Browser Support**: Modern browsers only (ES6+)

---

## Dependencies

### External Libraries
- `html2pdf.js` - PDF generation (CDN)
  - URL: https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js
  - Size: ~200KB
  - License: MIT

### No Other Dependencies!
- No jQuery
- No React, Vue, Angular
- No npm packages needed
- Pure vanilla JavaScript

---

## Configuration Options

### Customize Colors
Edit in CSS:
```css
--primary: #667eea;      /* Change primary color */
--secondary: #764ba2;    /* Change secondary color */
```

### Customize Templates
Add in JavaScript:
```javascript
else if (selectedTemplate === "yourtemplate") {
  // Add your template HTML
}
```

### Customize Step Count
Modify in HTML/JavaScript:
- Add new `<div class="form-step" id="step6">`
- Update step validation
- Update progress bar calculation

---

## Best Practices for Modification

### Adding Features
1. Plan the data structure
2. Add HTML form elements
3. Add JavaScript handlers
4. Add CSS styling
5. Test thoroughly

### Modifying Styles
1. Keep responsive breakpoints
2. Test on multiple devices
3. Maintain accessibility
4. Check print styles

### Optimizing Performance
1. Profile with DevTools
2. Check network requests
3. Analyze bundle size
4. Minimize reflows

---

## Troubleshooting Guide

### Data Not Saving
- Check if localStorage is enabled
- Check console for errors
- Verify autoSave() function runs
- Check JSON serialization

### Preview Not Updating
- Check if updatePreview() runs
- Verify DOM elements exist
- Check CSS display properties
- Clear browser cache

### PDF Download Fails
- Check internet connection (for html2pdf)
- Verify element exists and has content
- Check file naming
- Try different browser

### Performance Issues
- Check DOM size
- Verify event listeners
- Monitor memory usage
- Check storage size

---

**End of Technical Reference Guide**
