const seedPosts = [
  {
    id: "seed-2", title: "How I remember the periodic table groups", audience: "Classes 9–10",
    subject: "Chemistry", type: "Short notes", course: "Class 10 · Chemistry",
    author: "Kabir", initials: "K", description: "Group 1 metals are called alkali metals. Group 17 are halogens. Group 18 are noble gases—they already have a full outer shell.",
    likes: 28, createdAt: Date.now() - 1000 * 60 * 60 * 2
  },
  {
    id: "seed-3", title: "A quick way to solve quadratic equations", audience: "Classes 11–12",
    subject: "Maths", type: "Trick", course: "Class 10–12 · Algebra",
    author: "Meera", initials: "M", description: "For ax² + bx + c = 0, first check if two numbers multiply to ac and add to b. It can make factorising much quicker.",
    likes: 21, createdAt: Date.now() - 1000 * 60 * 60 * 5
  },
  {
    id: "seed-4", title: "JEE: chemical bonding in one page", audience: "Entrance exams",
    subject: "Chemistry", type: "Notes", exam: "JEE Main", course: "JEE · Chemical bonding",
    author: "Dev", initials: "D", description: "A compact revision note for ionic and covalent bonds, VSEPR shapes, hybridisation and bond order. Start with the Lewis structure.",
    likes: 46, createdAt: Date.now() - 1000 * 60 * 60 * 8
  },
  {
    id: "seed-5", title: "Cell biology: the high-yield basics", audience: "Entrance exams",
    subject: "Biology", type: "Short notes", exam: "NEET UG", course: "NEET · Cell biology",
    author: "Sana", initials: "S", description: "A fast recap of cell organelles and their functions. Mitochondria make ATP; ribosomes make proteins; lysosomes break things down.",
    likes: 39, createdAt: Date.now() - 1000 * 60 * 60 * 14
  },
  {
    id: "seed-6", title: "Python loops: beginner-friendly notes", audience: "College",
    subject: "Computer Science", type: "Notes", course: "B.Tech · Computer Science & Engineering",
    collegeArea: "Engineering", collegeCourse: "B.Tech", collegeBranch: "Computer Science & Engineering",
    author: "Arjun", initials: "A", description: "Use a for loop when you know what you are iterating over. Use a while loop when you want to continue until a condition changes.",
    likes: 17, createdAt: Date.now() - 1000 * 60 * 60 * 22
  }
];
const studyDomains = ["School", "Classes 9–10", "Classes 11–12", "College", "Entrance exams"];
const schoolClasses = ["Class 9", "Class 10", "Class 11", "Class 12"];
const entranceExams = [
  "JEE Main", "JEE Advanced", "NEET UG", "CUET UG", "CUET PG", "GATE",
  "CAT", "CLAT", "UPSC CSE", "NDA", "UGC NET"
];
const entranceExamSubjects = {
  "JEE Main": ["Physics", "Chemistry", "Mathematics"],
  "JEE Advanced": ["Physics", "Chemistry", "Mathematics"],
  "NEET UG": ["Physics", "Chemistry", "Biology", "Botany", "Zoology"],
  "CUET UG": ["English", "General Test", "Mathematics", "Physics", "Chemistry", "Biology", "Economics", "History", "Political Science"],
  "CUET PG": ["Core Subject", "English", "General Test", "Research Methodology"],
  GATE: ["General Aptitude", "Engineering Mathematics", "Core Subject"],
  CAT: ["Quantitative Aptitude", "Verbal Ability & Reading Comprehension", "Data Interpretation & Logical Reasoning"],
  CLAT: ["English Language", "Current Affairs & General Knowledge", "Legal Reasoning", "Logical Reasoning", "Quantitative Techniques"],
  "UPSC CSE": ["General Studies", "CSAT", "History", "Geography", "Indian Polity", "Economy", "Environment", "Ethics"],
  NDA: ["Mathematics", "English", "Physics", "Chemistry", "General Science", "History", "Geography"],
  "UGC NET": ["Teaching & Research Aptitude", "Subject Paper", "Communication", "Logical Reasoning", "Data Interpretation"]
};
const allEntranceSubjects = [...new Set(Object.values(entranceExamSubjects).reduce((all, subjects) => all.concat(subjects), []))];

function inferEntranceExam(course) {
  const value = String(course || "");
  if (/\bJEE\b/i.test(value)) return /advanced/i.test(value) ? "JEE Advanced" : "JEE Main";
  if (/\bNEET\b/i.test(value)) return "NEET UG";
  return "";
}

function isSchoolAudience(audience) {
  return audience === "School" || audience === "Classes 9–10" || audience === "Classes 11–12";
}

function postMatchesSchoolClass(post, schoolClass) {
  if (post.audience === "School") return true;
  const classMatch = schoolClass.match(/\d+/);
  const classNumber = classMatch ? Number(classMatch[0]) : NaN;
  const audienceRange = post.audience === "Classes 9–10"
    ? [9, 10]
    : post.audience === "Classes 11–12" ? [11, 12] : [];
  if (!audienceRange.includes(classNumber)) return false;
  const courseRange = String(post.course || "").match(/\bclass\s*(9|10|11|12)(?:\s*[–-]\s*(9|10|11|12))?\b/i);
  if (!courseRange) return true;
  const firstClass = Number(courseRange[1]);
  const lastClass = Number(courseRange[2] || courseRange[1]);
  return classNumber >= firstClass && classNumber <= lastClass;
}

function postMatchesAudience(post, audience) {
  return post.audience === audience || (post.audience === "School" && isSchoolAudience(audience));
}

const collegeCatalog = {
  Engineering: {
    courses: ["B.Tech", "M.Tech", "B.E.", "M.E.", "Diploma in Engineering"],
    branches: [
      "Computer Science & Engineering", "Information Technology", "AI & Machine Learning",
      "Data Science", "Electronics & Communication", "Electrical Engineering",
      "Mechanical Engineering", "Civil Engineering", "Chemical Engineering", "Other"
    ]
  },
  Medical: {
    courses: ["MBBS", "BDS", "BAMS", "BHMS", "BUMS", "B.Sc Nursing", "B.Pharm", "D.Pharm", "MD", "MS"],
    branches: [
      "Anatomy", "Physiology", "Biochemistry", "Pathology", "Pharmacology",
      "General Medicine", "Dentistry", "Ayurveda", "Nursing", "Pharmacy", "Other"
    ]
  },
  Other: {
    courses: ["BA", "B.Sc", "B.Com", "BCA", "MCA", "MBA", "LLB", "Other"],
    branches: ["Arts", "Science", "Commerce", "Computer Applications", "Management", "Law", "Other"]
  }
};
const branchesByCourse = {
  Medical: {
    MBBS: ["Anatomy", "Physiology", "Biochemistry", "Pathology", "Pharmacology", "Microbiology", "General Medicine", "General Surgery", "Pediatrics", "Obstetrics & Gynaecology"],
    BDS: ["Oral Anatomy & Histology", "Dental Materials", "Oral Pathology", "Oral Medicine", "Oral Surgery", "Orthodontics", "Periodontics", "Prosthodontics"],
    BAMS: ["Padartha Vigyan", "Sanskrit", "Rachana Sharir", "Kriya Sharir", "Dravyaguna", "Kayachikitsa", "Shalya Tantra"],
    BHMS: ["Anatomy", "Physiology", "Homoeopathic Pharmacy", "Organon of Medicine", "Pathology", "Materia Medica"],
    BUMS: ["Arabic & Mantiq", "Anatomy", "Physiology", "Ilmul Advia", "Moalajat", "Jarahat"],
    "B.Sc Nursing": ["Nursing Foundation", "Medical-Surgical Nursing", "Child Health Nursing", "Community Health Nursing", "Mental Health Nursing"],
    "B.Pharm": ["Pharmaceutics", "Pharmaceutical Chemistry", "Pharmacology", "Pharmacognosy", "Pharmaceutical Analysis"],
    "D.Pharm": ["Pharmaceutics", "Pharmaceutical Chemistry", "Pharmacology", "Pharmacognosy"],
    MD: ["General Medicine", "Pediatrics", "Pathology", "Pharmacology", "Microbiology", "Dermatology", "Radiology"],
    MS: ["General Surgery", "Orthopaedics", "Ophthalmology", "ENT", "Obstetrics & Gynaecology"]
  },
  Other: {
    BA: ["English", "History", "Political Science", "Psychology", "Sociology", "Economics"],
    "B.Sc": ["Physics", "Chemistry", "Mathematics", "Biology", "Computer Science", "Statistics"],
    "B.Com": ["Accounting", "Business Law", "Economics", "Taxation", "Finance"],
    BCA: ["Programming", "Data Structures", "Database Management", "Web Development", "Computer Networks"],
    MCA: ["Advanced Programming", "Software Engineering", "Database Systems", "Cloud Computing", "Machine Learning"],
    MBA: ["Marketing", "Finance", "Human Resources", "Operations", "Business Analytics"],
    LLB: ["Constitutional Law", "Criminal Law", "Contract Law", "Property Law", "Legal Methods"]
  }
};
const branchSubjectCatalog = {
  "Computer Science & Engineering": ["Programming", "Data Structures & Algorithms", "Database Management Systems", "Operating Systems", "Computer Networks", "Software Engineering", "Artificial Intelligence", "Machine Learning", "Web Development"],
  "Information Technology": ["Programming", "Data Structures", "Database Systems", "Computer Networks", "Cyber Security", "Web Technologies", "Cloud Computing"],
  "AI & Machine Learning": ["Python for AI", "Linear Algebra", "Probability & Statistics", "Machine Learning", "Deep Learning", "Natural Language Processing", "Computer Vision"],
  "Data Science": ["Python", "Statistics", "Data Structures", "Data Mining", "Machine Learning", "Big Data Analytics", "Data Visualization"],
  "Electronics & Communication": ["Electronic Devices", "Digital Electronics", "Signals & Systems", "Communication Systems", "Microprocessors", "VLSI Design"],
  "Electrical Engineering": ["Circuit Theory", "Electrical Machines", "Power Systems", "Control Systems", "Power Electronics", "Electrical Measurements"],
  "Mechanical Engineering": ["Engineering Mechanics", "Thermodynamics", "Fluid Mechanics", "Manufacturing Processes", "Machine Design", "Heat Transfer"],
  "Civil Engineering": ["Surveying", "Structural Analysis", "Geotechnical Engineering", "Transportation Engineering", "Fluid Mechanics", "Construction Management"],
  "Chemical Engineering": ["Chemical Process Calculations", "Thermodynamics", "Heat Transfer", "Mass Transfer", "Reaction Engineering", "Process Control"],
  Anatomy: ["Gross Anatomy", "Histology", "Embryology", "Neuroanatomy"],
  Physiology: ["General Physiology", "Blood", "Cardiovascular System", "Respiratory System", "Renal Physiology", "Neurophysiology"],
  Biochemistry: ["Biomolecules", "Enzymes", "Metabolism", "Molecular Biology", "Clinical Biochemistry"],
  Pathology: ["General Pathology", "Hematology", "Systemic Pathology", "Histopathology"],
  Pharmacology: ["General Pharmacology", "Autonomic Pharmacology", "Chemotherapy", "Clinical Pharmacology"],
  Microbiology: ["Bacteriology", "Virology", "Parasitology", "Immunology"],
  "General Medicine": ["Cardiology", "Respiratory Medicine", "Neurology", "Gastroenterology", "Infectious Diseases"],
  "General Surgery": ["Surgical Principles", "Trauma", "Gastrointestinal Surgery", "Urology", "Surgical Oncology"],
  "Obstetrics & Gynaecology": ["Obstetrics", "Gynaecology", "Reproductive Health", "Maternal Care"],
  "Oral Surgery": ["Oral & Maxillofacial Surgery", "Local Anaesthesia", "Exodontia", "Dental Emergencies"],
  "Oral Pathology": ["Oral Histology", "Oral Diseases", "Oral Microbiology", "Forensic Odontology"],
  "Nursing Foundation": ["Fundamentals of Nursing", "First Aid", "Patient Safety", "Nursing Procedures"],
  Pharmaceutics: ["Dosage Forms", "Pharmaceutical Technology", "Biopharmaceutics", "Drug Delivery Systems"],
  "Padartha Vigyan": ["Ayurvedic Philosophy", "Dravya", "Guna", "Karma"],
  "Organon of Medicine": ["Homoeopathic Philosophy", "Principles of Homoeopathy", "Case Taking"],
  "Constitutional Law": ["Fundamental Rights", "Union Government", "State Government", "Judicial Review"],
  Accounting: ["Financial Accounting", "Cost Accounting", "Auditing", "Corporate Accounting"],
  Programming: ["Programming Fundamentals", "Object-Oriented Programming", "Algorithms", "Software Development"]
};
const generalSubjects = [
  "Maths", "Science", "Physics", "Chemistry", "Biology", "English",
  "Computer Science", "Social Science", "Aptitude", "Reasoning"
];

