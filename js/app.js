// ISTQB CTFL Exam Practice - Application Controller

// ===== THEME MANAGEMENT =====
function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeIcon(next);
}

function updateThemeIcon(theme) {
    const sunIcon = document.getElementById('theme-icon-sun');
    const moonIcon = document.getElementById('theme-icon-moon');
    if (sunIcon && moonIcon) {
        sunIcon.style.display = theme === 'dark' ? 'block' : 'none';
        moonIcon.style.display = theme === 'dark' ? 'none' : 'block';
    }
}

const CHAPTER_COLORS = {
    1: "#2563eb",
    2: "#7c3aed",
    3: "#059669",
    4: "#d97706",
    5: "#dc2626",
    6: "#0891b2"
};

const appState = {
    currentScreen: "home",
    selectedExam: "A",
    selectedChapter: null,
    questions: [],
    currentQuestionIndex: 0,
    answers: {},
    startTime: null,
    endTime: null
};

function showScreen(screenName) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    document.getElementById("screen-" + screenName).classList.add("active");
    appState.currentScreen = screenName;
    window.scrollTo(0, 0);
}

function renderHome() {
    const grid = document.getElementById("chapter-grid");
    grid.innerHTML = "";
    const exam = appState.selectedExam;

    CHAPTERS.forEach(ch => {
        const count = getChapterQuestionCount(ch.id, exam);
        const color = CHAPTER_COLORS[ch.id];
        const card = document.createElement("div");
        card.className = "chapter-card";
        card.style.borderLeftColor = color;
        card.innerHTML = `
            <div class="chapter-card-header">
                <span class="chapter-number" style="background:${color}">Ch. ${ch.id}</span>
                <span class="chapter-duration">${ch.duration}</span>
            </div>
            <h3 class="chapter-title">${ch.title}</h3>
            <p class="chapter-question-count">${count} question${count !== 1 ? "s" : ""}</p>
            <button class="btn btn-primary btn-sm" data-chapter="${ch.id}">Start Quiz</button>
        `;
        grid.appendChild(card);
    });
}

function showConfirmation(chapterId) {
    const chapter = CHAPTERS.find(c => c.id === chapterId);
    const exam = appState.selectedExam;
    const count = getChapterQuestionCount(chapterId, exam);
    const color = CHAPTER_COLORS[chapterId];

    document.getElementById("confirm-badge").textContent = "Chapter " + chapterId;
    document.getElementById("confirm-badge").style.background = color;
    document.getElementById("confirm-title").textContent = chapter.title;
    document.getElementById("confirm-count").textContent = count;
    document.getElementById("confirm-points").textContent = count;

    const hasMultiSelect = getQuestionsByChapter(chapterId, exam).some(q => q.isMultiSelect);
    document.getElementById("confirm-multiselect-note").style.display = hasMultiSelect ? "block" : "none";

    appState.selectedChapter = chapterId;
    showScreen("confirm");
}

function startQuiz() {
    const questions = getQuestionsByChapter(appState.selectedChapter, appState.selectedExam);
    // Shuffle questions
    for (let i = questions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [questions[i], questions[j]] = [questions[j], questions[i]];
    }
    appState.questions = questions;
    appState.currentQuestionIndex = 0;
    appState.answers = {};
    appState.startTime = Date.now();
    appState.endTime = null;

    const chapter = CHAPTERS.find(c => c.id === appState.selectedChapter);
    document.getElementById("quiz-chapter-label").textContent = `Ch. ${appState.selectedChapter}: ${chapter.title}`;

    showScreen("quiz");
    renderQuestion();
}

function renderQuestion() {
    const q = appState.questions[appState.currentQuestionIndex];
    const total = appState.questions.length;
    const idx = appState.currentQuestionIndex;

    // Update progress
    document.getElementById("quiz-progress-text").textContent = `Question ${idx + 1} of ${total}`;
    document.getElementById("quiz-progress-fill").style.width = ((idx + 1) / total * 100) + "%";

    // Render question content
    const area = document.getElementById("quiz-question-area");
    area.innerHTML = renderQuestionHTML(q, appState.answers[q.id] || []);

    // Navigation buttons
    document.getElementById("btn-prev").style.display = idx === 0 ? "none" : "";
    if (idx === total - 1) {
        document.getElementById("btn-next").style.display = "none";
        document.getElementById("btn-finish").style.display = "";
    } else {
        document.getElementById("btn-next").style.display = "";
        document.getElementById("btn-finish").style.display = "none";
    }

    // Bind option click handlers
    bindOptionHandlers(q);
}

