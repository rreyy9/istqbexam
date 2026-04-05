// ISTQB CTFL Exam Practice - Quiz Engine

function renderQuestionHTML(question, selectedAnswers) {
    let html = '';

    // Multi-select banner
    if (question.isMultiSelect) {
        html += '<div class="multiselect-banner">Select TWO options</div>';
        html += '<div class="multiselect-warning">Maximum 2 selections allowed</div>';
    }

    // Question ID badge
    html += `<div class="question-id">${question.id} <span class="question-lo">${question.lo} | ${question.kLevel}</span></div>`;

    // Scenario
    if (question.scenario) {
        html += `<div class="question-scenario">${formatText(question.scenario)}</div>`;
    }

    // Stem
    html += `<div class="question-stem">${formatText(question.stem)}</div>`;

    // Stem list (roman numeral items)
    if (question.stemList) {
        html += '<div class="question-stem-list"><ol class="roman-list">';
        question.stemList.forEach(item => {
            if (item === "") {
                html += '<li class="list-separator"></li>';
            } else {
                html += `<li>${formatText(item)}</li>`;
            }
        });
        html += '</ol></div>';
    }

    // Table or diagram
    if (question.tableHtml) {
        html += `<div class="question-table-wrapper">${question.tableHtml}</div>`;
    }

    // Stem after table/list
    if (question.stemAfterTable) {
        html += `<div class="question-stem">${formatText(question.stemAfterTable)}</div>`;
    }
    if (question.stemAfterList) {
        html += `<div class="question-stem">${formatText(question.stemAfterList)}</div>`;
    }

    // Options
    html += '<div class="options-list">';
    question.options.forEach(opt => {
        const isSelected = selectedAnswers.includes(opt.key);
        const selectedClass = isSelected ? " selected" : "";
        const inputType = question.isMultiSelect ? "checkbox" : "radio";
        const checked = isSelected ? " checked" : "";

        html += `
            <div class="option-row${selectedClass}" data-key="${opt.key}">
                <span class="option-indicator">
                    <input type="${inputType}" name="q-${question.id}" ${checked} tabindex="-1">
                </span>
                <span class="option-key">${opt.key})</span>
                <span class="option-text">${formatText(opt.text)}</span>
            </div>
        `;
    });
    html += '</div>';

    // Instruction
    html += `<div class="question-instruction">${question.instruction}</div>`;

    return html;
}

function formatText(text) {
    if (!text) return "";
    return text
        .replace(/\n/g, "<br>")
        .replace(/\u2013/g, "&ndash;")
        .replace(/\u2019/g, "&rsquo;")
        .replace(/\u201c/g, "&ldquo;")
        .replace(/\u201d/g, "&rdquo;");
}

function computeResults(questions, answers) {
    let correct = 0;
    let total = questions.length;
    const questionResults = [];
    const sectionScores = {};

    questions.forEach(q => {
        const userAnswer = (answers[q.id] || []).sort().join(",");
        const correctAnswer = decodeAnswer(q.correctAnswer).split(",").sort().join(",");
        const isCorrect = userAnswer === correctAnswer;

        if (isCorrect) correct++;

        // Track section performance
        const loInfo = LO_SECTIONS[q.lo];
        const sectionKey = loInfo ? loInfo.parent : "unknown";
        if (!sectionScores[sectionKey]) {
            sectionScores[sectionKey] = {
                key: sectionKey,
                title: loInfo ? loInfo.parentTitle : "Unknown",
                correct: 0,
                total: 0
            };
        }
        sectionScores[sectionKey].total++;
        if (isCorrect) sectionScores[sectionKey].correct++;

        questionResults.push({
            question: q,
            userAnswer: answers[q.id] || [],
            correctAnswer: decodeAnswer(q.correctAnswer).split(","),
            isCorrect: isCorrect,
            loInfo: loInfo
        });
    });

    // Sort question results by exam then by original question ID
    questionResults.sort((a, b) => {
        const aExam = a.question.exam || "A";
        const bExam = b.question.exam || "A";
        if (aExam !== bExam) return aExam.localeCompare(bExam);
        const aNum = parseInt(a.question.id.replace(/[^0-9]/g, ""));
        const bNum = parseInt(b.question.id.replace(/[^0-9]/g, ""));
        const aIsAppendix = a.question.id.startsWith("A");
        const bIsAppendix = b.question.id.startsWith("A");
        if (aIsAppendix !== bIsAppendix) return aIsAppendix ? 1 : -1;
        return aNum - bNum;
    });

    return {
        correct,
        total,
        percentage: Math.round((correct / total) * 100),
        passed: (correct / total) >= 0.65,
        questionResults,
        sectionScores: Object.values(sectionScores).sort((a, b) => a.key.localeCompare(b.key))
    };
}