const storedProfiles = JSON.parse(localStorage.getItem("studycircle-profiles") || "[]")
  .filter((profile) => profile.audience !== "Classes 6–8");
const storedPosts = JSON.parse(localStorage.getItem("studycircle-posts") || "[]")
  .filter((post) => post.audience !== "Classes 6–8");
const storedSeedPosts = JSON.parse(localStorage.getItem("studycircle-seed-posts") || "[]");
const deletedSeedPostIds = new Set(JSON.parse(localStorage.getItem("studycircle-deleted-seed-posts") || "[]"));
const storedSeedLikes = JSON.parse(localStorage.getItem("studycircle-seed-likes") || "{}");
const storedReports = JSON.parse(localStorage.getItem("studycircle-reports") || "[]");
const savedProfileId = localStorage.getItem("studycircle-current-profile");
const seedPostOverrides = new Map(storedSeedPosts.map((post) => [post.id, post]));
const activeSeedPosts = seedPosts
  .filter((post) => !deletedSeedPostIds.has(post.id))
  .map((post) => ({ ...post, ...(seedPostOverrides.get(post.id) || {}) }));
const state = {
  profiles: storedProfiles,
  profile: storedProfiles.find((profile) => profile.id === savedProfileId) || null,
  posts: [...storedPosts, ...activeSeedPosts],
  reports: storedReports,
  notifications: [],
  flashcards: [],
  quizzes: [],
  studyGroups: JSON.parse(localStorage.getItem("studycircle-groups") || "[]"),
  revealedFlashcards: new Set(),
  audience: "All students",
  subject: "All subjects",
  type: "All",
  collegeArea: "",
  collegeCourse: "",
  collegeBranch: "",
  view: "feed",
  previewProfile: null,
  previewReturnState: null,
  query: "",
  saved: new Set(),
  liked: new Set(),
  expanded: new Set(),
  attachmentUrls: new Map(),
  unavailableAttachments: new Set()
};
if (state.profile) {
  state.audience = state.profile.audience;
  state.collegeArea = state.profile.collegeArea || "";
  state.collegeCourse = state.profile.collegeCourse || "";
  state.collegeBranch = state.profile.collegeBranch || "";
}
state.posts.forEach((post) => {
  if (post.audience === "Entrance exams" && !post.exam) {
    post.exam = inferEntranceExam(post.course);
  }
  if (post.id.startsWith("seed-") && Number.isInteger(storedSeedLikes[post.id])) {
    post.likes = storedSeedLikes[post.id];
  }
});

const feed = document.querySelector("#feed-list");
const emptyState = document.querySelector("#empty-state");
const searchInput = document.querySelector("#search-input");
const postModal = document.querySelector("#share-modal");
const authModal = document.querySelector("#auth-modal");
const postForm = document.querySelector("#share-form");
const postFileInput = document.querySelector("#post-file");
const profileForm = document.querySelector("#create-profile-form");
const chooseProfileForm = document.querySelector("#choose-profile-form");
const domainForm = document.querySelector("#select-domain-form");
const authTabs = document.querySelector(".auth-tabs");
let toastTimer;
let editingPostId = null;
let domainSetupProfileId = null;

function openAttachmentDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("studycircle-attachments", 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore("files", { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Could not open attachment storage."));
  });
}

