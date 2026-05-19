/* ==========================================================================
   STATE MANAGEMENT & DEFAULT DATA
   ========================================================================== */

// Default data used on first load or when user resets app
const defaultProfile = {
    name: "Олександр Сочка",
    group: "КН-33",
    course: "3 курс",
    bio: "Захоплююся фронтенд-розробкою, вебдизайном та створенням сучасних інтерактивних інтерфейсів. Прагну створювати сайти, які поєднують у собі високу функціональність та вишуканий дизайн.",
    avatar: "avatar.png"
};

const defaultSubjects = [
    { id: "sub-1", name: "Вебдизайн та юзабіліті", category: "Вебдизайн", level: "Професіонал" },
    { id: "sub-2", name: "Розробка вебзастосунків на JS", category: "Програмування", level: "Професіонал" },
    { id: "sub-3", name: "Бази даних та СУБД", category: "Бази даних", level: "Середній" },
    { id: "sub-4", name: "Іноземна мова за професійним спрямуванням", category: "М'які навички", level: "Професіонал" },
    { id: "sub-5", name: "Об'єктно-орієнтоване програмування", category: "Програмування", level: "Середній" }
];

const defaultGrades = [
    { id: "grd-1", subject: "Вебдизайн та юзабіліті", score: 100 },
    { id: "grd-2", subject: "Розробка вебзастосунків на JS", score: 98 },
    { id: "grd-3", subject: "Бази даних та СУБД", score: 86 },
    { id: "grd-4", subject: "Іноземна мова за спрямуванням", score: 95 },
    { id: "grd-5", subject: "Об'єктно-орієнтоване програмування", score: 92 }
];

// App State
let state = {
    profile: { ...defaultProfile },
    subjects: [...defaultSubjects],
    grades: [...defaultGrades],
    theme: "dark"
};

// Search & Sort filters (Not stored in localStorage, only in runtime)
let subjectSearchQuery = "";
let gradeSearchQuery = "";
let subjectSortDirection = ""; // "asc" or "desc"

/* ==========================================================================
   INITIALIZATION & DATA LOADING
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    loadDataFromStorage();
    initTheme();
    initDOMReferences();
    bindEvents();
    renderAll();
});

// Load data from localStorage
function loadDataFromStorage() {
    try {
        const savedProfile = localStorage.getItem("edu_profile");
        const savedSubjects = localStorage.getItem("edu_subjects");
        const savedGrades = localStorage.getItem("edu_grades");
        const savedTheme = localStorage.getItem("edu_theme");

        if (savedProfile) state.profile = JSON.parse(savedProfile);
        if (savedSubjects) state.subjects = JSON.parse(savedSubjects);
        if (savedGrades) state.grades = JSON.parse(savedGrades);
        if (savedTheme) state.theme = savedTheme;
    } catch (e) {
        console.error("Помилка завантаження даних з localStorage:", e);
        showToast("Помилка завантаження даних!", "error");
    }
}

// Save state to localStorage
function saveStateToStorage(key) {
    try {
        if (!key || key === "profile") localStorage.setItem("edu_profile", JSON.stringify(state.profile));
        if (!key || key === "subjects") localStorage.setItem("edu_subjects", JSON.stringify(state.subjects));
        if (!key || key === "grades") localStorage.setItem("edu_grades", JSON.stringify(state.grades));
        if (!key || key === "theme") localStorage.setItem("edu_theme", state.theme);
    } catch (e) {
        console.error("Помилка збереження даних у localStorage:", e);
        showToast("Помилка збереження даних!", "error");
    }
}

/* ==========================================================================
   THEME SETUP
   ========================================================================== */
function initTheme() {
    const htmlElement = document.documentElement;
    htmlElement.setAttribute("data-theme", state.theme);
}