function renderResults(results, questions, answers, chapterId) {
    const color = CHAPTER_COLORS[chapterId];

    // Score ring
    const pct = results.percentage;
    const ring = document.getElementById("score-ring");
    const styles = getComputedStyle(document.documentElement);
    const passColor = styles.getPropertyValue('--success').trim();
    const failColor = styles.getPropertyValue('--error').trim();
    const borderColor = styles.getPropertyValue('--border').trim();
    ring.style.background = `conic-gradient(${results.passed ? passColor : failColor} ${pct * 3.6}deg, ${borderColor} ${pct * 3.6}deg)`;
    document.getElementById("score-percentage").textContent = pct + "%";

    // Score details
    document.getElementById("score-fraction").textContent = `${results.correct} out of ${results.total} correct`;

    const verdict = document.getElementById("score-verdict");
    if (results.passed) {
        verdict.textContent = "Passed";
        verdict.className = "score-verdict passed";
    } else {
        verdict.textContent = "Not yet passing";
        verdict.className = "score-verdict failed";
    }

    // Score card styling
    document.getElementById("score-card").className = "score-card " + (results.passed ? "passed" : "failed");

    // Section breakdown
    const sectionList = document.getElementById("section-breakdown-list");
    sectionList.innerHTML = "";
    results.sectionScores.forEach(sec => {
        const secPct = sec.total > 0 ? Math.round((sec.correct / sec.total) * 100) : 0;
        const needsReview = secPct < 65;
        const div = document.createElement("div");
        div.className = "section-row" + (needsReview ? " needs-review" : "");
        div.innerHTML = `
            <div class="section-info">
                <span class="section-id">${sec.key}</span>
                <span class="section-title">${sec.title}</span>
            </div>
            <div class="section-score">
                <span class="section-fraction">${sec.correct}/${sec.total}</span>
                <span class="section-pct">${secPct}%</span>
                <div class="section-bar"><div class="section-bar-fill" style="width:${secPct}%;background:var(--${secPct >= 65 ? 'success' : 'error'})"></div></div>
                ${needsReview ? '<span class="review-flag">Needs Review</span>' : ''}
            </div>
        `;
        sectionList.appendChild(div);
    });

    // Question review
    const reviewList = document.getElementById("question-review-list");
    reviewList.innerHTML = "";
    results.questionResults.forEach(r => {
        const div = document.createElement("div");
        div.className = "review-item " + (r.isCorrect ? "correct" : "incorrect");

        const userAns = r.userAnswer.join(", ");
        const correctAns = r.correctAnswer.join(", ");
        const stemText = r.question.stem || r.question.stemAfterTable || r.question.stemAfterList || r.question.scenario || "";
        const stemPreview = stemText.length > 100
            ? stemText.substring(0, 100) + "..."
            : stemText;

        const questionContentHtml = renderReviewQuestionContent(r.question, r.userAnswer, r.correctAnswer);

        const answersHtml = `
            <div class="review-answers">
                <span class="your-answer">Your answer: <strong>${userAns || "none"}</strong></span>
                <span class="correct-answer">Correct answer: <strong>${correctAns}</strong></span>
            </div>
        `;

        let referenceHtml = "";
        if (!r.isCorrect) {
            referenceHtml = `
                <div class="review-reference">
                    Review: Section ${r.loInfo.section} &ndash; ${r.loInfo.title}<br>
                    <span class="review-chapter">Chapter ${r.loInfo.chapter}: ${CHAPTERS.find(c => c.id === r.loInfo.chapter).title}</span>
                </div>
            `;
        }

        div.innerHTML = `
            <div class="review-header" onclick="this.parentElement.classList.toggle('expanded')">
                <span class="review-icon">${r.isCorrect ? "&#10003;" : "&#10007;"}</span>
                <span class="review-qid">${r.question.id}</span>
                <span class="review-stem">${formatText(stemPreview)}</span>
                <span class="review-toggle">&#9660;</span>
            </div>
            <div class="review-detail">
                ${questionContentHtml}
                ${answersHtml}
                ${referenceHtml}
                <div class="review-explanation">
                    ${renderExplanation(r.question)}
                </div>
            </div>
        `;
        reviewList.appendChild(div);
    });
}