function saveAttachment(file) {
  return openAttachmentDatabase().then((database) => new Promise((resolve, reject) => {
    const id = `file-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const transaction = database.transaction("files", "readwrite");
    transaction.objectStore("files").put({ id, file });
    transaction.oncomplete = () => {
      database.close();
      resolve({
        id,
        name: file.name,
        size: file.size
      });
    };
    transaction.onabort = () => {
      database.close();
      reject(transaction.error || new Error("Could not save this attachment."));
    };
  }));
}

function readAttachment(id) {
  return openAttachmentDatabase().then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction("files", "readonly");
    const request = transaction.objectStore("files").get(id);
    request.onsuccess = () => {
      database.close();
      resolve(request.result ? request.result.file : null);
    };
    request.onerror = () => {
      database.close();
      reject(request.error || new Error("Could not read this attachment."));
    };
  }));
}

function deleteAttachment(id) {
  return openAttachmentDatabase().then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction("files", "readwrite");
    transaction.objectStore("files").delete(id);
    transaction.oncomplete = () => {
      database.close();
      resolve();
    };
    transaction.onabort = () => {
      database.close();
      reject(transaction.error || new Error("Could not remove the attachment."));
    };
  }));
}

async function loadPostAttachments() {
  const attachments = state.posts
    .map((post) => post.attachment)
    .filter((attachment) => attachment);
  await Promise.all(attachments.map(async (attachment) => {
    try {
      const file = await readAttachment(attachment.id);
      if (!file) {
        state.unavailableAttachments.add(attachment.id);
        return;
      }
      state.attachmentUrls.set(attachment.id, URL.createObjectURL(file));
    } catch (error) {
      console.error("Could not load a shared attachment.", error);
      state.unavailableAttachments.add(attachment.id);
    }
  }));
  render();
}

function fileExtension(name) {
  return name.includes(".") ? name.split(".").pop().toUpperCase() : "FILE";
}

function fileSizeLabel(size) {
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${Math.round(size / 1024)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

function populateSelect(select, placeholder, options, selectedValue = "") {
  select.innerHTML = `<option value="">${escapeHtml(placeholder)}</option>` + options.map((option) =>
    `<option value="${escapeHtml(option)}">${escapeHtml(option)}</option>`
  ).join("");
  select.value = options.includes(selectedValue) ? selectedValue : "";
}

function branchesFor(area, course) {
  const courseBranches = branchesByCourse[area] && branchesByCourse[area][course];
  return courseBranches || (collegeCatalog[area] ? collegeCatalog[area].branches : []);
}

function subjectsForCollege(area, course, branch) {
  if (branchSubjectCatalog[branch]) return branchSubjectCatalog[branch];
  if (branchesByCourse[area] && branchesByCourse[area][course]) return branchesByCourse[area][course];
  return area === "Engineering"
    ? ["Engineering Mathematics", "Engineering Physics", "Engineering Chemistry", "Programming", "Engineering Drawing"]
    : area === "Medical"
      ? ["Anatomy", "Physiology", "Biochemistry", "Pathology", "Pharmacology"]
      : ["Core Subject", "Research Methods", "Communication Skills"];
}

function subjectsForProfile(profile) {
  if (!profile) return generalSubjects;
  if (profile.audience === "College") {
    return subjectsForCollege(profile.collegeArea, profile.collegeCourse, profile.collegeBranch);
  }
  if (profile.audience === "Entrance exams") {
    return entranceExamSubjects[profile.exam] || allEntranceSubjects;
  }
  return generalSubjects;
}

function updateCollegeCascade(prefix, selections = {}) {
  const area = document.querySelector(`#${prefix}-college-area`);
  const course = document.querySelector(`#${prefix}-college-course`);
  const branch = document.querySelector(`#${prefix}-college-branch`);
  const catalog = collegeCatalog[area.value];
  const currentCourse = selections.course === undefined ? course.value : selections.course;
  const currentBranch = selections.branch === undefined ? branch.value : selections.branch;
  const isFilter = prefix === "filter" || prefix === "admin-filter";
  populateSelect(course, isFilter ? "All courses" : "Choose course", catalog ? catalog.courses : [], currentCourse);
  populateSelect(branch, isFilter ? "All branches" : "Choose branch", branchesFor(area.value, course.value), currentBranch);
  if (prefix === "post") updatePostSubjectOptions();
}

function updateAdminCollegeFilters(selections = {}) {
  const area = document.querySelector("#admin-filter-college-area");
  const course = document.querySelector("#admin-filter-college-course");
  const branch = document.querySelector("#admin-filter-college-branch");
  const selectedArea = selections.area === undefined ? area.value : selections.area;
  const selectedCourse = selections.course === undefined ? course.value : selections.course;
  const selectedBranch = selections.branch === undefined ? branch.value : selections.branch;
  populateSelect(area, "All streams", Object.keys(collegeCatalog), selectedArea);
  updateCollegeCascade("admin-filter", { course: selectedCourse, branch: selectedBranch });
  course.disabled = !area.value;
  branch.disabled = !course.value;
}

function updateProfileCollegeFields() {
  const enabled = document.querySelector("#profile-audience").value === "College";
  const entranceEnabled = document.querySelector("#profile-audience").value === "Entrance exams";
  document.querySelector("#profile-college-fields").hidden = !enabled;
  document.querySelector("#profile-exam-fields").hidden = !entranceEnabled;
  const examSelect = document.querySelector("#profile-exam");
  examSelect.required = entranceEnabled;
  populateSelect(examSelect, "Choose exam", entranceExams, examSelect.value);
  ["area", "course", "branch"].forEach((field) => {
    document.querySelector(`#profile-college-${field}`).required = enabled;
  });
  if (enabled) updateCollegeCascade("profile");
}

function updatePostCollegeFields() {
  const audience = document.querySelector("#post-audience").value;
  const enabled = audience === "College";
  const entranceEnabled = audience === "Entrance exams";
  const schoolEnabled = audience === "School";
  document.querySelector("#post-college-fields").hidden = !enabled;
  document.querySelector("#post-exam-fields").hidden = !entranceEnabled;
  document.querySelector("#post-subject-hint").hidden = !(enabled || entranceEnabled || schoolEnabled);
  document.querySelector("#post-subject-hint").textContent = enabled
    ? "Choose a stream, course and branch for matching subjects. If a subject is missing, choose “Add a missing subject”."
    : entranceEnabled
      ? "Choose an exam to see related subjects. You can add an exam or subject if it is missing."
      : "School resources are shared with students in Classes 9–12.";
  document.querySelector("#post-context-field").hidden = enabled || entranceEnabled || schoolEnabled;
  document.querySelector("#post-course-input").required = !enabled && !entranceEnabled && !schoolEnabled;
  document.querySelector("#post-exam").required = entranceEnabled;
  if (!entranceEnabled) {
    document.querySelector("#post-custom-exam-field").hidden = true;
    document.querySelector("#post-custom-exam").required = false;
    document.querySelector("#post-custom-exam").value = "";
  }
  const profileHasCollegeDetails = state.view !== "admin" && state.profile
    && state.profile.collegeArea && state.profile.collegeCourse && state.profile.collegeBranch;
  ["area", "course", "branch"].forEach((field) => {
    const select = document.querySelector(`#post-college-${field}`);
    select.required = enabled;
    select.disabled = Boolean(enabled && profileHasCollegeDetails);
  });
  if (enabled) updateCollegeCascade("post");
  else if (entranceEnabled) updatePostExamOptions();
  else {
    updatePostSubjectOptions();
  }
}

function updatePostExamOptions(selectedValue = "") {
  const examSelect = document.querySelector("#post-exam");
  if (!examSelect) return;
  const profileExam = state.view !== "admin" && state.profile && state.profile.audience === "Entrance exams"
    ? state.profile.exam || ""
    : "";
  const selection = selectedValue || profileExam;
  const availableExams = state.view === "admin" || !profileExam
    ? entranceExams
    : [profileExam];
  const options = selection && selection !== "__custom__" && !availableExams.includes(selection)
    ? [...availableExams, selection]
    : availableExams;
  populateSelect(examSelect, "Choose exam", options, selection);
  examSelect.add(new Option("Add a missing exam…", "__custom__"));
  examSelect.value = options.includes(selection) || selection === "__custom__" ? selection : "";
  updateCustomExamField();
  updatePostSubjectOptions();
}

function updateCustomExamField() {
  const isCustom = document.querySelector("#post-exam").value === "__custom__";
  const field = document.querySelector("#post-custom-exam-field");
  const input = document.querySelector("#post-custom-exam");
  field.hidden = !isCustom;
  input.required = isCustom;
  if (!isCustom) input.value = "";
}

function updatePostSubjectOptions(selectedValue = "") {
  const subjectSelect = document.querySelector("#post-subject");
  if (!subjectSelect) return;
  const audience = document.querySelector("#post-audience").value;
  const options = audience === "College"
    ? subjectsForCollege(
      document.querySelector("#post-college-area").value,
      document.querySelector("#post-college-course").value,
      document.querySelector("#post-college-branch").value
    )
    : audience === "Entrance exams"
      ? entranceExamSubjects[document.querySelector("#post-exam").value] || generalSubjects
      : generalSubjects;
  const subjectOptions = selectedValue && !options.includes(selectedValue)
    ? [...options, selectedValue]
    : options;
  populateSelect(subjectSelect, "Choose a subject", subjectOptions, selectedValue);
  subjectSelect.add(new Option("Add a missing subject…", "__custom__"));
  subjectSelect.value = subjectOptions.includes(selectedValue) || selectedValue === "__custom__" ? selectedValue : "";
  updateCustomSubjectField();
}

function updateCustomSubjectField() {
  const customField = document.querySelector("#post-custom-subject-field");
  const customInput = document.querySelector("#post-custom-subject");
  const isCustom = document.querySelector("#post-subject").value === "__custom__";
  customField.hidden = !isCustom;
  customInput.required = isCustom;
  if (!isCustom) customInput.value = "";
}

function updateSubjectFilter() {
  const select = document.querySelector("#subject-select");
  const profile = state.previewProfile || state.profile;
  const postsInDomain = state.posts.filter((post) => {
    if (!profile || !postMatchesAudience(post, profile.audience)) return false;
    return profile.audience === "Entrance exams"
      ? !profile.exam || post.exam === profile.exam
      : profile.audience !== "College"
      || ((!profile.collegeArea || post.collegeArea === profile.collegeArea)
        && (!profile.collegeCourse || post.collegeCourse === profile.collegeCourse)
        && (!profile.collegeBranch || post.collegeBranch === profile.collegeBranch));
  });
  const subjects = [...new Set([
    ...subjectsForProfile(profile),
    ...postsInDomain
      .filter((post) => profile && (profile.audience !== "Entrance exams" || !profile.exam || post.exam === profile.exam))
      .map((post) => post.subject).filter(Boolean)
  ])].sort((a, b) => a.localeCompare(b));
  const selectedSubject = state.subject;
  select.innerHTML = '<option value="All subjects">All subjects</option>' + subjects.map((subject) =>
    `<option value="${escapeHtml(subject)}">${escapeHtml(subject)}</option>`
  ).join("");
  if (selectedSubject !== "All subjects" && !subjects.includes(selectedSubject)) state.subject = "All subjects";
  select.value = state.subject;
}

function renderAdmin() {
  const profiles = new Map();
  state.profiles.forEach((profile) => {
    const courseDetails = profile.audience === "Entrance exams"
      ? profile.exam || "Entrance exam not selected"
      : [profile.collegeArea, profile.collegeCourse, profile.collegeBranch].filter(Boolean).join(" · ");
    profiles.set(profile.id, {
      ...profile,
      courseDetails,
      canPreview: profile.id !== (state.profile && state.profile.id),
      posts: 0,
      files: 0
    });
  });
  state.posts.forEach((post) => {
    const id = post.profileId || `sample-${post.author}`;
    if (!profiles.has(id)) {
      const courseDetails = post.audience === "Entrance exams"
        ? post.exam || "Entrance exam not selected"
        : [post.collegeArea, post.collegeCourse, post.collegeBranch].filter(Boolean).join(" · ");
      profiles.set(id, { id, name: post.author, audience: post.audience, courseDetails, canPreview: false, posts: 0, files: 0 });
    }
    const profile = profiles.get(id);
    profile.posts += 1;
    if (post.attachment) profile.files += 1;
  });
  const profileRows = [...profiles.values()].sort((a, b) => a.name.localeCompare(b.name));
  const domainFilter = document.querySelector("#admin-domain-filter").value || "All domains";
  const collegeFilters = document.querySelector("#admin-college-filters");
  collegeFilters.hidden = domainFilter !== "College";
  const collegeArea = document.querySelector("#admin-filter-college-area").value;
  const collegeCourse = document.querySelector("#admin-filter-college-course").value;
  const collegeBranch = document.querySelector("#admin-filter-college-branch").value;
  const recentPosts = [...state.posts]
    .filter((post) => {
      if (domainFilter === "All domains") return true;
      if (domainFilter === "School") return isSchoolAudience(post.audience);
      if (schoolClasses.includes(domainFilter)) return postMatchesSchoolClass(post, domainFilter);
      if (domainFilter === "College") {
        return post.audience === "College"
          && (!collegeArea || post.collegeArea === collegeArea)
          && (!collegeCourse || post.collegeCourse === collegeCourse)
          && (!collegeBranch || post.collegeBranch === collegeBranch);
      }
      if (domainFilter === "Entrance exams") return post.audience === "Entrance exams";
      return post.audience === domainFilter || post.exam === domainFilter;
    })
    .sort((a, b) => b.createdAt - a.createdAt);
  const fileCount = state.posts.filter((post) => post.attachment).length;
  const likeCount = state.posts.reduce((total, post) => total + post.likes, 0);

  document.querySelector("#admin-users-count").textContent = String(profileRows.length);
  document.querySelector("#admin-posts-count").textContent = String(state.posts.length);
  document.querySelector("#admin-files-count").textContent = String(fileCount);
  document.querySelector("#admin-likes-count").textContent = String(likeCount);
  document.querySelector("#admin-users-table").innerHTML = profileRows.map((profile) => `
    <tr>
      <td>${escapeHtml(profile.name)}</td>
      <td>${escapeHtml(profile.email || "—")}</td>
      <td>${escapeHtml(profile.phone || "—")}</td>
      <td>${escapeHtml(profile.audience || "Domain not selected")}</td>
      <td>${escapeHtml(profile.courseDetails || "—")}</td>
      <td>${profile.posts}</td>
      <td>${profile.files}</td>
      <td>${profile.canPreview && profile.audience
        ? `<button class="support-preview-button" type="button" data-preview-profile="${escapeHtml(profile.id)}">View as student</button>`
        : "—"}</td>
    </tr>`).join("");
  document.querySelector("#admin-posts-table").innerHTML = recentPosts.map((post) => `
    <tr>
      <td>${escapeHtml(post.title)}</td>
      <td>${escapeHtml(post.author)}</td>
      <td>${escapeHtml(post.audience)}</td>
      <td>${escapeHtml(post.type)} · ${escapeHtml(post.subject)}</td>
      <td>${escapeHtml(postContextLabel(post))}</td>
      <td class="admin-detail-cell">${escapeHtml(post.description)}</td>
      <td>${post.attachment
        ? state.attachmentUrls.has(post.attachment.id)
          ? `<a class="admin-file-link" href="${escapeHtml(state.attachmentUrls.get(post.attachment.id))}" download="${escapeHtml(post.attachment.name)}">${escapeHtml(post.attachment.name)} ↓</a>`
          : escapeHtml(post.attachment.name)
        : "—"}</td>
      <td>${post.likes}</td>
      <td><div class="admin-actions">
        <button type="button" data-edit-post="${escapeHtml(post.id)}">Edit</button>
        <button type="button" data-delete-post="${escapeHtml(post.id)}">Delete</button>
      </div></td>
    </tr>`).join("");
  document.querySelector("#admin-reports-table").innerHTML = [...state.reports]
    .sort((a, b) => b.createdAt - a.createdAt)
    .map((report) => {
      const post = state.posts.find((item) => item.id === report.postId);
      return `<tr>
        <td>${escapeHtml(post ? post.title : "Removed resource")}</td>
        <td>${escapeHtml(report.reporterName)}</td>
        <td>${escapeHtml(report.reason)}</td>
        <td class="admin-detail-cell">${escapeHtml(report.details || "—")}</td>
        <td>${escapeHtml(report.status)}</td>
        <td>${report.status === "Open"
          ? `<button class="support-preview-button" type="button" data-review-report="${escapeHtml(report.id)}">Mark reviewed</button>`
          : "—"}</td>
      </tr>`;
    }).join("");
}

function removeSavedPostReferences(postId) {
  state.saved.delete(postId);
  state.liked.delete(postId);
  state.expanded.delete(postId);
  state.profiles.forEach((profile) => {
    ["saved", "liked"].forEach((listName) => {
      const key = `studycircle-${listName}-${profile.id}`;
      const ids = JSON.parse(localStorage.getItem(key) || "[]");
      localStorage.setItem(key, JSON.stringify(ids.filter((id) => id !== postId)));
    });
  });
  persistProfileLists();
}

async function removeUnusedAttachment(attachment) {
  if (!attachment || state.posts.some((post) => post.attachment && post.attachment.id === attachment.id)) return;
  const url = state.attachmentUrls.get(attachment.id);
  if (url) URL.revokeObjectURL(url);
  state.attachmentUrls.delete(attachment.id);
  state.unavailableAttachments.delete(attachment.id);
  await deleteAttachment(attachment.id);
}

async function deletePost(postId) {
  const post = state.posts.find((item) => item.id === postId);
  if (!post || !window.confirm(`Delete "${post.title}" from all study feeds?`)) return;
  state.posts = state.posts.filter((item) => item.id !== postId);
  removeSavedPostReferences(postId);
  persistPosts();
  if (post.id.startsWith("seed-")) persistSeedLikes();
  render();
  try {
    await removeUnusedAttachment(post.attachment);
    showToast("Resource deleted from all study domains.");
  } catch (error) {
    console.error("The resource was deleted, but its attachment could not be removed.", error);
    showToast("Resource deleted, but its file could not be removed from this browser.");
  }
}

function persistProfiles() {
  localStorage.setItem("studycircle-profiles", JSON.stringify(state.profiles));
}

function bytesToHex(bytes) {
  return [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function hexToBytes(hex) {
  const bytes = new Uint8Array(hex.length / 2);
  for (let index = 0; index < bytes.length; index += 1) {
    bytes[index] = Number.parseInt(hex.slice(index * 2, index * 2 + 2), 16);
  }
  return bytes;
}

async function derivePasswordHash(password, salt) {
  if (!globalThis.crypto || !crypto.subtle || !globalThis.TextEncoder) {
    throw new Error("Secure password support is unavailable in this browser.");
  }
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const derived = await crypto.subtle.deriveBits({
    name: "PBKDF2",
    salt: hexToBytes(salt),
    iterations: 210000,
    hash: "SHA-256"
  }, key, 256);
  return bytesToHex(new Uint8Array(derived));
}

async function createPasswordCredentials(password) {
  if (!globalThis.crypto || !crypto.getRandomValues) {
    throw new Error("Secure password support is unavailable in this browser.");
  }
  const salt = bytesToHex(crypto.getRandomValues(new Uint8Array(16)));
  return { passwordSalt: salt, passwordHash: await derivePasswordHash(password, salt) };
}

function passwordHashesMatch(first, second) {
  if (first.length !== second.length) return false;
  let difference = 0;
  for (let index = 0; index < first.length; index += 1) {
    difference |= first.charCodeAt(index) ^ second.charCodeAt(index);
  }
  return difference === 0;
}

function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

function persistPosts() {
  const userPosts = state.posts.filter((post) => !post.id.startsWith("seed-"));
  const remainingSeedPosts = state.posts.filter((post) => post.id.startsWith("seed-"));
  const removedSeedIds = seedPosts.map((post) => post.id).filter((id) =>
    !remainingSeedPosts.some((post) => post.id === id)
  );
  localStorage.setItem("studycircle-posts", JSON.stringify(userPosts));
  localStorage.setItem("studycircle-seed-posts", JSON.stringify(remainingSeedPosts));
  localStorage.setItem("studycircle-deleted-seed-posts", JSON.stringify(removedSeedIds));
}

function persistSeedLikes() {
  const counts = {};
  state.posts.filter((post) => post.id.startsWith("seed-")).forEach((post) => {
    counts[post.id] = post.likes;
  });
  localStorage.setItem("studycircle-seed-likes", JSON.stringify(counts));
}

function persistProfileLists() {
  if (!state.profile) return;
  localStorage.setItem(`studycircle-saved-${state.profile.id}`, JSON.stringify([...state.saved]));
  localStorage.setItem(`studycircle-liked-${state.profile.id}`, JSON.stringify([...state.liked]));
}

function loadProfileLists() {
  if (!state.profile) return;
  state.saved = new Set(JSON.parse(localStorage.getItem(`studycircle-saved-${state.profile.id}`) || "[]"));
  state.liked = new Set(JSON.parse(localStorage.getItem(`studycircle-liked-${state.profile.id}`) || "[]"));
  loadFeatureData();
}

function loadFeatureData() {
  if (!state.profile) {
    state.notifications = [];
    state.flashcards = [];
    state.quizzes = [];
    return;
  }
  state.notifications = JSON.parse(localStorage.getItem(`studycircle-notifications-${state.profile.id}`) || "[]");
  state.flashcards = JSON.parse(localStorage.getItem(`studycircle-flashcards-${state.profile.id}`) || "[]");
  state.quizzes = JSON.parse(localStorage.getItem(`studycircle-quizzes-${state.profile.id}`) || "[]");
  state.studyGroups = JSON.parse(localStorage.getItem("studycircle-groups") || "[]");
  state.revealedFlashcards.clear();
}

function persistUserFeature(name, items) {
  if (!state.profile) return false;
  return saveLocalData(`studycircle-${name}-${state.profile.id}`, items, name);
}

function initialsFor(name) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0].toUpperCase()).join("");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function postList() {
  const query = state.query.trim().toLowerCase();
  const profile = state.previewProfile || state.profile;
  return state.posts.filter((post) => {
    const audienceMatch = !profile || postMatchesAudience(post, profile.audience);
    const examMatch = !profile || profile.audience !== "Entrance exams"
      || !profile.exam || post.exam === profile.exam;
    const subjectMatch = state.subject === "All subjects" || post.subject === state.subject;
    const typeMatch = state.type === "All" || post.type === state.type;
    const collegeMatch = !profile || profile.audience !== "College"
      || ((!profile.collegeArea || post.collegeArea === profile.collegeArea)
        && (!profile.collegeCourse || post.collegeCourse === profile.collegeCourse)
        && (!profile.collegeBranch || post.collegeBranch === profile.collegeBranch));
    const viewMatch = state.view === "feed" || state.view === "preview"
      || (state.view === "saved" && state.saved.has(post.id))
      || (state.view === "mine" && profile && post.profileId === profile.id);
    const queryMatch = !query || [
      post.title, post.course, post.exam || "", post.subject, post.audience, post.type, post.author, post.description,
      post.collegeArea || "", post.collegeCourse || "", post.collegeBranch || "", (post.tags || []).join(" ")
    ].some((value) => value.toLowerCase().includes(query));
    return audienceMatch && examMatch && subjectMatch && typeMatch && collegeMatch && viewMatch && queryMatch;
  }).sort((a, b) => b.createdAt - a.createdAt);
}

function relativeTime(timestamp) {
  const minutes = Math.max(1, Math.floor((Date.now() - timestamp) / 60000));
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

function profileDomain(profile) {
  if (!profile) return "Choose a study group";
  if (profile.audience === "Entrance exams") return profile.exam
    ? `${profile.exam} · Entrance exams`
    : "Entrance exams";
  if (profile.audience !== "College") return profile.audience;
  return [profile.collegeArea, profile.collegeCourse, profile.collegeBranch].filter(Boolean).join(" · ") || "College";
}

function parseTags(value) {
  return [...new Set(String(value || "").split(",").map((tag) => tag.trim()).filter(Boolean))]
    .slice(0, 5)
    .map((tag) => tag.slice(0, 30));
}

function persistReports() {
  return saveLocalData("studycircle-reports", state.reports, "reports");
}

function persistStudyGroups() {
  return saveLocalData("studycircle-groups", state.studyGroups, "study groups");
}

function saveLocalData(key, value, label) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Could not save ${label} in this browser.`, error);
    showToast(`Could not save ${label}. Check this browser's available storage.`);
    return false;
  }
}

function notifyProfile(profileId, title, message) {
  if (!profileId) return false;
  const key = `studycircle-notifications-${profileId}`;
  const notifications = JSON.parse(localStorage.getItem(key) || "[]");
  notifications.unshift({
    id: `notification-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title,
    message,
    createdAt: Date.now(),
    read: false
  });
  const latest = notifications.slice(0, 100);
  if (!saveLocalData(key, latest, "notifications")) return false;
  if (state.profile && state.profile.id === profileId) state.notifications = latest;
  return true;
}

function profileMatchesPost(profile, post) {
  if (!postMatchesAudience(post, profile.audience)) return false;
  if (profile.audience === "Entrance exams") return !profile.exam || profile.exam === post.exam;
  if (profile.audience !== "College") return true;
  return (!profile.collegeArea || profile.collegeArea === post.collegeArea)
    && (!profile.collegeCourse || profile.collegeCourse === post.collegeCourse)
    && (!profile.collegeBranch || profile.collegeBranch === post.collegeBranch);
}

function notifyMatchingProfiles(post, title, message) {
  let saved = true;
  state.profiles.forEach((profile) => {
    if (profile.id !== (state.profile && state.profile.id) && profileMatchesPost(profile, post)) {
      if (!notifyProfile(profile.id, title, message)) saved = false;
    }
  });
  return saved;
}

function postContextLabel(post) {
  if (post.audience === "School") return "Classes 9–12";
  if (!post.exam) return post.course;
  const detail = String(post.course || "").replace(/^(JEE|NEET)\s*[·:]\s*/i, "");
  return detail && detail !== post.exam ? `${post.exam} · ${detail}` : post.exam;
}

function renderProfile() {
  const ownerView = state.view === "admin";
  const previewMode = Boolean(state.previewProfile);
  const profile = state.previewProfile || state.profile;
  const name = profile ? profile.name : "Your profile";
  const level = previewMode
    ? "Read-only support preview"
    : state.view === "admin"
    ? "Owner · all domains"
    : profile && profile.audience === "Entrance exams"
      ? `${profile.exam || "Entrance exam"} preparation`
      : profile && profile.audience === "College"
    ? profile.collegeCourse
      ? `${profile.collegeCourse} · ${profile.collegeBranch}`
      : "College student"
    : profile ? profile.audience : "Sign in to post";
  const avatar = document.querySelector(".avatar-me");
  avatar.textContent = profile ? initialsFor(name) : "SC";
  document.querySelector("#profile-name").textContent = name;
  document.querySelector("#profile-level").textContent = level;
  document.querySelector("#profile-domain").textContent = ownerView
    ? "All study domains"
    : profileDomain(profile);
  document.querySelector("#profile-domain-hint").textContent = ownerView
    ? "Manage all study resources"
    : previewMode ? "Read-only view of this student's feed" : "Feed shows matching resources only";
  document.querySelector("#domain-section-label").textContent = ownerView ? "STUDY DOMAINS" : "YOUR STUDY DOMAIN";
  document.querySelector("#owner-domain-nav").hidden = !ownerView;
  document.querySelector("#student-domain-summary").hidden = ownerView;
  document.querySelector("#invite-card").hidden = previewMode;
  document.querySelector("#top-share").hidden = previewMode;
  document.querySelector("#student-preview-banner").hidden = !previewMode;
  document.querySelector("#student-preview-name").textContent = previewMode ? name : "";
  document.querySelector("#profile-button").disabled = previewMode;
  document.querySelectorAll('.nav-link:not([data-view="feed"]):not([data-view="admin"])').forEach((button) => {
    button.disabled = previewMode;
  });
  const selectedDomain = document.querySelector("#admin-domain-filter").value || "All domains";
  document.querySelectorAll(".owner-domain-link").forEach((button) => {
    const domain = button.dataset.ownerDomain;
    const selected = domain === selectedDomain
      || (domain === "School" && (isSchoolAudience(selectedDomain) || schoolClasses.includes(selectedDomain)))
      || (domain === "Entrance exams" && entranceExams.includes(selectedDomain));
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  document.querySelector("#profile-button").setAttribute("aria-label", `Account: ${name}`);
}

function renderPostCommunity(post, previewMode) {
  const comments = Array.isArray(post.comments) ? post.comments : [];
  const ratings = post.ratings && typeof post.ratings === "object" ? post.ratings : {};
  const ratingValues = Object.values(ratings).filter((rating) => Number.isInteger(rating) && rating >= 1 && rating <= 5);
  const average = ratingValues.length
    ? (ratingValues.reduce((total, rating) => total + rating, 0) / ratingValues.length).toFixed(1)
    : "—";
  const currentRating = state.profile ? ratings[state.profile.id] : 0;
  return `
    <div class="post-community">
      <div class="rating-row">
        <strong>Rate this resource</strong>
        <div class="rating-stars" aria-label="${ratingValues.length ? `${average} out of 5` : "Not rated yet"}">
          ${[1, 2, 3, 4, 5].map((rating) => previewMode
            ? `<span class="rating-star${ratingValues.length && rating <= Math.round(Number(average)) ? " selected" : ""}">★</span>`
            : `<button class="rating-star${currentRating && rating <= currentRating ? " selected" : ""}" type="button"
                data-rate-post="${escapeHtml(post.id)}" data-rating="${rating}" aria-label="Rate ${rating} out of 5"
                aria-pressed="${currentRating === rating}">★</button>`
          ).join("")}
        </div>
        <span class="rating-summary">${average} · ${ratingValues.length} ${ratingValues.length === 1 ? "rating" : "ratings"}</span>
      </div>
      <details class="community-details" data-comment-thread="${escapeHtml(post.id)}">
        <summary>Questions & comments (${comments.length})</summary>
        <div class="community-comments">
          ${comments.length ? comments.map((comment) => `
            <article class="community-comment">
              <strong>${escapeHtml(comment.author || "Student")}</strong>
              <small>${escapeHtml(relativeTime(comment.createdAt || Date.now()))}</small>
              <p>${escapeHtml(comment.text)}</p>
            </article>`).join("") : '<p class="community-empty">No questions yet. Start a helpful discussion.</p>'}
        </div>
        ${previewMode ? "" : `
          <form class="community-form" data-comment-post="${escapeHtml(post.id)}">
            <label class="sr-only" for="comment-${escapeHtml(post.id)}">Add a question or comment</label>
            <textarea id="comment-${escapeHtml(post.id)}" name="comment" rows="2" maxlength="500" required placeholder="Ask a question or add a helpful comment"></textarea>
            <button type="submit">Comment</button>
          </form>`}
      </details>
      ${previewMode ? "" : `
        <details class="community-details report-details">
          <summary>Report resource</summary>
          <form class="report-form" data-report-post="${escapeHtml(post.id)}">
            <label class="form-field">Reason
              <select name="reason" required>
                <option value="">Choose a reason</option>
                <option>Incorrect or irrelevant</option>
                <option>Copyright concern</option>
                <option>Inappropriate content</option>
                <option>Other</option>
              </select>
            </label>
            <label class="form-field">Details <small>Optional</small>
              <textarea name="details" rows="2" maxlength="300" placeholder="Add context for the owner"></textarea>
            </label>
            <button type="submit">Send report</button>
          </form>
        </details>`}
    </div>`;
}

function groupMatchesProfile(group, profile) {
  return profileMatchesPost(profile, {
    audience: group.audience,
    exam: group.exam,
    collegeArea: group.collegeArea,
    collegeCourse: group.collegeCourse,
    collegeBranch: group.collegeBranch
  });
}

function renderStudyTools() {
  document.querySelector("#flashcards-list").innerHTML = state.flashcards.map((card) => `
    <article class="study-item">
      <strong>${escapeHtml(card.front)}</strong>
      ${state.revealedFlashcards.has(card.id) ? `<p>${escapeHtml(card.back)}</p>` : ""}
      <div class="study-item-actions">
        <button type="button" data-reveal-card="${escapeHtml(card.id)}">${state.revealedFlashcards.has(card.id) ? "Hide answer" : "Show answer"}</button>
        <button type="button" data-delete-card="${escapeHtml(card.id)}">Delete</button>
      </div>
    </article>`).join("") || '<p class="community-empty">No flashcards yet.</p>';

  document.querySelector("#quizzes-list").innerHTML = state.quizzes.map((quiz) => `
    <article class="study-item quiz-item" data-quiz-card="${escapeHtml(quiz.id)}">
      <strong>${escapeHtml(quiz.question)}</strong>
      <div class="quiz-choices">${quiz.choices.map((choice, index) => `
        <label><input type="radio" name="quiz-${escapeHtml(quiz.id)}" value="${index}">${escapeHtml(choice)}</label>`
      ).join("")}</div>
      <p class="quiz-feedback" data-quiz-feedback hidden></p>
      <div class="study-item-actions">
        <button type="button" data-check-quiz="${escapeHtml(quiz.id)}">Check answer</button>
        <button type="button" data-delete-quiz="${escapeHtml(quiz.id)}">Delete</button>
      </div>
    </article>`).join("") || '<p class="community-empty">No quiz questions yet.</p>';

  const profile = state.profile;
  const groups = profile ? state.studyGroups.filter((group) => groupMatchesProfile(group, profile)) : [];
  document.querySelector("#study-groups-list").innerHTML = groups.map((group) => {
    const isMember = group.memberIds.includes(profile.id);
    const isCreator = group.creatorId === profile.id;
    return `
      <article class="study-item group-item">
        <strong>${escapeHtml(group.name)}</strong>
        <p>${escapeHtml(group.subject)} · ${escapeHtml(profileDomain(group))}</p>
        <small>${group.memberIds.length} ${group.memberIds.length === 1 ? "member" : "members"} · created by ${escapeHtml(group.creatorName)}</small>
        <div class="study-item-actions">
          ${isCreator
            ? `<button type="button" data-delete-group="${escapeHtml(group.id)}">Delete group</button>`
            : `<button type="button" data-${isMember ? "leave" : "join"}-group="${escapeHtml(group.id)}">${isMember ? "Leave group" : "Join group"}</button>`}
        </div>
      </article>`;
  }).join("") || '<p class="community-empty">No groups for this study domain yet. Create one to get started.</p>';
}

function renderNotifications() {
  const unread = state.notifications.filter((notification) => !notification.read).length;
  document.querySelector("#notification-count").textContent = String(unread);
  document.querySelector("#mark-all-read").disabled = unread === 0;
  document.querySelector("#notification-list").innerHTML = state.notifications.map((notification) => `
    <article class="notification-item${notification.read ? "" : " unread"}">
      <div><strong>${escapeHtml(notification.title)}</strong><p>${escapeHtml(notification.message)}</p>
        <small>${escapeHtml(relativeTime(notification.createdAt))}</small></div>
      ${notification.read ? '<span class="notification-read-label">Read</span>'
        : `<button type="button" data-read-notification="${escapeHtml(notification.id)}">Mark read</button>`}
    </article>`).join("") || '<p class="community-empty">You are all caught up.</p>';
}

function updateQuizAnswerOptions() {
  const choicesInput = document.querySelector("#quiz-choices");
  const answerSelect = document.querySelector("#quiz-answer");
  const previous = answerSelect.value;
  const choices = [...new Set(choicesInput.value.split(/\r?\n/).map((choice) => choice.trim()).filter(Boolean))].slice(0, 5);
  answerSelect.innerHTML = '<option value="">Choose correct answer</option>' + choices.map((choice, index) =>
    `<option value="${index}">${escapeHtml(choice)}</option>`
  ).join("");
  if (choices[Number(previous)]) answerSelect.value = previous;
}

function render() {
  updateSubjectFilter();
  const posts = postList();
  const feedProfile = state.previewProfile || state.profile;
  const previewMode = Boolean(state.previewProfile);
  feed.innerHTML = posts.map((post) => {
    const saved = state.saved.has(post.id);
    const liked = state.liked.has(post.id);
    const expanded = state.expanded.has(post.id);
    const authorInitials = post.initials || initialsFor(post.author);
    const contextLabel = postContextLabel(post);
    const avatarColor = post.avatarColor || "#e5dafa";
    const avatarBackground = post.avatar || "#f0d7c7";
    const attachmentReady = post.attachment && state.attachmentUrls.has(post.attachment.id);
    const attachmentUrl = post.attachment && state.attachmentUrls.get(post.attachment.id);
    return `
      <article class="post-card">
        <div class="post-author-row">
          <span class="avatar post-avatar" style="background:${escapeHtml(avatarBackground)};color:${escapeHtml(avatarColor)}">${escapeHtml(authorInitials)}</span>
          <div class="post-author-copy">
            <strong>${escapeHtml(post.author)}</strong>
            <span>${escapeHtml(post.audience)} <span class="post-dot">·</span> ${escapeHtml(relativeTime(post.createdAt))}</span>
          </div>
          ${previewMode ? "" : `<button class="bookmark-button${saved ? " saved" : ""}" data-save="${escapeHtml(post.id)}"
            aria-label="${saved ? "Remove saved post" : "Save post"}" aria-pressed="${saved}">${saved ? "♥" : "♡"}</button>`}
        </div>
        <div class="post-labels">
          <span class="post-type">${escapeHtml(post.type)}</span>
          <span>${escapeHtml(post.subject)}</span>
          <span>${escapeHtml(contextLabel)}</span>
        </div>
        ${(post.tags || []).length ? `<div class="post-tags">${post.tags.map((tag) => `<span>#${escapeHtml(tag)}</span>`).join("")}</div>` : ""}
        <h3 class="post-title">${escapeHtml(post.title)}</h3>
        <p class="post-content${expanded ? " expanded" : ""}">${escapeHtml(post.description)}</p>
        ${post.description.length > 190 ? `<button class="read-more" data-expand="${escapeHtml(post.id)}">${expanded ? "Show less" : "Read more"}</button>` : ""}
        ${post.attachment ? `
          <div class="post-attachment">
            <span class="attachment-badge">${escapeHtml(fileExtension(post.attachment.name))}</span>
            <span class="attachment-copy"><strong>${escapeHtml(post.attachment.name)}</strong><small>${fileSizeLabel(post.attachment.size)}</small></span>
            ${attachmentReady
              ? `<a class="attachment-download" href="${escapeHtml(attachmentUrl)}" download="${escapeHtml(post.attachment.name)}">Download <span aria-hidden="true">↓</span></a>`
              : `<button class="attachment-download" disabled>${state.unavailableAttachments.has(post.attachment.id) ? "Unavailable" : "Preparing"} <span aria-hidden="true">↓</span></button>`}
          </div>` : ""}
        ${previewMode ? "" : `<div class="post-actions">
          <button class="post-action${liked ? " liked" : ""}" data-like="${escapeHtml(post.id)}" aria-pressed="${liked}">
            <span aria-hidden="true">${liked ? "♥" : "♡"}</span> Helpful <span class="action-count">${post.likes}</span>
          </button>
          <button class="post-action${saved ? " saved-action" : ""}" data-save="${escapeHtml(post.id)}">
            <span aria-hidden="true">${saved ? "♥" : "▱"}</span> ${saved ? "Saved" : "Save"}
          </button>
        </div>`}
        ${renderPostCommunity(post, previewMode)}
      </article>`;
  }).join("");
  feed.hidden = !feedProfile || posts.length === 0;
  emptyState.hidden = !feedProfile || posts.length !== 0;
  document.querySelector("#empty-state p").textContent = previewMode
    ? "No resources match this student's domain or the current filters."
    : "Try another filter, or be the first to share something for this group.";
  const feedViews = ["feed", "preview", "saved", "mine"];
  document.querySelector("#student-feed-section").hidden = !feedProfile || !feedViews.includes(state.view);
  document.querySelector("#study-tools-section").hidden = !state.profile || state.view !== "tools";
  document.querySelector("#notifications-section").hidden = !state.profile || state.view !== "notifications";
  document.querySelector("#admin-dashboard").hidden = !state.profile || state.view !== "admin";
  document.querySelector("#domain-note").textContent = feedProfile
    ? state.view === "admin"
      ? "Owner overview: resources from every study domain are available below."
      : previewMode
        ? `Previewing ${profileDomain(feedProfile)} resources. Actions that change student data are disabled.`
        : `Showing resources only for ${profileDomain(feedProfile)}. Switch profiles to change domains.`
    : "Choose a study group to see matching resources.";
  if (state.profile && state.view === "admin") renderAdmin();
  renderStudyTools();
  renderNotifications();
  document.querySelector("#result-count").textContent = String(posts.length);
  document.querySelector("#saved-count").textContent = String(state.saved.size);
  document.querySelector("#library-title").innerHTML = state.view === "saved"
    ? 'Posts you <span>saved</span>'
    : state.view === "mine" ? 'Posts you <span>shared</span>' : 'See what students <span>shared</span>';
  renderProfile();
}

function restoreOwnerAfterPreview() {
  if (!state.previewProfile) return;
  const returnState = state.previewReturnState;
  state.previewProfile = null;
  state.previewReturnState = null;
  state.view = returnState ? returnState.view : "admin";
  state.subject = returnState ? returnState.subject : "All subjects";
  state.type = returnState ? returnState.type : "All";
  state.query = returnState ? returnState.query : "";
  searchInput.value = state.query;
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2600);
}

function openPostModal() {
  if (state.previewProfile) return;
  if (!state.profile) {
    openAuth("create");
    return;
  }
  editingPostId = null;
  postForm.reset();
  configurePostAudience(state.profile.audience);
  document.querySelector("#share-eyebrow").textContent = "SHARE WITH OTHER STUDENTS";
  document.querySelector("#share-title").innerHTML = 'Create a study <span>post.</span>';
  document.querySelector("#share-intro").textContent = "Post notes, a quick summary or a trick that helped you learn.";
  document.querySelector("#post-submit").innerHTML = 'Publish post <span aria-hidden="true">↗</span>';
  updatePostCollegeFields();
  if (state.profile.audience === "College" && state.view !== "admin") {
    document.querySelector("#post-college-area").value = state.profile.collegeArea || "";
    updateCollegeCascade("post", {
      course: state.profile.collegeCourse || "",
      branch: state.profile.collegeBranch || ""
    });
  }
  document.querySelector("#post-file-label").textContent = "Choose a file to attach (optional)";
  document.querySelector("#form-error").textContent = "";
  postModal.hidden = false;
  document.body.style.overflow = "hidden";
  postModal.querySelector('input[name="title"]').focus();
}

function configurePostAudience(audience) {
  const audienceSelect = document.querySelector("#post-audience");
  audienceSelect.innerHTML = state.view === "admin"
    ? `<optgroup label="School">${studyDomains.filter(isSchoolAudience).map((domain) =>
      `<option value="${escapeHtml(domain)}">${escapeHtml(domain === "School" ? "School · Classes 9–12" : domain)}</option>`
    ).join("")}</optgroup>
      <option value="College">College</option>
      <option value="Entrance exams">Entrance exams</option>`
    : `<option value="${escapeHtml(state.profile.audience)}">${escapeHtml(state.profile.audience)}</option>`;
  audienceSelect.value = audience;
}

function openEditPostModal(post) {
  if (state.view !== "admin") return;
  editingPostId = post.id;
  postForm.reset();
  configurePostAudience(post.audience);
  document.querySelector("#share-eyebrow").textContent = "OWNER RESOURCE MANAGEMENT";
  document.querySelector("#share-title").innerHTML = 'Edit study <span>resource.</span>';
  document.querySelector("#share-intro").textContent = "Update this resource for any study domain.";
  document.querySelector("#post-submit").innerHTML = 'Save changes <span aria-hidden="true">↗</span>';
  document.querySelector('input[name="title"]').value = post.title;
  document.querySelector('select[name="type"]').value = post.type;
  updatePostCollegeFields();
  if (post.audience === "College") {
    document.querySelector("#post-college-area").value = post.collegeArea || "";
    updateCollegeCascade("post", {
      course: post.collegeCourse || "",
      branch: post.collegeBranch || ""
    });
  } else if (post.audience === "Entrance exams") {
    const exam = post.exam || inferEntranceExam(post.course) || post.course;
    if (entranceExams.includes(exam)) {
      updatePostExamOptions(exam);
    } else {
      updatePostExamOptions("__custom__");
      document.querySelector("#post-custom-exam").value = exam;
    }
  }
  updatePostSubjectOptions(post.subject);
  document.querySelector("#post-custom-subject").value = "";
  document.querySelector("#post-course-input").value = post.course || "";
  document.querySelector('textarea[name="description"]').value = post.description;
  document.querySelector('input[name="tags"]').value = (post.tags || []).join(", ");
  document.querySelector("#post-file-label").textContent = post.attachment
    ? `Current file: ${post.attachment.name} · choose another to replace`
    : "Choose a file to attach (optional)";
  document.querySelector("#form-error").textContent = "";
  postModal.hidden = false;
  document.body.style.overflow = "hidden";
  postModal.querySelector('input[name="title"]').focus();
}

function closePostModal() {
  postModal.hidden = true;
  document.body.style.overflow = "";
  editingPostId = null;
}

function setAuthView(view) {
  domainSetupProfileId = null;
  document.querySelectorAll(".auth-tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.authView === view));
  authTabs.hidden = false;
  profileForm.hidden = view !== "create";
  chooseProfileForm.hidden = view !== "login";
  domainForm.hidden = true;
  document.querySelector("#auth-title").innerHTML = view === "create"
    ? 'Create your <span>account.</span>'
    : 'Welcome <span>back.</span>';
  document.querySelector("#auth-intro").textContent = view === "create"
    ? "Create an account to post and save study tips."
    : "Log in with the email and password you registered with.";
  if (view === "create") {
    profileForm.reset();
    document.querySelector("#profile-error").textContent = "";
  } else {
    chooseProfileForm.reset();
    document.querySelector("#login-error").textContent = "";
  }
}

function showDomainSetup(profile) {
  domainSetupProfileId = profile.id;
  authTabs.hidden = true;
  profileForm.hidden = true;
  chooseProfileForm.hidden = true;
  domainForm.hidden = false;
  domainForm.reset();
  updateProfileCollegeFields();
  document.querySelector("#domain-error").textContent = "";
  document.querySelector("#auth-title").innerHTML = 'Choose your <span>study domain.</span>';
  document.querySelector("#auth-intro").textContent = `${profile.name}, choose your domain to personalize your study feed.`;
  document.querySelector("#profile-audience").focus();
}

function openAuth(view) {
  closePostModal();
  setAuthView(view);
  authModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeAuth() {
  authModal.hidden = true;
  document.body.style.overflow = "";
}

function activateProfile(profile) {
  state.profile = profile;
  state.audience = profile.audience;
  state.collegeArea = profile.collegeArea || "";
  state.collegeCourse = profile.collegeCourse || "";
  state.collegeBranch = profile.collegeBranch || "";
  state.subject = "All subjects";
  state.type = "All";
  state.view = "feed";
  state.query = "";
  searchInput.value = "";
  localStorage.setItem("studycircle-current-profile", profile.id);
  loadProfileLists();
  syncFilters();
  renderProfile();
  render();
  closeAuth();
  showToast(`Welcome, ${profile.name}!`);
}

function syncFilters() {
  document.querySelectorAll(".filter-tab").forEach((button) => {
    button.classList.toggle("active", button.dataset.type === state.type);
  });
  document.querySelectorAll(".nav-link").forEach((button) => {
    const activeView = state.view === "preview" ? "feed" : state.view;
    button.classList.toggle("active", button.dataset.view === activeView);
  });
  document.querySelector("#subject-select").value = state.subject;
  document.querySelector("#breadcrumb-current").textContent = {
    feed: "Student feed", preview: "Student preview", saved: "Saved posts", mine: "My posts",
    tools: "Study tools", notifications: "Notifications", admin: "Owner overview"
  }[state.view];
}

document.querySelectorAll("#top-share, #invite-share, #admin-share").forEach((button) => {
  button.addEventListener("click", openPostModal);
});
document.querySelector("#profile-button").addEventListener("click", () => openAuth("login"));
document.querySelector("#close-modal").addEventListener("click", closePostModal);
postModal.addEventListener("click", (event) => {
  if (event.target === postModal) closePostModal();
});
document.querySelectorAll(".auth-tab").forEach((tab) => {
  tab.addEventListener("click", () => setAuthView(tab.dataset.authView));
});
document.querySelectorAll("#auth-modal .modal-close").forEach((button) => {
  button.addEventListener("click", closeAuth);
});
authModal.addEventListener("click", (event) => {
  if (event.target === authModal && state.profile) closeAuth();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !postModal.hidden) closePostModal();
  if (event.key === "Escape" && !authModal.hidden && state.profile) closeAuth();
  if (event.key === "/" && postModal.hidden && authModal.hidden && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

document.querySelector("#mobile-menu").addEventListener("click", () => {
  document.querySelector("#sidebar").classList.toggle("open");
});
document.querySelectorAll(".nav-link").forEach((button) => {
  button.addEventListener("click", () => {
    if (state.previewProfile && button.dataset.view !== "admin" && button.dataset.view !== "feed") return;
    if (state.previewProfile && button.dataset.view === "admin") restoreOwnerAfterPreview();
    else if (!state.previewProfile) state.view = button.dataset.view;
    if (state.previewProfile && button.dataset.view === "feed") state.view = "preview";
    syncFilters();
    if (window.innerWidth <= 760) document.querySelector("#sidebar").classList.remove("open");
    render();
  });
});
document.querySelector("#exit-student-preview").addEventListener("click", () => {
  restoreOwnerAfterPreview();
  syncFilters();
  render();
});
document.querySelectorAll(".owner-domain-link").forEach((button) => {
  button.addEventListener("click", () => {
    restoreOwnerAfterPreview();
    document.querySelector("#admin-domain-filter").value = button.dataset.ownerDomain;
    state.view = "admin";
    syncFilters();
    if (window.innerWidth <= 760) document.querySelector("#sidebar").classList.remove("open");
    render();
  });
});
document.querySelector("#admin-users-table").addEventListener("click", (event) => {
  const previewButton = event.target.closest("[data-preview-profile]");
  if (!previewButton || !state.profile || state.view !== "admin" || state.previewProfile) return;
  const profile = state.profiles.find((item) => item.id === previewButton.dataset.previewProfile);
  if (!profile || !profile.audience || profile.id === state.profile.id) {
    showToast("This account does not have a student domain to preview.");
    return;
  }
  state.previewReturnState = {
    view: state.view,
    subject: state.subject,
    type: state.type,
    query: state.query
  };
  state.previewProfile = profile;
  state.view = "preview";
  state.subject = "All subjects";
  state.type = "All";
  state.query = "";
  searchInput.value = "";
  syncFilters();
  render();
});
document.querySelector("#admin-domain-filter").addEventListener("change", () => {
  renderAdmin();
  renderProfile();
});
document.querySelector("#admin-filter-college-area").addEventListener("change", (event) => {
  updateAdminCollegeFilters({ area: event.target.value, course: "", branch: "" });
  renderAdmin();
});
document.querySelector("#admin-filter-college-course").addEventListener("change", (event) => {
  updateAdminCollegeFilters({ course: event.target.value, branch: "" });
  renderAdmin();
});
document.querySelector("#admin-filter-college-branch").addEventListener("change", renderAdmin);
document.querySelector("#admin-posts-table").addEventListener("click", (event) => {
  const editButton = event.target.closest("[data-edit-post]");
  if (editButton) {
    const post = state.posts.find((item) => item.id === editButton.dataset.editPost);
    if (post) openEditPostModal(post);
    return;
  }
  const deleteButton = event.target.closest("[data-delete-post]");
  if (deleteButton) deletePost(deleteButton.dataset.deletePost);
});
document.querySelector("#admin-reports-table").addEventListener("click", (event) => {
  if (state.view !== "admin") return;
  const reviewButton = event.target.closest("[data-review-report]");
  if (!reviewButton) return;
  const report = state.reports.find((item) => item.id === reviewButton.dataset.reviewReport);
  if (!report || report.status !== "Open") return;
  report.status = "Reviewed";
  report.reviewedAt = Date.now();
  if (!persistReports()) {
    report.status = "Open";
    delete report.reviewedAt;
    renderAdmin();
    return;
  }
  const reportedPost = state.posts.find((post) => post.id === report.postId);
  const notificationSaved = notifyProfile(report.reporterId, "Report reviewed", `The owner reviewed your report about "${reportedPost ? reportedPost.title : "a resource"}".`);
  renderAdmin();
  renderNotifications();
  showToast(notificationSaved ? "Report marked as reviewed." : "Report reviewed, but the reporter's notification could not be saved.");
});
document.querySelectorAll(".filter-tab").forEach((button) => {
  button.addEventListener("click", () => {
    state.type = button.dataset.type;
    syncFilters();
    render();
  });
});
document.querySelector("#profile-audience").addEventListener("change", updateProfileCollegeFields);
document.querySelector("#post-audience").addEventListener("change", updatePostCollegeFields);
document.querySelector("#post-subject").addEventListener("change", updateCustomSubjectField);
document.querySelector("#post-exam").addEventListener("change", (event) => updatePostExamOptions(event.target.value));
["profile", "post"].forEach((prefix) => {
  const area = document.querySelector(`#${prefix}-college-area`);
  const course = document.querySelector(`#${prefix}-college-course`);
  const branch = document.querySelector(`#${prefix}-college-branch`);
  area.addEventListener("change", () => {
    updateCollegeCascade(prefix, { course: "", branch: "" });
  });
  course.addEventListener("change", () => {
    updateCollegeCascade(prefix, { branch: "" });
  });
  branch.addEventListener("change", () => {
    if (prefix === "post") updatePostSubjectOptions();
  });
});
document.querySelector("#subject-select").addEventListener("change", (event) => {
  state.subject = event.target.value;
  render();
});
searchInput.addEventListener("input", () => {
  state.query = searchInput.value;
  render();
});
document.querySelector("#clear-filters").addEventListener("click", () => {
  state.subject = "All subjects";
  state.type = "All";
  state.view = state.previewProfile ? "preview" : "feed";
  state.query = "";
  searchInput.value = "";
  syncFilters();
  render();
});

feed.addEventListener("click", (event) => {
  if (state.previewProfile && (event.target.closest("[data-save]") || event.target.closest("[data-like]"))) return;
  const saveButton = event.target.closest("[data-save]");
  if (saveButton) {
    const id = saveButton.dataset.save;
    if (state.saved.has(id)) state.saved.delete(id);
    else state.saved.add(id);
    persistProfileLists();
    render();
    return;
  }

  const likeButton = event.target.closest("[data-like]");
  if (likeButton) {
    const id = likeButton.dataset.like;
    const post = state.posts.find((item) => item.id === id);
    if (!post) return;
    if (state.liked.has(id)) {
      state.liked.delete(id);
      post.likes = Math.max(0, post.likes - 1);
    } else {
      state.liked.add(id);
      post.likes += 1;
    }
    persistProfileLists();
    if (id.startsWith("seed-")) persistSeedLikes();
    else persistPosts();
    render();
    return;
  }

  const ratingButton = event.target.closest("[data-rate-post]");
  if (ratingButton) {
    if (state.previewProfile || !state.profile) return;
    const post = state.posts.find((item) => item.id === ratingButton.dataset.ratePost);
    if (!post) return;
    const rating = Number(ratingButton.dataset.rating);
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) return;
    post.ratings = post.ratings || {};
    const previousRating = post.ratings[state.profile.id];
    post.ratings[state.profile.id] = rating;
    try {
      persistPosts();
    } catch (error) {
      if (previousRating === undefined) delete post.ratings[state.profile.id];
      else post.ratings[state.profile.id] = previousRating;
      console.error("Could not save this resource rating.", error);
      showToast("Your rating could not be saved in this browser.");
      return;
    }
    let notificationSaved = true;
    if (post.profileId && post.profileId !== state.profile.id) {
      notificationSaved = notifyProfile(post.profileId, "New resource rating", `${state.profile.name} rated "${post.title}" ${rating}/5.`);
    }
    render();
    showToast(notificationSaved ? "Your rating has been saved." : "Rating saved, but the owner's notification could not be saved.");
    return;
  }

  const expandButton = event.target.closest("[data-expand]");
  if (expandButton) {
    const id = expandButton.dataset.expand;
    if (state.expanded.has(id)) state.expanded.delete(id);
    else state.expanded.add(id);
    render();
    return;
  }

});

feed.addEventListener("submit", (event) => {
  const commentForm = event.target.closest("[data-comment-post]");
  const reportForm = event.target.closest("[data-report-post]");
  if (!commentForm && !reportForm) return;
  event.preventDefault();
  if (state.previewProfile || !state.profile) return;
  const postId = (commentForm || reportForm).dataset.commentPost || (commentForm || reportForm).dataset.reportPost;
  const post = state.posts.find((item) => item.id === postId);
  if (!post) {
    showToast("This resource is no longer available.");
    return;
  }

  if (commentForm) {
    const text = String(new FormData(commentForm).get("comment") || "").trim();
    if (!text) return;
    post.comments = Array.isArray(post.comments) ? post.comments : [];
    const comment = {
      id: `comment-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      profileId: state.profile.id,
      author: state.profile.name,
      text,
      createdAt: Date.now()
    };
    post.comments.push(comment);
    try {
      persistPosts();
    } catch (error) {
      post.comments.pop();
      console.error("Could not save this resource comment.", error);
      showToast("Your comment could not be saved in this browser.");
      return;
    }
    let notificationSaved = true;
    if (post.profileId && post.profileId !== state.profile.id) {
      notificationSaved = notifyProfile(post.profileId, "New comment", `${state.profile.name} commented on "${post.title}".`);
    }
    render();
    const commentThread = [...feed.querySelectorAll("[data-comment-thread]")]
      .find((thread) => thread.dataset.commentThread === post.id);
    if (commentThread) commentThread.open = true;
    showToast(notificationSaved ? "Your comment was added." : "Comment added, but the owner's notification could not be saved.");
    return;
  }

  const reportData = new FormData(reportForm);
  const reason = String(reportData.get("reason") || "");
  const openDuplicate = state.reports.some((report) =>
    report.postId === post.id && report.reporterId === state.profile.id && report.status === "Open"
  );
  if (openDuplicate) {
    showToast("You have already reported this resource.");
    return;
  }
  const report = {
    id: `report-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    postId: post.id,
    reporterId: state.profile.id,
    reporterName: state.profile.name,
    reason,
    details: String(reportData.get("details") || "").trim(),
    status: "Open",
    createdAt: Date.now()
  };
  state.reports.unshift(report);
  if (!persistReports()) {
    state.reports.shift();
    return;
  }
  reportForm.reset();
  render();
  showToast("Report sent for owner review.");
});

document.querySelector("#flashcard-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!state.profile || state.previewProfile) return;
  const data = new FormData(event.currentTarget);
  const front = String(data.get("front") || "").trim();
  const back = String(data.get("back") || "").trim();
  if (!front || !back) return;
  const flashcard = {
    id: `flashcard-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    front,
    back,
    createdAt: Date.now()
  };
  state.flashcards.unshift(flashcard);
  if (!persistUserFeature("flashcards", state.flashcards)) {
    state.flashcards.shift();
    return;
  }
  event.currentTarget.reset();
  renderStudyTools();
  showToast("Flashcard added.");
});

document.querySelector("#quiz-choices").addEventListener("input", updateQuizAnswerOptions);
document.querySelector("#quiz-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!state.profile || state.previewProfile) return;
  const data = new FormData(event.currentTarget);
  const question = String(data.get("question") || "").trim();
  const choices = [...new Set(String(data.get("choices") || "").split(/\r?\n/).map((choice) => choice.trim()).filter(Boolean))].slice(0, 5);
  const answerValue = String(data.get("answer") || "");
  const answerIndex = Number(answerValue);
  const error = document.querySelector("#quiz-error");
  if (choices.length < 2 || choices.length > 5 || !answerValue || !Number.isInteger(answerIndex) || !choices[answerIndex]) {
    error.textContent = "Add 2 to 5 different choices and select the correct answer.";
    return;
  }
  const quiz = {
    id: `quiz-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    question,
    choices,
    answer: choices[answerIndex],
    createdAt: Date.now()
  };
  state.quizzes.unshift(quiz);
  if (!persistUserFeature("quizzes", state.quizzes)) {
    state.quizzes.shift();
    return;
  }
  event.currentTarget.reset();
  error.textContent = "";
  updateQuizAnswerOptions();
  renderStudyTools();
  showToast("Quiz question saved.");
});

document.querySelector("#study-group-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!state.profile || state.previewProfile) return;
  const data = new FormData(event.currentTarget);
  const name = String(data.get("name") || "").trim();
  const subject = String(data.get("subject") || "").trim();
  const error = document.querySelector("#study-group-error");
  const duplicate = state.studyGroups.some((group) =>
    group.creatorId === state.profile.id && group.name.toLowerCase() === name.toLowerCase()
  );
  if (!name || !subject || duplicate) {
    error.textContent = duplicate ? "You already created a group with this name." : "Add a group name and subject.";
    return;
  }
  const group = {
    id: `group-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name,
    subject,
    creatorId: state.profile.id,
    creatorName: state.profile.name,
    audience: state.profile.audience,
    exam: state.profile.exam || "",
    collegeArea: state.profile.collegeArea || "",
    collegeCourse: state.profile.collegeCourse || "",
    collegeBranch: state.profile.collegeBranch || "",
    memberIds: [state.profile.id],
    createdAt: Date.now()
  };
  state.studyGroups.unshift(group);
  if (!persistStudyGroups()) {
    state.studyGroups.shift();
    return;
  }
  const notificationsSaved = notifyMatchingProfiles(group, "New study group", `${group.creatorName} started "${group.name}" for ${group.subject}.`);
  event.currentTarget.reset();
  error.textContent = "";
  renderStudyTools();
  showToast(notificationsSaved ? "Study group created." : "Study group created, but some local notifications could not be saved.");
});

document.querySelector("#study-tools-section").addEventListener("click", (event) => {
  if (!state.profile || state.previewProfile) return;
  const revealButton = event.target.closest("[data-reveal-card]");
  if (revealButton) {
    const id = revealButton.dataset.revealCard;
    if (state.revealedFlashcards.has(id)) state.revealedFlashcards.delete(id);
    else state.revealedFlashcards.add(id);
    renderStudyTools();
    return;
  }
  const deleteCardButton = event.target.closest("[data-delete-card]");
  if (deleteCardButton) {
    const previousCards = state.flashcards;
    state.flashcards = state.flashcards.filter((card) => card.id !== deleteCardButton.dataset.deleteCard);
    if (!persistUserFeature("flashcards", state.flashcards)) {
      state.flashcards = previousCards;
      return;
    }
    renderStudyTools();
    return;
  }
  const deleteQuizButton = event.target.closest("[data-delete-quiz]");
  if (deleteQuizButton) {
    const previousQuizzes = state.quizzes;
    state.quizzes = state.quizzes.filter((quiz) => quiz.id !== deleteQuizButton.dataset.deleteQuiz);
    if (!persistUserFeature("quizzes", state.quizzes)) {
      state.quizzes = previousQuizzes;
      return;
    }
    renderStudyTools();
    return;
  }
  const checkButton = event.target.closest("[data-check-quiz]");
  if (checkButton) {
    const quiz = state.quizzes.find((item) => item.id === checkButton.dataset.checkQuiz);
    const card = checkButton.closest("[data-quiz-card]");
    const selected = card.querySelector('input[type="radio"]:checked');
    const feedback = card.querySelector("[data-quiz-feedback]");
    feedback.hidden = false;
    feedback.classList.toggle("correct", Boolean(quiz && selected && quiz.choices[Number(selected.value)] === quiz.answer));
    feedback.textContent = !selected
      ? "Choose an answer first."
      : quiz && quiz.choices[Number(selected.value)] === quiz.answer ? "Correct! Nice work." : "Not quite. Try again.";
    return;
  }

  const joinButton = event.target.closest("[data-join-group]");
  const leaveButton = event.target.closest("[data-leave-group]");
  const deleteGroupButton = event.target.closest("[data-delete-group]");
  const groupId = joinButton ? joinButton.dataset.joinGroup
    : leaveButton ? leaveButton.dataset.leaveGroup
    : deleteGroupButton ? deleteGroupButton.dataset.deleteGroup
    : "";
  if (!groupId) return;
  const group = state.studyGroups.find((item) => item.id === groupId);
  if (!group) return;
  const previousGroups = JSON.parse(JSON.stringify(state.studyGroups));
  let groupNotificationSaved = true;
  if (deleteGroupButton) {
    if (group.creatorId !== state.profile.id || !window.confirm(`Delete "${group.name}"?`)) return;
    state.studyGroups = state.studyGroups.filter((item) => item.id !== group.id);
  } else if (joinButton && !group.memberIds.includes(state.profile.id)) {
    group.memberIds.push(state.profile.id);
    if (group.creatorId !== state.profile.id) {
      groupNotificationSaved = notifyProfile(group.creatorId, "New study group member", `${state.profile.name} joined "${group.name}".`);
    }
  } else if (leaveButton) {
    group.memberIds = group.memberIds.filter((id) => id !== state.profile.id);
  }
  if (!persistStudyGroups()) {
    state.studyGroups = previousGroups;
    renderStudyTools();
    return;
  }
  renderStudyTools();
  showToast(!groupNotificationSaved
    ? "Group updated, but the owner's notification could not be saved."
    : deleteGroupButton ? "Study group deleted." : joinButton ? "You joined the study group." : "You left the study group.");
});

document.querySelector("#notification-list").addEventListener("click", (event) => {
  const readButton = event.target.closest("[data-read-notification]");
  if (!readButton || !state.profile || state.previewProfile) return;
  const notification = state.notifications.find((item) => item.id === readButton.dataset.readNotification);
  if (!notification) return;
  const wasRead = notification.read;
  notification.read = true;
  if (!persistUserFeature("notifications", state.notifications)) {
    notification.read = wasRead;
    return;
  }
  renderNotifications();
});
document.querySelector("#mark-all-read").addEventListener("click", () => {
  if (!state.profile || state.previewProfile) return;
  const previousStates = state.notifications.map((notification) => notification.read);
  state.notifications.forEach((notification) => { notification.read = true; });
  if (!persistUserFeature("notifications", state.notifications)) {
    state.notifications.forEach((notification, index) => { notification.read = previousStates[index]; });
    return;
  }
  renderNotifications();
});

profileForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = new FormData(profileForm);
  const name = String(data.get("name")).trim();
  const email = normalizeEmail(String(data.get("email") || ""));
  const phone = String(data.get("phone") || "").replace(/[\s().-]/g, "");
  const password = String(data.get("password") || "");
  const error = document.querySelector("#profile-error");
  if (!name || !email || !phone || !password) {
    error.textContent = "Add your name, email, phone number and password.";
    return;
  }
  if (!/^\+?\d{8,15}$/.test(phone)) {
    error.textContent = "Enter a valid phone number with 8 to 15 digits.";
    return;
  }
  if (password.length < 8) {
    error.textContent = "Your password must be at least 8 characters.";
    return;
  }
  if (state.profiles.some((profile) => profile.email && normalizeEmail(profile.email) === email)) {
    error.textContent = "An account with this email already exists. Log in instead.";
    return;
  }
  const submitButton = profileForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  let credentials;
  try {
    credentials = await createPasswordCredentials(password);
  } catch (storageError) {
    console.error("Could not create secure password credentials.", storageError);
    error.textContent = storageError.message || "Could not securely create this account in this browser.";
    submitButton.disabled = false;
    return;
  }
  const profile = {
    id: `profile-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    email,
    phone,
    audience: "",
    collegeArea: "",
    collegeCourse: "",
    collegeBranch: "",
    exam: "",
    ...credentials
  };
  state.profiles.push(profile);
  try {
    persistProfiles();
  } catch (storageError) {
    state.profiles.pop();
    console.error("Could not save the new account in this browser.", storageError);
    error.textContent = "The account could not be saved in this browser. Check available storage and try again.";
    submitButton.disabled = false;
    return;
  }
  profileForm.reset();
  error.textContent = "";
  submitButton.disabled = false;
  showDomainSetup(profile);
});

chooseProfileForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(chooseProfileForm);
  const email = normalizeEmail(String(data.get("email") || ""));
  const password = String(data.get("password") || "");
  const error = document.querySelector("#login-error");
  const profile = state.profiles.find((item) => item.email && normalizeEmail(item.email) === email);
  const submitButton = chooseProfileForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  const verifyLogin = async () => {
    if (!profile || !profile.passwordSalt || !profile.passwordHash) return false;
    const candidateHash = await derivePasswordHash(password, profile.passwordSalt);
    return passwordHashesMatch(candidateHash, profile.passwordHash);
  };
  verifyLogin().then((isValid) => {
    if (!isValid) {
      error.textContent = "Email or password is incorrect.";
      return;
    }
    chooseProfileForm.reset();
    error.textContent = "";
    if (profile.audience) activateProfile(profile);
    else showDomainSetup(profile);
  }).catch((verificationError) => {
    console.error("Could not verify account credentials.", verificationError);
    error.textContent = "Login verification is unavailable in this browser.";
  }).finally(() => {
    submitButton.disabled = false;
  });
});

domainForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const profile = state.profiles.find((item) => item.id === domainSetupProfileId);
  const error = document.querySelector("#domain-error");
  if (!profile) {
    error.textContent = "Your account setup expired. Please log in again.";
    return;
  }
  const data = new FormData(domainForm);
  const audience = String(data.get("audience") || "");
  const collegeArea = String(data.get("collegeArea") || "");
  const collegeCourse = String(data.get("collegeCourse") || "");
  const collegeBranch = String(data.get("collegeBranch") || "");
  const exam = audience === "Entrance exams" ? String(data.get("exam") || "") : "";
  if (!audience) {
    error.textContent = "Choose your study domain to continue.";
    return;
  }
  if (audience === "College" && (!collegeArea || !collegeCourse || !collegeBranch)) {
    error.textContent = "Choose your college stream, course and branch.";
    return;
  }
  if (audience === "Entrance exams" && !exam) {
    error.textContent = "Choose the entrance exam you are preparing for.";
    return;
  }
  const previousDomain = {
    audience: profile.audience,
    collegeArea: profile.collegeArea,
    collegeCourse: profile.collegeCourse,
    collegeBranch: profile.collegeBranch,
    exam: profile.exam
  };
  Object.assign(profile, { audience, collegeArea, collegeCourse, collegeBranch, exam });
  try {
    persistProfiles();
  } catch (storageError) {
    Object.assign(profile, previousDomain);
    console.error("Could not save the selected study domain.", storageError);
    error.textContent = "Your domain could not be saved in this browser. Check available storage and try again.";
    return;
  }
  domainSetupProfileId = null;
  domainForm.reset();
  updateProfileCollegeFields();
  error.textContent = "";
  activateProfile(profile);
});