function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    
    // Update button visual
    const themeText = document.querySelector(".theme-text");
    if (themeText) {
        themeText.textContent = state.theme === "dark" ? "Темна тема" : "Світла тема";
    }
    
    saveStateToStorage("theme");
    showToast(`Встановлено ${state.theme === "dark" ? "темну" : "світлу"} тему!`);
}

/* ==========================================================================
   DOM ELEMENTS & EVENTS
   ========================================================================== */
let dom = {};

function initDOMReferences() {
    dom = {
        // Theme
        themeToggleBtn: document.getElementById("theme-toggle-btn"),
        themeText: document.querySelector(".theme-text"),
        
        // Profile View Mode
        profileViewMode: document.getElementById("profile-view-mode"),
        viewName: document.getElementById("view-name"),
        viewGroup: document.getElementById("view-group"),
        viewCourse: document.getElementById("view-course"),
        viewBio: document.getElementById("view-bio"),
        editProfileBtn: document.getElementById("edit-profile-btn"),
        profileImg: document.getElementById("profile-img"),
        avatarUpload: document.getElementById("avatar-upload"),
        
        // Profile Edit Mode
        profileEditMode: document.getElementById("profile-edit-mode"),
        editName: document.getElementById("edit-name"),
        editGroup: document.getElementById("edit-group"),
        editCourse: document.getElementById("edit-course"),
        editBio: document.getElementById("edit-bio"),
        cancelProfileBtn: document.getElementById("cancel-profile-btn"),
        
        // Stats
        gpaProgressBar: document.getElementById("gpa-progress-bar"),
        gpaText: document.getElementById("gpa-text"),
        gpaStatusBadge: document.getElementById("gpa-status-badge"),
        statSubjectsCount: document.getElementById("stat-subjects-count"),
        statGradesCount: document.getElementById("stat-grades-count"),
        
        // Favorite Subjects List & Form
        addSubjectForm: document.getElementById("add-subject-form"),
        subjectNameInput: document.getElementById("subject-name-input"),
        subjectCategorySelect: document.getElementById("subject-category-select"),
        subjectLevelSelect: document.getElementById("subject-level-select"),
        searchSubjectInput: document.getElementById("search-subject-input"),
        clearSearchBtn: document.getElementById("clear-search-btn"),
        sortAscBtn: document.getElementById("sort-asc-btn"),
        sortDescBtn: document.getElementById("sort-desc-btn"),
        subjectsList: document.getElementById("subjects-list"),
        subjectsEmptyState: document.getElementById("subjects-empty-state"),
        subjectsBadgeCount: document.getElementById("subjects-badge-count"),
        
        // Academic Grades List & Form
        addGradeForm: document.getElementById("add-grade-form"),
        gradeSubjectInput: document.getElementById("grade-subject-input"),
        gradeScoreInput: document.getElementById("grade-score-input"),
        searchGradeInput: document.getElementById("search-grade-input"),
        gradesList: document.getElementById("grades-list"),
        gradesEmptyState: document.getElementById("grades-empty-state"),
        gradesBadgeCount: document.getElementById("grades-badge-count"),
        
        // Global Reset
        resetAppBtn: document.getElementById("reset-app-btn"),
        
        // Toast Notification
        toast: document.getElementById("toast-notification"),
        toastMessage: document.getElementById("toast-message")
    };
    
    // Update theme toggle button label dynamically on init
    if (dom.themeText) {
        dom.themeText.textContent = state.theme === "dark" ? "Темна тема" : "Світла тема";
    }
}