function bindOptionHandlers(question) {
    document.querySelectorAll(".option-row").forEach(row => {
        row.addEventListener("click", function () {
            const key = this.dataset.key;

            if (question.isMultiSelect) {
                const current = appState.answers[question.id] || [];
                const idx = current.indexOf(key);
                if (idx > -1) {
                    current.splice(idx, 1);
                } else {
                    if (current.length >= 2) {
                        // Flash a warning
                        const warning = document.querySelector(".multiselect-warning");
                        if (warning) {
                            warning.classList.add("show");
                            setTimeout(() => warning.classList.remove("show"), 1500);
                        }
                        return;
                    }
                    current.push(key);
                }
                appState.answers[question.id] = current;
            } else {
                appState.answers[question.id] = [key];
            }

            updateOptionStyles(question);
            updateNavButtons(question);
        });
    });
}

function updateOptionStyles(question) {
    const selected = appState.answers[question.id] || [];
    document.querySelectorAll(".option-row").forEach(row => {
        const key = row.dataset.key;
        const input = row.querySelector("input");
        if (selected.includes(key)) {
            row.classList.add("selected");
            if (input) input.checked = true;
        } else {
            row.classList.remove("selected");
            if (input) input.checked = false;
        }
    });
}

function updateNavButtons(question) {
    const selected = appState.answers[question.id] || [];
    const isLast = appState.currentQuestionIndex === appState.questions.length - 1;
    const requiredCount = question.isMultiSelect ? 2 : 1;
    const enabled = selected.length === requiredCount;

    if (isLast) {
        document.getElementById("btn-finish").disabled = !enabled;
    } else {
        document.getElementById("btn-next").disabled = !enabled;
    }
}

function goNext() {
    if (appState.currentQuestionIndex < appState.questions.length - 1) {
        appState.currentQuestionIndex++;
        renderQuestion();
    }
}

function goPrev() {
    if (appState.currentQuestionIndex > 0) {
        appState.currentQuestionIndex--;
        renderQuestion();
    }
}

function finishQuiz() {
    appState.endTime = Date.now();
    showResults();
}

function showResults() {
    const results = computeResults(appState.questions, appState.answers);
    renderResults(results, appState.questions, appState.answers, appState.selectedChapter);
    showScreen("results");
}

// Event listeners
document.addEventListener("DOMContentLoaded", function () {
    // Theme toggle
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
    updateThemeIcon(document.documentElement.getAttribute('data-theme'));

    // Listen for system theme changes (only when no saved preference)
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
        if (!localStorage.getItem('theme')) {
            const theme = e.matches ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', theme);
            updateThemeIcon(theme);
        }
    });

    renderHome();

    // Chapter card clicks
    document.getElementById("chapter-grid").addEventListener("click", function (e) {
        const btn = e.target.closest("[data-chapter]");
        if (btn) {
            showConfirmation(parseInt(btn.dataset.chapter));
        }
    });

    // Exam tab clicks
    document.getElementById("exam-tabs").addEventListener("click", function (e) {
        const btn = e.target.closest("[data-exam]");
        if (btn) {
            appState.selectedExam = btn.dataset.exam;
            document.querySelectorAll(".exam-tab").forEach(t => t.classList.remove("active"));
            btn.classList.add("active");
            const subtitle = appState.selectedExam === "All" ? "Exam Practice - All Samples" : "Exam Practice - Sample " + appState.selectedExam;
            document.getElementById("app-subtitle").textContent = subtitle;
            renderHome();
        }
    });

    // Confirmation back
    document.getElementById("confirm-back").addEventListener("click", function (e) {
        e.preventDefault();
        showScreen("home");
    });

    // Start quiz
    document.getElementById("btn-start-quiz").addEventListener("click", startQuiz);

    // Quiz navigation
    document.getElementById("btn-prev").addEventListener("click", goPrev);
    document.getElementById("btn-next").addEventListener("click", goNext);
    document.getElementById("btn-finish").addEventListener("click", finishQuiz);

    // Results actions
    document.getElementById("btn-retake").addEventListener("click", startQuiz);
    document.getElementById("btn-back-home").addEventListener("click", function () {
        showScreen("home");
    });

    // Keyboard navigation
    document.addEventListener("keydown", function (e) {
        if (appState.currentScreen !== "quiz") return;

        if (e.key === "ArrowRight" || e.key === "Enter") {
            const isLast = appState.currentQuestionIndex === appState.questions.length - 1;
            if (isLast) {
                const btn = document.getElementById("btn-finish");
                if (!btn.disabled) finishQuiz();
            } else {
                const btn = document.getElementById("btn-next");
                if (!btn.disabled) goNext();
            }
        } else if (e.key === "ArrowLeft") {
            goPrev();
        }
    });
});