function renderExplanation(question) {
    let html = '<div class="explanation-list">';
    const correctKeys = decodeAnswer(question.correctAnswer).split(",");

    question.options.forEach(opt => {
        const isCorrect = correctKeys.includes(opt.key);
        const expl = question.explanation[opt.key] || "";
        html += `
            <div class="explanation-item ${isCorrect ? 'correct-option' : 'wrong-option'}">
                <strong>${opt.key})</strong> ${formatText(expl)}
            </div>
        `;
    });
    html += '</div>';
    return html;
}

function renderReviewQuestionContent(question, userAnswer, correctAnswer) {
    let html = '<div class="review-question-content">';

    // Multi-select banner
    if (question.isMultiSelect) {
        html += '<div class="multiselect-banner">Select TWO options</div>';
    }

    // Scenario
    if (question.scenario) {
        html += `<div class="question-scenario">${formatText(question.scenario)}</div>`;
    }

    // Stem
    if (question.stem) {
        html += `<div class="question-stem">${formatText(question.stem)}</div>`;
    }

    // Stem list (roman numeral items)
    if (question.stemList) {
        html += '<div class="question-stem-list"><ol class="roman-list">';
        question.stemList.forEach(item => {
            if (item === "") {
                html += '<li class="list-separator"></li>';
            } else {
                html += `<li>${formatText(item)}</li>`;
            }
        });
        html += '</ol></div>';
    }

    // Table or diagram
    if (question.tableHtml) {
        html += `<div class="question-table-wrapper">${question.tableHtml}</div>`;
    }

    // Stem after table/list
    if (question.stemAfterTable) {
        html += `<div class="question-stem">${formatText(question.stemAfterTable)}</div>`;
    }
    if (question.stemAfterList) {
        html += `<div class="question-stem">${formatText(question.stemAfterList)}</div>`;
    }

    // Options with highlighting
    html += '<div class="review-options-list">';
    question.options.forEach(opt => {
        const isUserSelected = userAnswer.includes(opt.key);
        const isCorrectOption = correctAnswer.includes(opt.key);

        let stateClass = '';
        let icon = '';
        if (isUserSelected && isCorrectOption) {
            stateClass = 'user-selected is-correct';
            icon = '&#10003;';
        } else if (isUserSelected && !isCorrectOption) {
            stateClass = 'user-selected';
            icon = '&#10007;';
        } else if (isCorrectOption) {
            stateClass = 'is-correct';
            icon = '&#10003;';
        }

        html += `
            <div class="review-option-row ${stateClass}">
                <span class="review-option-status">${icon}</span>
                <span class="option-key">${opt.key})</span>
                <span class="option-text">${formatText(opt.text)}</span>
            </div>
        `;
    });
    html += '</div>';

    html += '</div>';
    return html;
}