function bindEvents() {
    // Theme toggle
    dom.themeToggleBtn.addEventListener("click", toggleTheme);
    
    // Profile Actions
    dom.editProfileBtn.addEventListener("click", enterProfileEditMode);
    dom.profileEditMode.addEventListener("submit", saveProfileChanges);
    dom.cancelProfileBtn.addEventListener("click", cancelProfileEdit);
    dom.avatarUpload.addEventListener("change", handleAvatarUpload);
    
    // Favorite Subjects actions
    dom.addSubjectForm.addEventListener("submit", handleAddSubject);
    dom.searchSubjectInput.addEventListener("input", handleSubjectSearch);
    dom.clearSearchBtn.addEventListener("click", handleClearSubjectSearch);
    dom.sortAscBtn.addEventListener("click", () => handleSubjectSort("asc"));
    dom.sortDescBtn.addEventListener("click", () => handleSubjectSort("desc"));
    
    // Grades actions
    dom.addGradeForm.addEventListener("submit", handleAddGrade);
    dom.searchGradeInput.addEventListener("input", handleGradeSearch);
    
    // Reset Button
    dom.resetAppBtn.addEventListener("click", handleResetApp);
}

/* ==========================================================================
   RENDER & VISUALIZATION LOGIC
   ========================================================================== */

function renderAll() {
    renderProfile();
    renderStats();
    renderSubjectsList();
    renderGradesList();
}

// Render student profile section
function renderProfile() {
    dom.viewName.textContent = state.profile.name;
    dom.viewGroup.innerHTML = `<i class="fa-solid fa-users"></i> Група ${state.profile.group}`;
    dom.viewCourse.innerHTML = `<i class="fa-solid fa-calendar-days"></i> ${state.profile.course}`;
    dom.viewBio.textContent = state.profile.bio;
    dom.profileImg.src = state.profile.avatar;
}

// Render dynamic statistical data (circular GPA indicator and counts)
function renderStats() {
    // 1. Update subjects and grades counter badges
    dom.statSubjectsCount.textContent = state.subjects.length;
    dom.subjectsBadgeCount.textContent = state.subjects.length;
    
    dom.statGradesCount.textContent = state.grades.length;
    dom.gradesBadgeCount.textContent = state.grades.length;
    
    // 2. GPA calculation
    if (state.grades.length === 0) {
        dom.gpaText.textContent = "0.0";
        dom.gpaStatusBadge.textContent = "Рейтинг: Немає оцінок";
        dom.gpaStatusBadge.className = "gpa-status-badge";
        updateRadialProgress(0);
        return;
    }
    
    const sum = state.grades.reduce((acc, curr) => acc + curr.score, 0);
    const average = sum / state.grades.length;
    const gpaFormatted = average.toFixed(1);
    dom.gpaText.textContent = gpaFormatted;
    
    // Determine rating badge status based on average grade
    let ratingStatusClass = "";
    let ratingStatusText = "";
    
    if (average >= 90) {
        ratingStatusText = "Відмінно 🌟";
        ratingStatusClass = "score-excellent";
    } else if (average >= 75) {
        ratingStatusText = "Добре 👍";
        ratingStatusClass = "score-good";
    } else if (average >= 60) {
        ratingStatusText = "Задовільно 👌";
        ratingStatusClass = "score-satisfactory";
    } else {
        ratingStatusText = "Незадовільно ⚠️";
        ratingStatusClass = "score-poor";
    }
    
    dom.gpaStatusBadge.textContent = `Рейтинг: ${ratingStatusText} (${gpaFormatted})`;
    dom.gpaStatusBadge.className = `gpa-status-badge badge ${ratingStatusClass}`;
    
    // Update SVG circle path
    updateRadialProgress(average);
}

// Update the radial SVG progress stroke offset
function updateRadialProgress(score) {
    const radius = 40;
    const circumference = 2 * Math.PI * radius; // 251.2
    
    // Score is 0-100, calculate matching dashoffset
    const offset = circumference - (score / 100) * circumference;
    dom.gpaProgressBar.style.strokeDashoffset = offset;
    
    // Color indicator smoothly based on score
    if (score >= 90) {
        dom.gpaProgressBar.style.stroke = "var(--secondary)"; // emerald
    } else if (score >= 75) {
        dom.gpaProgressBar.style.stroke = "var(--color-programming)"; // blue
    } else if (score >= 60) {
        dom.gpaProgressBar.style.stroke = "var(--color-softskills)"; // amber
    } else {
        dom.gpaProgressBar.style.stroke = "var(--accent)"; // rose
    }
}

