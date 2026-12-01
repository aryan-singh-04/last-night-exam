const welcomeView = document.getElementById("welcomeView");
const explorerView = document.getElementById("explorerView");
const homeBrandBtn = document.getElementById("homeBrandBtn");
const navHomeBtn = document.getElementById("navHomeBtn");
const backBtn = document.getElementById("backBtn");
const breadcrumbEl = document.getElementById("breadcrumb");
const stepBadge = document.getElementById("stepBadge");
const stepTitle = document.getElementById("stepTitle");
const stepSubtitle = document.getElementById("stepSubtitle");
const cardsGrid = document.getElementById("cardsGrid");

const quickSubjectSearch = document.getElementById("quickSubjectSearch");
const quickSearchResults = document.getElementById("quickSearchResults");

// Navigation State
const state = {
  sectionKey: null, // "questionPapers" | "importantTopics"
  departmentId: null,
  courseId: null,
  semesterId: null,
  subjectId: null
};

// Collect all subjects with full path for quick search
function getAllSubjects() {
  const list = [];
  Object.entries(EXAM_DATA).forEach(([sectionKey, section]) => {
    section.departments.forEach((dept) => {
      dept.courses.forEach((course) => {
        course.semesters.forEach((sem) => {
          sem.subjects.forEach((sub) => {
            list.push({
              sectionKey,
              sectionLabel: section.label,
              departmentId: dept.id,
              departmentName: dept.name,
              courseId: course.id,
              courseName: course.name,
              semesterId: sem.id,
              semesterName: sem.name,
              subject: sub
            });
          });
        });
      });
    });
  });
  return list;
}

const allSubjectEntries = getAllSubjects();

function renderQuickSearchResults() {
  const query = quickSubjectSearch.value.trim().toLowerCase();
  if (!query) {
    quickSearchResults.classList.add("hidden");
    quickSearchResults.innerHTML = "";
    return;
  }

  const matches = allSubjectEntries.filter((entry) => {
    const text = [
      entry.subject.name,
      entry.subject.code,
      entry.courseName,
      entry.semesterName,
      entry.sectionLabel
    ]
      .join(" ")
      .toLowerCase();
    return text.includes(query);
  });

  quickSearchResults.classList.remove("hidden");

  if (matches.length === 0) {
    quickSearchResults.innerHTML = `<div class="search-empty">Is naam ya code ka koi subject nahi mila.</div>`;
    return;
  }

  quickSearchResults.innerHTML = "";
  matches.forEach((entry) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "search-result-item";
    btn.innerHTML = `
      <div>
        <div class="search-result-title">${entry.subject.name} (${entry.subject.code})</div>
        <div class="search-result-path">${entry.sectionLabel} • ${entry.courseName} • ${entry.semesterName}</div>
      </div>
      <span class="search-result-badge">${entry.subject.pdfs.length} PDF(s) →</span>
    `;

    btn.addEventListener("click", () => {
      state.sectionKey = entry.sectionKey;
      state.departmentId = entry.departmentId;
      state.courseId = entry.courseId;
      state.semesterId = entry.semesterId;
      state.subjectId = entry.subject.id;
      renderExplorer();
    });

    quickSearchResults.appendChild(btn);
  });
}

