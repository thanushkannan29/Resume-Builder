let skills = [];
let experiences = [];
let educations = [];
let projects = [];
let certifications = [];
let languages = [];
let profileImage = "";

/* Toast */
function showToast(msg) {
  document.getElementById("toastMessage").innerText = msg;
  new bootstrap.Toast(document.getElementById("appToast")).show();
}

/* Theme */
function toggleTheme() {
  document.body.classList.toggle("dark-mode");
  showToast("Theme Changed");
}

/* Character Counter */
summary.addEventListener("input", () => {
  charCount.innerText = summary.value.length + " / 500";
});

/* Profile Image */
photo.addEventListener("change", function () {
  const reader = new FileReader();
  reader.onload = e => profileImage = e.target.result;
  reader.readAsDataURL(this.files[0]);
  showToast("Photo Added Successfully");
});

/* Skills */
function addSkill() {
  if (!skillInput.value.trim()) return;
  skills.push(skillInput.value.trim());
  skillInput.value = "";
  renderSkills();
}
function renderSkills() {
  skillsContainer.innerHTML = skills.map((s,i)=>
    `<span class="badge bg-primary badge-skill">
      ${s} <span onclick="skills.splice(${i},1);renderSkills()" style="cursor:pointer">×</span>
    </span>`
  ).join("");
  showToast("Skills Added Successfully");
}

/* Dynamic Sections Creator */
function createExperienceHTML(index){
return `
<div class="card p-3 mb-2">
<input class="form-control mb-2 exp-company" placeholder="Company Name *" required>
<input class="form-control mb-2 exp-title" placeholder="Job Title *" required>
<input type="date" class="form-control mb-2 exp-start" required>
<input type="date" class="form-control mb-2 exp-end">
<textarea class="form-control mb-2 exp-desc" placeholder="Responsibilities *" required></textarea>
<button class="btn btn-sm btn-danger" onclick="this.parentElement.remove()">Remove</button>
</div>`;
}
function addExperience(){
experienceContainer.insertAdjacentHTML("beforeend", createExperienceHTML());
showToast("Experience Added Successfully");
}

function createEducationHTML(){
return `
<div class="card p-3 mb-2">
<input class="form-control mb-2 edu-inst" placeholder="Institution *" required>
<input class="form-control mb-2 edu-degree" placeholder="Degree *" required>
<input type="number" class="form-control mb-2 edu-start" placeholder="Start Year *" required>
<input type="number" class="form-control mb-2 edu-end" placeholder="End Year *" required>
<input class="form-control mb-2 edu-score" placeholder="Score/CGPA (optional)">
<button class="btn btn-sm btn-danger" onclick="this.parentElement.remove()">Remove</button>
</div>`;
}
function addEducation(){
educationContainer.insertAdjacentHTML("beforeend", createEducationHTML());
showToast("Education Added Successfully");
}

function createProjectHTML(){
return `
<div class="card p-3 mb-2">
<input class="form-control mb-2 proj-title" placeholder="Project Title *" required>
<input class="form-control mb-2 proj-tech" placeholder="Tech Stack *" required>
<textarea class="form-control mb-2 proj-desc" placeholder="Description *" required></textarea>
<input class="form-control mb-2 proj-link" placeholder="Live/Repo Link">
<button class="btn btn-sm btn-danger" onclick="this.parentElement.remove()">Remove</button>
</div>`;
}
function addProject(){
projectContainer.insertAdjacentHTML("beforeend", createProjectHTML());
}

/* Certifications & Languages */
function addCert(){
if(!certInput.value) return;
certifications.push(certInput.value);
certInput.value="";
renderCert();
}
function renderCert(){
certList.innerHTML=certifications.map(c=>`<div>${c}</div>`).join("");
}

function addLang(){
if(!langInput.value) return;
languages.push(langInput.value);
langInput.value="";
renderLang();
}
function renderLang(){
langList.innerHTML=languages.map(l=>`<div>${l}</div>`).join("");
}

/* Generate Resume */
function generateResume(btn){
const form=document.getElementById("resumeForm");
if(!form.checkValidity()){
form.classList.add("was-validated");
showToast("Please fill all required fields");
return;
}

btn.querySelector(".btn-text").classList.add("d-none");
btn.querySelector(".spinner-border").classList.remove("d-none");

setTimeout(()=>{

resumePreview.innerHTML=`
${profileImage?`<img src="${profileImage}" width="120" class="rounded-circle mb-3">`:""}
<h3>${fullName.value}</h3>
<p><strong>${role.value}</strong></p>
<p>${phone.value} | ${email.value}</p>
<p>${location.value||""}</p>
<p>${linkedin.value||""}</p>
<p>${github.value||""}</p>

<h6 class="section-title">Summary</h6>
<p>${summary.value}</p>

<h6 class="section-title">Skills</h6>
${skills.join(", ")}

<h6 class="section-title">Experience</h6>
${[...document.querySelectorAll(".exp-company")].map((el,i)=>
`<p><strong>${el.value}</strong> - ${document.querySelectorAll(".exp-title")[i].value}<br>
${document.querySelectorAll(".exp-desc")[i].value}</p>`).join("")}

<h6 class="section-title">Education</h6>
${[...document.querySelectorAll(".edu-inst")].map((el,i)=>
`<p><strong>${el.value}</strong> - ${document.querySelectorAll(".edu-degree")[i].value}</p>`).join("")}

<h6 class="section-title">Projects</h6>
${[...document.querySelectorAll(".proj-title")].map((el,i)=>
`<p><strong>${el.value}</strong><br>
${document.querySelectorAll(".proj-tech")[i].value}<br>
${document.querySelectorAll(".proj-desc")[i].value}</p>`).join("")}

<h6 class="section-title">Certifications</h6>
${certifications.join(", ")}

<h6 class="section-title">Languages</h6>
${languages.join(", ")}

<h6 class="section-title">Hobbies</h6>
${hobbies.value||""}
`;

btn.querySelector(".btn-text").classList.remove("d-none");
btn.querySelector(".spinner-border").classList.add("d-none");

showToast("Resume Generated Successfully");

},800);
}

/* Download */
function downloadPDF(){
showToast("Preparing PDF...");
setTimeout(()=>window.print(),500);
}