// Render dynamic favorite subjects list
function renderSubjectsList() {
    dom.subjectsList.innerHTML = "";
    
    // Apply search filter
    let filtered = state.subjects.filter(sub => 
        sub.name.toLowerCase().includes(subjectSearchQuery.toLowerCase()) ||
        sub.category.toLowerCase().includes(subjectSearchQuery.toLowerCase())
    );
    
    // Apply alphabetical sorting if active
    if (subjectSortDirection === "asc") {
        filtered.sort((a, b) => a.name.localeCompare(b.name, 'uk', { sensitivity: 'base' }));
    } else if (subjectSortDirection === "desc") {
        filtered.sort((a, b) => b.name.localeCompare(a.name, 'uk', { sensitivity: 'base' }));
    }
    
    // Toggle Empty State
    if (filtered.length === 0) {
        dom.subjectsEmptyState.classList.remove("hidden");
    } else {
        dom.subjectsEmptyState.classList.add("hidden");
    }
    
    // Generate list item markup
    filtered.forEach(sub => {
        const li = document.createElement("li");
        li.className = "list-item";
        li.id = `item-${sub.id}`;
        
        let categoryClass = "";
        switch(sub.category) {
            case "Програмування": categoryClass = "tag-cat-programming"; break;
            case "Вебдизайн": categoryClass = "tag-cat-webdesign"; break;
            case "Бази даних": categoryClass = "tag-cat-database"; break;
            case "М'які навички": categoryClass = "tag-cat-softskills"; break;
            default: categoryClass = "tag-cat-other";
        }
        
        li.innerHTML = `
            <div class="list-item-main">
                <span class="list-item-title">${sub.name}</span>
                <div class="list-item-tags">
                    <span class="tag-category ${categoryClass}">${sub.category}</span>
                    <span class="tag-level">${sub.level}</span>
                </div>
            </div>
            <div class="list-item-actions">
                <button class="delete-item-btn" onclick="deleteSubject('${sub.id}')" title="Видалити предмет">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `;
        dom.subjectsList.appendChild(li);
    });
}

// Render dynamic graded disciplines list
function renderGradesList() {
    dom.gradesList.innerHTML = "";
    
    // Apply search filter
    let filtered = state.grades.filter(grd => 
        grd.subject.toLowerCase().includes(gradeSearchQuery.toLowerCase())
    );
    
    // Sort scores descending (highest grades first)
    filtered.sort((a, b) => b.score - a.score);
    
    // Toggle Empty State
    if (filtered.length === 0) {
        dom.gradesEmptyState.classList.remove("hidden");
    } else {
        dom.gradesEmptyState.classList.add("hidden");
    }
    
    // Generate grade items markup
    filtered.forEach(grd => {
        const li = document.createElement("li");
        li.className = "list-item";
        li.id = `grade-${grd.id}`;
        
        let scoreClass = "";
        if (grd.score >= 90) scoreClass = "score-excellent";
        else if (grd.score >= 75) scoreClass = "score-good";
        else if (grd.score >= 60) scoreClass = "score-satisfactory";
        else scoreClass = "score-poor";
        
        li.innerHTML = `
            <div class="list-item-main">
                <span class="list-item-title">${grd.subject}</span>
                <div class="list-item-tags">
                    <span class="tag-level">Академічна дисципліна</span>
                </div>
            </div>
            <div class="list-item-actions">
                <span class="grade-score-pill ${scoreClass}">${grd.score}</span>
                <button class="delete-item-btn" onclick="deleteGrade('${grd.id}')" title="Видалити оцінку">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `;
        dom.gradesList.appendChild(li);
    });
}