// Reset to Welcome Homepage
function goHome() {
  state.sectionKey = null;
  state.departmentId = null;
  state.courseId = null;
  state.semesterId = null;
  state.subjectId = null;

  explorerView.classList.add("hidden");
  welcomeView.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Step-by-step Back Navigation
function goBack() {
  if (state.subjectId) {
    state.subjectId = null;
  } else if (state.semesterId) {
    state.semesterId = null;
  } else if (state.courseId) {
    state.courseId = null;
  } else if (state.departmentId) {
    state.departmentId = null;
  } else {
    goHome();
    return;
  }
  renderExplorer();
}

// Main Renderer for Current Level
function renderExplorer() {
  if (!state.sectionKey) {
    goHome();
    return;
  }

  welcomeView.classList.add("hidden");
  explorerView.classList.remove("hidden");

  const section = EXAM_DATA[state.sectionKey];
  const department = section.departments.find((d) => d.id === state.departmentId);
  const course = department?.courses.find((c) => c.id === state.courseId);
  const semester = course?.semesters.find((s) => s.id === state.semesterId);
  const subject = semester?.subjects.find((sub) => sub.id === state.subjectId);

  renderBreadcrumb(section, department, course, semester, subject);

  if (subject) {
    setHeader(
      "Step 5 of 5 • Download PDFs",
      `${subject.name} (${subject.code})`,
      `${section.label} — View online ya direct PDF download karein.`
    );
    renderPdfCards(subject.pdfs);
    return;
  }

  if (semester) {
    setHeader(
      "Step 4 of 5 • Subject",
      `${semester.name} — Select Subject`,
      `${course.name} ke subjects mein se apna subject chunein.`
    );
    renderNavCards(
      semester.subjects.map((sub) => ({
        tag: sub.code,
        title: sub.name,
        subtitle: `${sub.pdfs.length} PDF(s) available`,
        cta: "Open PDFs →",
        onClick: () => {
          state.subjectId = sub.id;
          renderExplorer();
        }
      }))
    );
    return;
  }

  if (course) {
    setHeader(
      "Step 3 of 5 • Semester",
      `${course.name} — Select Semester`,
      "Apna semester chunein subjects dekhne ke liye."
    );
    renderNavCards(
      course.semesters.map((sem) => ({
        tag: "Semester",
        title: sem.name,
        subtitle: `${sem.subjects.length} Subject(s)`,
        cta: "View Subjects →",
        onClick: () => {
          state.semesterId = sem.id;
          renderExplorer();
        }
      }))
    );
    return;
  }

  if (department) {
    setHeader(
      "Step 2 of 5 • Course",
      `${department.name} — Select Course`,
      "Apna course chunein semesters dekhne ke liye."
    );
    renderNavCards(
      department.courses.map((c) => ({
        tag: "Course",
        title: c.name,
        subtitle: c.description || `${c.semesters.length} Semester(s)`,
        cta: "View Semesters →",
        onClick: () => {
          state.courseId = c.id;
          renderExplorer();
        }
      }))
    );
    return;
  }

  setHeader(
    "Step 1 of 5 • Department",
    `${section.label} — Select Department`,
    "Shuru karne ke liye apna department chunein."
  );
  renderNavCards(
    section.departments.map((dept) => ({
      tag: "Department",
      title: dept.name,
      subtitle: dept.description || `${dept.courses.length} Course(s)`,
      cta: "View Courses →",
      onClick: () => {
        state.departmentId = dept.id;
        renderExplorer();
      }
    }))
  );
}

function setHeader(badge, title, subtitle) {
  stepBadge.textContent = badge;
  stepTitle.textContent = title;
  stepSubtitle.textContent = subtitle;
}

function renderBreadcrumb(section, department, course, semester, subject) {
  const crumbs = [
    { label: "Home", action: () => goHome() },
    {
      label: section.label,
      action: () => {
        state.departmentId = null;
        state.courseId = null;
        state.semesterId = null;
        state.subjectId = null;
        renderExplorer();
      }
    }
  ];

  if (department) {
    crumbs.push({
      label: department.name,
      action: () => {
        state.courseId = null;
        state.semesterId = null;
        state.subjectId = null;
        renderExplorer();
      }
    });
  }
  if (course) {
    crumbs.push({
      label: course.name,
      action: () => {
        state.semesterId = null;
        state.subjectId = null;
        renderExplorer();
      }
    });
  }
  if (semester) {
    crumbs.push({
      label: semester.name,
      action: () => {
        state.subjectId = null;
        renderExplorer();
      }
    });
  }
  if (subject) {
    crumbs.push({ label: subject.name, action: null });
  }

  breadcrumbEl.innerHTML = "";
  crumbs.forEach((crumb, index) => {
    const isLast = index === crumbs.length - 1;
    if (isLast || !crumb.action) {
      const span = document.createElement("span");
      span.className = "crumb-current";
      span.textContent = crumb.label;
      breadcrumbEl.appendChild(span);
    } else {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "crumb-btn";
      btn.textContent = crumb.label;
      btn.addEventListener("click", crumb.action);
      breadcrumbEl.appendChild(btn);

      const sep = document.createElement("span");
      sep.textContent = "/";
      breadcrumbEl.appendChild(sep);
    }
  });
}

function renderNavCards(items) {
  cardsGrid.innerHTML = "";
  if (!items || items.length === 0) {
    cardsGrid.innerHTML = `<div class="empty-box">Abhi is category mein koi item add nahi kiya gaya hai.</div>`;
    return;
  }

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "nav-card fade-in";
    card.innerHTML = `
      <div>
        <span class="nav-card-tag">${item.tag}</span>
        <h3 style="margin-top: 10px;">${item.title}</h3>
        <p style="margin-top: 4px;">${item.subtitle}</p>
      </div>
      <span class="nav-card-footer">${item.cta}</span>
    `;
    card.addEventListener("click", item.onClick);
    cardsGrid.appendChild(card);
  });
}

function renderPdfCards(pdfs) {
  cardsGrid.innerHTML = "";
  if (!pdfs || pdfs.length === 0) {
    cardsGrid.innerHTML = `<div class="empty-box">Is subject ke liye PDFs jald hi upload ki jayengi.</div>`;
    return;
  }

  pdfs.forEach((pdf) => {
    const card = document.createElement("article");
    card.className = "pdf-card fade-in";
    card.innerHTML = `
      <div>
        <div class="pdf-meta-row">
          <span class="pdf-pill">${pdf.tag}</span>
        </div>
        <h3>${pdf.title}</h3>
        <p>${pdf.info}</p>
      </div>
      <div class="pdf-actions">
        <a class="btn-pdf btn-view" href="${pdf.viewUrl}" target="_blank" rel="noopener noreferrer">View PDF</a>
        <a class="btn-pdf btn-download" href="${pdf.downloadUrl}" target="_blank" rel="noopener noreferrer">Download</a>
      </div>
    `;
    cardsGrid.appendChild(card);
  });
}

document.querySelectorAll(".feature-card").forEach((card) => {
  card.addEventListener("click", () => {
    state.sectionKey = card.dataset.section;
    renderExplorer();
  });
});

quickSubjectSearch.addEventListener("input", renderQuickSearchResults);
homeBrandBtn.addEventListener("click", goHome);
navHomeBtn.addEventListener("click", goHome);
backBtn.addEventListener("click", goBack);