postFileInput.addEventListener("change", () => {
  const file = postFileInput.files[0];
  document.querySelector("#post-file-label").textContent = file
    ? `${file.name} · ${fileSizeLabel(file.size)}`
    : "Choose a file to attach (optional)";
});

postForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const error = document.querySelector("#form-error");
  const data = new FormData(postForm);
  const file = postFileInput.files[0];
  const title = String(data.get("title")).trim();
  const submittedAudience = String(data.get("audience"));
  const audience = submittedAudience;
  const selectedSubject = String(data.get("subject"));
  const subject = selectedSubject === "__custom__"
    ? String(data.get("customSubject") || "").trim()
    : selectedSubject;
  const ownerSharing = state.view === "admin";
  const selectedExam = String(data.get("exam") || "");
  const exam = audience === "Entrance exams"
    ? selectedExam === "__custom__"
      ? String(data.get("customExam") || "").trim()
      : selectedExam
    : "";
  const course = audience === "Entrance exams" ? exam : String(data.get("course")).trim();
  const collegeArea = audience === "College"
    ? ownerSharing ? String(data.get("collegeArea") || "") : state.profile.collegeArea || ""
    : "";
  const collegeCourse = audience === "College"
    ? ownerSharing ? String(data.get("collegeCourse") || "") : state.profile.collegeCourse || ""
    : "";
  const collegeBranch = audience === "College"
    ? ownerSharing ? String(data.get("collegeBranch") || "") : state.profile.collegeBranch || ""
    : "";
  const description = String(data.get("description")).trim();
  if (!state.profile) {
    error.textContent = "Create or choose a profile before posting.";
    return;
  }
  if (!ownerSharing && submittedAudience !== state.profile.audience) {
    error.textContent = "Posts can only be shared in your selected study domain.";
    return;
  }
  if (audience === "Entrance exams" && !exam) {
    error.textContent = "Choose an entrance exam before sharing this resource.";
    return;
  }
  if (!title || !audience || !subject || (!course && audience !== "College" && audience !== "School") || !description) {
    error.textContent = "Please complete each field before publishing.";
    return;
  }
  if (audience === "College" && (!collegeArea || !collegeCourse || !collegeBranch)) {
    error.textContent = "Choose the college stream, course and branch for this post.";
    return;
  }
  if (file && file.size > 10 * 1024 * 1024) {
    error.textContent = "Files must be 10 MB or smaller.";
    return;
  }
  const allowedExtensions = ["pdf", "ppt", "pptx", "doc", "docx", "jpg", "jpeg", "png", "webp", "gif", "txt", "odt", "odp", "xls", "xlsx", "csv"];
  if (file && !allowedExtensions.includes(file.name.split(".").pop().toLowerCase())) {
    error.textContent = "Choose a supported file type such as JPG, PDF, PPT/PPTX, DOC/DOCX, XLS/XLSX or TXT.";
    return;
  }

  const existingPost = editingPostId
    ? state.posts.find((post) => post.id === editingPostId)
    : null;
  if (editingPostId && !existingPost) {
    error.textContent = "This resource is no longer available to edit.";
    return;
  }
  let attachment = existingPost ? existingPost.attachment : null;
  let attachmentCleanupFailed = false;
  if (file) {
    const submitButton = postForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    try {
      attachment = await saveAttachment(file);
      state.attachmentUrls.set(attachment.id, URL.createObjectURL(file));
    } catch (storageError) {
      console.error("Could not store the shared attachment.", storageError);
      error.textContent = "The file could not be saved in this browser. Try a smaller file.";
      submitButton.disabled = false;
      return;
    }
    submitButton.disabled = false;
  }

  const updatedFields = {
    title,
    audience,
    exam,
    subject,
    course: audience === "College" ? `${collegeCourse} · ${collegeBranch}` : course,
    collegeArea: audience === "College" ? collegeArea : "",
    collegeCourse: audience === "College" ? collegeCourse : "",
    collegeBranch: audience === "College" ? collegeBranch : "",
    type: String(data.get("type")),
    description,
    tags: parseTags(data.get("tags")),
    attachment
  };
  let createdPost = null;
  let notificationsSaved = true;
  if (existingPost) {
    const index = state.posts.findIndex((post) => post.id === existingPost.id);
    state.posts[index] = { ...existingPost, ...updatedFields };
  } else {
    createdPost = {
      id: `post-${Date.now()}`,
      profileId: state.profile.id,
      ...updatedFields,
      author: state.profile.name,
      initials: initialsFor(state.profile.name),
      likes: 0,
      createdAt: Date.now()
    };
    state.posts.unshift(createdPost);
  }
  persistPosts();
  if (createdPost) {
    notificationsSaved = notifyMatchingProfiles(createdPost, "New study resource", `${createdPost.author} shared "${createdPost.title}" in ${profileDomain(createdPost)}.`);
  }
  if (existingPost && file && existingPost.attachment) {
    try {
      await removeUnusedAttachment(existingPost.attachment);
    } catch (storageError) {
      console.error("The resource was updated, but its previous attachment could not be removed.", storageError);
      attachmentCleanupFailed = true;
    }
  }
  postForm.reset();
  error.textContent = "";
  state.audience = "All students";
  state.subject = "All subjects";
  state.type = "All";
  state.view = ownerSharing ? "admin" : "feed";
  state.collegeArea = "";
  state.collegeCourse = "";
  state.collegeBranch = "";
  state.query = "";
  searchInput.value = "";
  document.querySelector("#post-file-label").textContent = "Choose a file to attach (optional)";
  updatePostCollegeFields();
  syncFilters();
  closePostModal();
  render();
  showToast(attachmentCleanupFailed
    ? "Resource updated, but its previous file could not be removed."
    : existingPost
    ? "Resource updated across its study domain."
    : !notificationsSaved
      ? "Resource posted, but some local notifications could not be saved."
      : ownerSharing ? "Your resource is now available in the owner overview." : "Your post is now in the student feed.");
});

updateAdminCollegeFilters();
renderProfile();
loadProfileLists();
render();
loadPostAttachments();
if (!state.profile) openAuth(state.profiles.some((profile) => profile.email && profile.passwordHash) ? "login" : "create");