/* ==========================================================================
   CONTROLLER ACTIONS & HANDLERS
   ========================================================================== */

// Profile - switch view to editing form
function enterProfileEditMode() {
    dom.editName.value = state.profile.name;
    dom.editGroup.value = state.profile.group;
    dom.editCourse.value = state.profile.course;
    dom.editBio.value = state.profile.bio;
    
    dom.profileViewMode.classList.add("hidden");
    dom.profileEditMode.classList.remove("hidden");
}

// Profile - cancel edit mode
function cancelProfileEdit() {
    dom.profileEditMode.classList.add("hidden");
    dom.profileViewMode.classList.remove("hidden");
}

// Profile - save details to state & Storage
function saveProfileChanges(e) {
    e.preventDefault();
    
    state.profile.name = dom.editName.value.trim();
    state.profile.group = dom.editGroup.value.trim();
    state.profile.course = dom.editCourse.value;
    state.profile.bio = dom.editBio.value.trim();
    
    saveStateToStorage("profile");
    renderProfile();
    cancelProfileEdit();
    showToast("Профіль успішно оновлено!");
}

// Profile - upload new profile picture
function handleAvatarUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    // Check file size (< 2MB)
    if (file.size > 2 * 1024 * 1024) {
        showToast("Розмір файлу не повинен перевищувати 2MB!", "error");
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(event) {
        state.profile.avatar = event.target.result;
        saveStateToStorage("profile");
        renderProfile();
        showToast("Фото профілю оновлено!");
    };
    reader.readAsDataURL(file);
}

// Subjects - Add new
function handleAddSubject(e) {
    e.preventDefault();
    
    const name = dom.subjectNameInput.value.trim();
    const category = dom.subjectCategorySelect.value;
    const level = dom.subjectLevelSelect.value;
    
    if (!name || !category || !level) {
        showToast("Заповніть усі поля форми!", "error");
        return;
    }
    
    const newSubject = {
        id: "sub-" + Date.now(),
        name,
        category,
        level
    };
    
    state.subjects.unshift(newSubject); // Insert at beginning for immediate visibility
    saveStateToStorage("subjects");
    
    // Clear inputs and reset selects
    dom.subjectNameInput.value = "";
    dom.subjectCategorySelect.value = "";
    dom.subjectLevelSelect.value = "";
    
    renderSubjectsList();
    renderStats();
    showToast(`Предмет "${name}" успішно додано!`);
}

// Subjects - Search dynamic query
function handleSubjectSearch(e) {
    subjectSearchQuery = e.target.value.trim();
    
    // Toggle close button inside search field
    if (subjectSearchQuery) {
        dom.clearSearchBtn.classList.remove("hidden");
    } else {
        dom.clearSearchBtn.classList.add("hidden");
    }
    
    renderSubjectsList();
}

function handleClearSubjectSearch() {
    dom.searchSubjectInput.value = "";
    subjectSearchQuery = "";
    dom.clearSearchBtn.classList.add("hidden");
    renderSubjectsList();
}

// Subjects - Sort lists alphabetically
function handleSubjectSort(direction) {
    subjectSortDirection = direction;
    
    // Change buttons active styling states
    if (direction === "asc") {
        dom.sortAscBtn.classList.add("btn-primary");
        dom.sortDescBtn.classList.remove("btn-primary");
    } else {
        dom.sortDescBtn.classList.add("btn-primary");
        dom.sortAscBtn.classList.remove("btn-primary");
    }
    
    renderSubjectsList();
    showToast(`Сортування: від ${direction === "asc" ? "А до Я" : "Я до А"}`);
}

// Subjects - Delete (global binding helper)
window.deleteSubject = function(id) {
    const element = document.getElementById(`item-${id}`);
    if (element) {
        element.classList.add("fade-out"); // Smooth collapse CSS animation
        
        // Wait for animation to finish then delete
        setTimeout(() => {
            const subject = state.subjects.find(s => s.id === id);
            const name = subject ? subject.name : "";
            
            state.subjects = state.subjects.filter(s => s.id !== id);
            saveStateToStorage("subjects");
            renderSubjectsList();
            renderStats();
            
            if (name) showToast(`Предмет "${name}" видалено.`);
        }, 250);
    }
};

// Grades - Add new discipline score
function handleAddGrade(e) {
    e.preventDefault();
    
    const subject = dom.gradeSubjectInput.value.trim();
    const score = parseInt(dom.gradeScoreInput.value);
    
    if (!subject || isNaN(score) || score < 0 || score > 100) {
        showToast("Введіть коректні дані та оцінку від 0 до 100!", "error");
        return;
    }
    
    const newGrade = {
        id: "grd-" + Date.now(),
        subject,
        score
    };
    
    state.grades.unshift(newGrade);
    saveStateToStorage("grades");
    
    // Clear inputs
    dom.gradeSubjectInput.value = "";
    dom.gradeScoreInput.value = "";
    
    renderGradesList();
    renderStats();
    showToast(`Оцінку з дисципліни "${subject}" додано!`);
}

// Grades - Search dynamic query
function handleGradeSearch(e) {
    gradeSearchQuery = e.target.value.trim();
    renderGradesList();
}

// Grades - Delete score
window.deleteGrade = function(id) {
    const element = document.getElementById(`grade-${id}`);
    if (element) {
        element.classList.add("fade-out");
        
        setTimeout(() => {
            const grade = state.grades.find(g => g.id === id);
            const subject = grade ? grade.subject : "";
            
            state.grades = state.grades.filter(g => g.id !== id);
            saveStateToStorage("grades");
            renderGradesList();
            renderStats();
            
            if (subject) showToast(`Дисципліну "${subject}" видалено зі списку.`);
        }, 250);
    }
};

// Reset Application to factory defaults
function handleResetApp() {
    if (confirm("Ви дійсно бажаєте скинути всі внесені дані профілю, предметів та оцінок до початкових?")) {
        localStorage.clear();
        state = {
            profile: { ...defaultProfile },
            subjects: [...defaultSubjects],
            grades: [...defaultGrades],
            theme: "dark"
        };
        saveStateToStorage();
        initTheme();
        renderAll();
        showToast("Дані застосунку успішно скинуто!", "info");
        
        // Reload page to refresh upload handles
        setTimeout(() => {
            window.location.reload();
        }, 800);
    }
}

/* ==========================================================================
   TOAST NOTIFICATION TRIGGER
   ========================================================================== */
let toastTimeout;

function showToast(message, type = "success") {
    // Stop any running timers
    clearTimeout(toastTimeout);
    
    dom.toastMessage.textContent = message;
    
    // Dynamic styling check
    const toastIcon = dom.toast.querySelector(".toast-icon");
    if (type === "error") {
        dom.toast.style.borderColor = "var(--accent)";
        toastIcon.className = "fa-solid fa-triangle-exclamation toast-icon text-danger";
    } else if (type === "info") {
        dom.toast.style.borderColor = "var(--primary)";
        toastIcon.className = "fa-solid fa-circle-info toast-icon text-primary";
    } else {
        dom.toast.style.borderColor = "var(--secondary)";
        toastIcon.className = "fa-solid fa-circle-check toast-icon";
    }
    
    // Reveal toast with smooth transition
    dom.toast.classList.remove("hidden");
    dom.toast.style.transform = "translateY(0) scale(1)";
    dom.toast.style.opacity = "1";
    
    // Dismiss after 3 seconds
    toastTimeout = setTimeout(() => {
        dom.toast.style.transform = "translateY(20px) scale(0.9)";
        dom.toast.style.opacity = "0";
        setTimeout(() => {
            dom.toast.classList.add("hidden");
        }, 300);
    }, 3000);
}
