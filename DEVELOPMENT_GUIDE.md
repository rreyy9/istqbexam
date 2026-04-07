# ISTQB CTFL v4.0 Exam Practice - Development Guide

## Purpose

This document captures the development structure, process, and methodology used to build the exam practice web app. It serves as a repeatable playbook for adding new exam samples and understanding the existing features.

---

## Project Structure

```
ISTQB-CTFL-Exam/
├── Course Material/
│   └── ISTQB_CTFL_Syllabus_v4.0.1.pdf      # Source of truth for chapters
├── Exam/
│   ├── ISTQB_CTFL_v4.0_Sample-Exam-A-Questions_v1.7.pdf
│   ├── ISTQB_CTFL_v4.0_Sample-Exam-A-Answers_v1.7.pdf
│   ├── ISTQB_CTFL_v4.0_Sample-Exam-B-Questions_v1.7.pdf
│   ├── ISTQB_CTFL_v4.0_Sample-Exam-B-Answers_v1.7.pdf
│   ├── ISTQB_CTFL_v4.0_Sample-Exam-C-Answers_v1.6.pdf
│   ├── ISTQB_CTFL_v4.0_Sample-Exam-C-Questions_v1.6.pdf
│   ├── ISTQB_CTFL_v4.0_Sample-Exam-D-Answers_v1.5.pdf
│   └── ISTQB_CTFL_v4.0_Sample-Exam-D-Questions_v1.5.pdf
├── css/
│   └── styles.css          # Full responsive styling
├── js/
│   ├── data.js             # Shared infrastructure: chapters, LO mapping, answer encoding, helpers
│   ├── data-a.js           # Sample Exam A questions (66 questions)
│   ├── data-b.js           # Sample Exam B questions (40 questions)
│   ├── data-c.js           # Sample Exam C questions (40 questions)
│   ├── app.js              # Screen navigation, state management, events, custom exam builder
│   └── quiz.js             # Question rendering, scoring, results display
└── index.html              # Single-page app shell (5 screens)
```

---

## Syllabus Chapter Structure (v4.0.1)

The syllabus has 6 chapters. Every exam question targets a specific **Learning Objective (LO)** identified by its prefix:

| Chapter | Title | LO Prefix | Study Duration |
|---------|-------|-----------|----------------|
| 1 | Fundamentals of Testing | FL-1.x.x | 180 min |
| 2 | Testing Throughout the Software Development Lifecycle | FL-2.x.x | 130 min |
| 3 | Static Testing | FL-3.x.x | 80 min |
| 4 | Test Analysis and Design | FL-4.x.x | 390 min |
| 5 | Managing the Test Activities | FL-5.x.x | 335 min |
| 6 | Test Tools | FL-6.x.x | 20 min |

### Full Learning Objective to Section Mapping

This is the critical lookup used to assign every question to its chapter. The first digit after `FL-` is the chapter number.

| Learning Objective | Section | Section Title |
|--------------------|---------|---------------|
| FL-1.1.1 | 1.1.1 | Test Objectives |
| FL-1.1.2 | 1.1.2 | Testing and Debugging |
| FL-1.2.1 | 1.2.1 | Testing's Contributions to Success |
| FL-1.2.2 | 1.2.2 | Testing and Quality Assurance (QA) |
| FL-1.2.3 | 1.2.3 | Errors, Defects, Failures, and Root Causes |
| FL-1.3.1 | 1.3.1 | Testing Principles |
| FL-1.4.1 | 1.4.1 | Test Activities and Tasks |
| FL-1.4.2 | 1.4.2 | Test Process in Context |
| FL-1.4.3 | 1.4.3 | Testware |
| FL-1.4.4 | 1.4.4 | Traceability between the Test Basis and Testware |
| FL-1.4.5 | 1.4.5 | Roles in Testing |
| FL-1.5.1 | 1.5.1 | Generic Skills Required for Testing |
| FL-1.5.2 | 1.5.2 | Whole Team Approach |
| FL-1.5.3 | 1.5.3 | Independence of Testing |
| FL-2.1.1 | 2.1.1 | Impact of the SDLC on Testing |
| FL-2.1.2 | 2.1.2 | SDLC and Good Testing Practices |
| FL-2.1.3 | 2.1.3 | Testing as a Driver for Software Development |
| FL-2.1.4 | 2.1.4 | DevOps and Testing |
| FL-2.1.5 | 2.1.5 | Shift Left |
| FL-2.1.6 | 2.1.6 | Retrospectives and Process Improvement |
| FL-2.2.1 | 2.2.1 | Test Levels |
| FL-2.2.2 | 2.2.2 | Test Types |
| FL-2.2.3 | 2.2.3 | Confirmation Testing and Regression Testing |
| FL-2.3.1 | 2.3.1 | Triggers for Maintenance Testing |
| FL-3.1.1 | 3.1.1 | Work Products Examinable by Static Testing |
| FL-3.1.2 | 3.1.2 | Value of Static Testing |
| FL-3.1.3 | 3.1.3 | Differences between Static and Dynamic Testing |
| FL-3.2.1 | 3.2.1 | Benefits of Early and Frequent Stakeholder Feedback |
| FL-3.2.2 | 3.2.2 | Review Process Activities |
| FL-3.2.3 | 3.2.3 | Roles and Responsibilities in Reviews |
| FL-3.2.4 | 3.2.4 | Review Types |
| FL-3.2.5 | 3.2.5 | Success Factors for Reviews |
| FL-4.1.1 | 4.1.1 | Categories of Test Techniques |
| FL-4.2.1 | 4.2.1 | Equivalence Partitioning |
| FL-4.2.2 | 4.2.2 | Boundary Value Analysis |
| FL-4.2.3 | 4.2.3 | Decision Table Testing |
| FL-4.2.4 | 4.2.4 | State Transition Testing |
| FL-4.3.1 | 4.3.1 | Statement Testing and Statement Coverage |
| FL-4.3.2 | 4.3.2 | Branch Testing and Branch Coverage |
| FL-4.3.3 | 4.3.3 | The Value of White-box Testing |
| FL-4.4.1 | 4.4.1 | Error Guessing |
| FL-4.4.2 | 4.4.2 | Exploratory Testing |
| FL-4.4.3 | 4.4.3 | Checklist-Based Testing |
| FL-4.5.1 | 4.5.1 | Collaborative User Story Writing |
| FL-4.5.2 | 4.5.2 | Acceptance Criteria |
| FL-4.5.3 | 4.5.3 | Acceptance Test-driven Development (ATDD) |
| FL-5.1.1 | 5.1.1 | Purpose and Content of a Test Plan |
| FL-5.1.2 | 5.1.2 | Tester's Contribution to Iteration and Release Planning |
| FL-5.1.3 | 5.1.3 | Entry Criteria and Exit Criteria |
| FL-5.1.4 | 5.1.4 | Estimation Techniques |
| FL-5.1.5 | 5.1.5 | Test Case Prioritization |
| FL-5.1.6 | 5.1.6 | Test Pyramid |
| FL-5.1.7 | 5.1.7 | Testing Quadrants |
| FL-5.2.1 | 5.2.1 | Risk Definition and Risk Attributes |
| FL-5.2.2 | 5.2.2 | Project Risks and Product Risks |
| FL-5.2.3 | 5.2.3 | Product Risk Analysis |
| FL-5.2.4 | 5.2.4 | Product Risk Control |
| FL-5.3.1 | 5.3.1 | Metrics used in Testing |
| FL-5.3.2 | 5.3.2 | Purpose, Content and Audience for Test Reports |
| FL-5.3.3 | 5.3.3 | Communicating the Status of Testing |
| FL-5.4.1 | 5.4.1 | Configuration Management in Testing |
| FL-5.5.1 | 5.5.1 | Defect Reports |
| FL-6.1.1 | 6.1.1 | Tool Categories |
| FL-6.2.1 | 6.2.1 | Benefits and Risks of Test Automation |

---

## How to Map Questions to Chapters (Step-by-Step Process)

This is the exact process used for Exam Sample A and should be repeated for B, C, and D.

### Step 1: Extract the Answer Key Table

Open the **Answers PDF** (not the Questions PDF). Near the beginning (typically page 7) there is an **Answer Key** table. It looks like:

```
Question  Correct Answer  LO         K-Level  Points
1         c               FL-1.1.1   K1       1
2         a               FL-1.2.1   K2       1
...
```

And a separate **Appendix Answer Key** for additional questions (A1, A2, etc.).

**The LO column is the key.** The first digit after `FL-` tells you the chapter:
- `FL-1.x.x` = Chapter 1
- `FL-2.x.x` = Chapter 2
- `FL-3.x.x` = Chapter 3
- `FL-4.x.x` = Chapter 4
- `FL-5.x.x` = Chapter 5
- `FL-6.x.x` = Chapter 6

### Step 2: Build the Question-to-Chapter Map

For each question, record:
1. **Question ID** (Q1, Q2, ..., Q40, A1, A2, ...)
2. **Correct Answer** (a, b, c, d, or comma-separated for multi-select like "a,e")
3. **Learning Objective** (FL-X.Y.Z)
4. **Chapter** (first digit of the LO)
5. **K-Level** (K1, K2, or K3)
6. **Is Multi-Select** (yes if the question says "Select TWO options")

### Step 3: Identify Multi-Select Questions

Multi-select questions have:
- 5 options (a through e) instead of the usual 4
- The instruction reads "Select TWO options"
- The correct answer contains a comma (e.g., "a,e" or "b,c")

These are critical to flag because the UI renders checkboxes instead of radio buttons.

### Step 4: Identify Special Rendering Needs

Flag questions that need special HTML:
- **Tables**: Decision tables, test execution matrices, grade tables, planning poker tables
- **Scenario text**: Long scenario paragraphs before the question stem
- **Roman numeral lists**: Items (i, ii, iii...) in the stem with options referencing them
- **Images/Diagrams**: State transition diagrams (recreated as SVG)
- **Embedded documents**: Defect reports, test charters (rendered as styled blocks)

---

## Exam Sample A - Complete Mapping (Reference)

### Chapter 1: Fundamentals of Testing (14 questions)

| Question | LO | Answer | K-Level | Multi-Select | Special Rendering |
|----------|-----|--------|---------|--------------|-------------------|
| Q1 | FL-1.1.1 | c | K1 | No | - |
| Q2 | FL-1.2.1 | a | K2 | No | - |
| Q3 | FL-1.3.1 | a | K2 | No | Scenario |
| Q4 | FL-1.4.1 | b | K2 | No | Scenario |
| Q5 | FL-1.4.2 | b | K2 | No | Roman numeral list (i-v) |
| Q6 | FL-1.4.5 | a,e | K2 | Yes | 5 options |
| Q7 | FL-1.5.1 | b | K2 | No | Roman numeral list (i-v) |
| Q8 | FL-1.5.2 | d | K1 | No | - |
| A1 | FL-1.1.2 | a | K2 | No | - |
| A2 | FL-1.2.2 | d | K1 | No | - |
| A3 | FL-1.2.3 | d | K2 | No | Scenario |
| A4 | FL-1.4.3 | d | K2 | No | Table (test charter) |
| A5 | FL-1.4.4 | c | K2 | No | - |
| A6 | FL-1.5.3 | d | K2 | No | - |

### Chapter 2: Testing Throughout the SDLC (10 questions)

| Question | LO | Answer | K-Level | Multi-Select | Special Rendering |
|----------|-----|--------|---------|--------------|-------------------|
| Q9 | FL-2.1.2 | d | K1 | No | - |
| Q10 | FL-2.1.3 | c | K1 | No | - |
| Q11 | FL-2.1.5 | d | K2 | No | - |
| Q12 | FL-2.1.6 | c | K2 | No | - |
| Q13 | FL-2.2.1 | a | K2 | No | Matching list (1-4 to A-D) |
| Q14 | FL-2.2.3 | b | K2 | No | Table (execution history) + Scenario |
| A7 | FL-2.1.1 | b,c | K2 | Yes | 5 options |
| A8 | FL-2.1.4 | c | K2 | No | Roman numeral list (i-v) |
| A9 | FL-2.2.2 | b | K2 | No | Scenario |
| A10 | FL-2.3.1 | a | K2 | No | - |

### Chapter 3: Static Testing (8 questions)

| Question | LO | Answer | K-Level | Multi-Select | Special Rendering |
|----------|-----|--------|---------|--------------|-------------------|
| Q15 | FL-3.1.2 | a | K2 | No | - |
| Q16 | FL-3.2.1 | d | K1 | No | - |
| Q17 | FL-3.2.4 | b | K2 | No | Scenario (bulleted attributes) |
| Q18 | FL-3.2.5 | d | K1 | No | - |
| A11 | FL-3.1.1 | c | K1 | No | Roman numeral list (i-v) |
| A12 | FL-3.1.3 | d | K2 | No | Roman numeral list (i-v) |
| A13 | FL-3.2.2 | b | K2 | No | - |
| A14 | FL-3.2.3 | b | K1 | No | - |

### Chapter 4: Test Analysis and Design (15 questions)

| Question | LO | Answer | K-Level | Multi-Select | Special Rendering |
|----------|-----|--------|---------|--------------|-------------------|
| Q19 | FL-4.1.1 | c | K2 | No | - |
| Q20 | FL-4.2.1 | b | K3 | No | Scenario (long) |
| Q21 | FL-4.2.2 | a | K3 | No | Scenario + Table (grades) |
| Q22 | FL-4.2.3 | d | K3 | No | Scenario + Table (decision table) |
| Q23 | FL-4.2.4 | d | K3 | No | Scenario + SVG diagram |
| Q24 | FL-4.3.1 | a | K2 | No | - |
| Q25 | FL-4.3.3 | d | K2 | No | - |
| Q26 | FL-4.4.1 | a | K2 | No | - |
| Q27 | FL-4.4.2 | c | K2 | No | Scenario |
| Q28 | FL-4.5.2 | b | K2 | No | - |
| Q29 | FL-4.5.3 | a | K3 | No | Scenario (user story + acceptance criteria) |
| A15 | FL-4.2.2 | c | K3 | No | Scenario (wine storage rules) |
| A16 | FL-4.3.2 | d | K2 | No | - |
| A17 | FL-4.4.3 | c | K2 | No | Scenario |
| A18 | FL-4.5.1 | b | K2 | No | - |

### Chapter 5: Managing the Test Activities (17 questions)

| Question | LO | Answer | K-Level | Multi-Select | Special Rendering |
|----------|-----|--------|---------|--------------|-------------------|
| Q30 | FL-5.1.2 | c | K1 | No | - |
| Q31 | FL-5.1.3 | c,e | K2 | Yes | 5 options |
| Q32 | FL-5.1.4 | d | K3 | No | Scenario (3-point estimation) |
| Q33 | FL-5.1.5 | a | K3 | No | Scenario + Table (priorities) |
| Q34 | FL-5.1.7 | a | K2 | No | Matching list (1-4 to A-D) |
| Q35 | FL-5.2.4 | c | K2 | No | Scenario (risk analysis) |
| Q36 | FL-5.3.3 | d | K2 | No | - |
| Q37 | FL-5.4.1 | c | K2 | No | - |
| Q38 | FL-5.5.1 | c | K3 | No | Scenario + Embedded defect report |
| A19 | FL-5.1.1 | d | K2 | No | Scenario (test plan excerpt) |
| A20 | FL-5.1.4 | b | K3 | No | Scenario + Table (planning poker) |
| A21 | FL-5.1.6 | a | K1 | No | - |
| A22 | FL-5.2.1 | c | K1 | No | Scenario |
| A23 | FL-5.2.2 | a | K2 | No | Roman numeral list (i-v) |
| A24 | FL-5.2.3 | d | K2 | No | - |
| A25 | FL-5.3.1 | a,d | K1 | Yes | 5 options |
| A26 | FL-5.3.2 | b | K2 | No | - |

### Chapter 6: Test Tools (2 questions)

| Question | LO | Answer | K-Level | Multi-Select | Special Rendering |
|----------|-----|--------|---------|--------------|-------------------|
| Q39 | FL-6.1.1 | c | K2 | No | - |
| Q40 | FL-6.2.1 | b | K1 | No | - |

---

## Question Data Structure (in js/data.js)

Each question is a JavaScript object with this structure:

```javascript
{
    id: "Q1",                    // Question identifier
    chapter: 1,                  // Chapter number (derived from LO)
    exam: "A",                   // Exam sample letter ("A", "B", "C", etc.)
    lo: "FL-1.1.1",             // Learning Objective (from answer key)
    kLevel: "K1",               // Knowledge level
    points: 1,                  // Always 1
    isMultiSelect: false,       // true if "Select TWO options"

    scenario: null,             // Optional: scenario text before the stem
    stem: "Question text...",   // The actual question (may be absent if stemAfterTable/stemAfterList carries the question text)
    stemList: null,             // Optional: array of roman numeral items
    stemAfterList: null,        // Optional: question text after a list
    tableHtml: null,            // Optional: HTML string for embedded tables
    stemAfterTable: null,       // Optional: question text after a table

    options: [                  // 4 options (or 5 for multi-select)
        { key: "a", text: "Option text..." },
        { key: "b", text: "Option text..." },
        { key: "c", text: "Option text..." },
        { key: "d", text: "Option text..." }
    ],

    correctAnswer: "Kg==",      // XOR + Base64 encoded answer
    instruction: "Select ONE option.",

    explanation: {              // From the answer key justifications
        a: "Is not correct. ...",
        b: "Is correct. ...",
        c: "Is not correct. ...",
        d: "Is not correct. ..."
    }
}
```

---

## Answer Obfuscation

Answers are XOR-encrypted with a key then Base64-encoded so they are not human-readable in the source code.

**Encoding (use Python to pre-compute):**

```python
import base64

KEY = "ISTQB_CTFL_v4"

def encode_answer(answer):
    result = []
    for i, ch in enumerate(answer):
        result.append(chr(ord(ch) ^ ord(KEY[i % len(KEY)])))
    return base64.b64encode(''.join(result).encode('latin-1')).decode()

# Single answer
encode_answer("c")      # => "Kg=="

# Multi-select answer (comma-separated, sorted)
encode_answer("a,e")    # => "KH8x"
encode_answer("b,c")    # => "K383"
encode_answer("c,e")    # => "Kn8x"
encode_answer("a,d")    # => "KH8w"
```

**Decoding (in JavaScript at runtime):**

```javascript
const OBFUSCATION_KEY = "ISTQB_CTFL_v4";

function decodeAnswer(encoded) {
    const decoded = atob(encoded);
    let result = "";
    for (let i = 0; i < decoded.length; i++) {
        result += String.fromCharCode(
            decoded.charCodeAt(i) ^ OBFUSCATION_KEY.charCodeAt(i % OBFUSCATION_KEY.length)
        );
    }
    return result;
}
```

---

## Process for Adding New Exam Samples

Samples A, B, and C are already implemented. To add Sample D (or any future sample):

### 1. Extract Text from the PDFs

Use Python with `pdfplumber`:

```python
import pdfplumber

with pdfplumber.open("Exam/ISTQB_CTFL_v4.0_Sample-Exam-D-Questions_v1.5.pdf") as pdf:
    for page in pdf.pages:
        print(page.extract_text())
```

Do the same for the corresponding Answers PDF.

### 2. Extract the Answer Key Table

From the Answers PDF, find the Answer Key table (typically around page 7). Record every question's:
- Question number
- Correct answer letter(s)
- Learning Objective (FL-X.Y.Z)
- K-Level

### 3. Map Each Question to a Chapter

Use the LO prefix: `FL-X.Y.Z` means Chapter X.

### 4. Transcribe Questions into JavaScript Objects

For each question:
1. Copy the stem text
2. Copy any scenario text
3. Copy all option texts
4. Encode the correct answer using the Python script above
5. Copy the explanation/justification for each option from the Answers PDF
6. Flag multi-select questions (5 options, "Select TWO")
7. Create HTML tables for any embedded tables
8. Set the `exam` field to the sample letter (e.g., `"D"`)

### 5. Create a New Data File

Create `js/data-d.js` following the same pattern as `data-a.js`, `data-b.js`, `data-c.js`. Each file pushes its questions onto the shared `QUESTIONS` array:

```javascript
QUESTIONS.push(
    { id: "Q1", chapter: 1, exam: "D", lo: "FL-1.1.1", ... },
    { id: "Q2", chapter: 1, exam: "D", lo: "FL-1.2.1", ... },
    // ... all questions for this sample
);
```

### 6. Add the Script Tag to index.html

Add a single `<script>` tag in `index.html` alongside the other data files:

```html
<script src="js/data-d.js"></script>
```

**That's it.** No other code changes are needed. The app auto-discovers available exams:
- `getAvailableExams()` in `data.js` derives the list of exam letters from the `QUESTIONS` array
- The home screen exam tabs are dynamically generated and will include "Sample D"
- The Custom Exam Builder toggle buttons will include "D" for each chapter

---

## Known Pitfalls

### Questions Without a `stem` Property

Some questions place their question text entirely in `stemAfterTable` (or `stemAfterList`) and omit `stem`. This is valid for rendering during the quiz (since `formatText()` handles undefined), but any code that accesses `question.stem` directly (e.g., for preview text in results) must use a fallback chain:

```javascript
const stemText = question.stem || question.stemAfterTable || question.stemAfterList || question.scenario || "";
```

**Affected questions in Exam Sample A (7 total):**

| Question | Chapter | Text Field Used Instead |
|----------|---------|------------------------|
| Q14 | 2 | `stemAfterTable` |
| Q21 | 4 | `stemAfterTable` |
| Q22 | 4 | `stemAfterTable` |
| Q23 | 4 | `stemAfterTable` |
| Q33 | 5 | `stemAfterTable` |
| Q38 | 5 | `stemAfterTable` |
| A20 | 5 | `stemAfterTable` |

When adding new exam samples, watch for the same pattern: questions with a scenario + table + question text after the table, but no standalone stem.

---

## Verification Checklist

After adding a new exam sample, verify:

- [ ] Total question count per chapter matches expectations
- [ ] All multi-select questions render checkboxes (not radio buttons)
- [ ] Questions with tables render correctly
- [ ] Answer key is correct (test each question manually or auto-answer "a" for all and check score)
- [ ] Explanations display correctly in the results review
- [ ] Syllabus section references are correct for all incorrect answers
- [ ] Encoded answers decode to the expected values
- [ ] Questions without `stem` (using `stemAfterTable`/`stemAfterList` only) render correctly in results
- [ ] Full question content (scenario, stem, stemList, tableHtml, stemAfterTable, stemAfterList) displays correctly in the expandable results review for both correct and incorrect answers
- [ ] Answer options in results review are visually highlighted: green solid border for correctly selected, red solid border for incorrectly selected, green dashed border for correct but missed

---

## Architecture Notes

- **No backend required** - entirely static files, opens via `file://` or any HTTP server
- **Single-page app** - 5 screens toggled via CSS `display` property: Home, Builder, Confirmation, Quiz, Results
- **State** - quiz state is ephemeral (refreshing resets the quiz). Theme preference and custom exam chapter selections are persisted in localStorage.
- **Keyboard accessible** - Arrow keys for navigation, Enter to proceed
- **Responsive** - works on desktop (2-column grid) and mobile (single column)
- **Pass threshold** - 65% matching the real ISTQB exam
- **Scoring** - all-or-nothing for multi-select (must select both correct options, no partial credit)
- **Results review** - expandable question review shows the full question content (scenario, stem, lists, tables) and all answer options with visual highlighting indicating what the user selected vs. the correct answer. Applies to both correct and incorrect questions. Uses `renderReviewQuestionContent()` in `quiz.js`
- **Dynamic exam discovery** - `getAvailableExams()` in `data.js` derives the set of available exams from the QUESTIONS array at runtime, so adding a new `data-X.js` file automatically surfaces its exam in the UI

---

## Custom Exam Builder

The Custom Exam Builder lets users create a mixed exam by selecting which sample to use for each of the 6 chapters. For example: Ch.1 from Sample A, Ch.2 from Sample B, Ch.4 from Sample C, etc.

### How It Works

1. User clicks the "Custom" tab on the home screen
2. The builder screen (`screen-builder`) shows all 6 chapters, each with toggle buttons for every available exam (A, B, C, etc.)
3. Clicking a toggle updates `appState.customExamMap` (e.g., `{ 1: "A", 2: "B", 3: "A", 4: "C", 5: "B", 6: "C" }`) and saves it to localStorage
4. The question count per chapter and total update live
5. "Start Custom Exam" goes to confirmation, then to quiz with all selected questions shuffled together
6. The existing quiz engine and results screen work unchanged — `computeResults()` already handles multi-chapter questions via LO-based section grouping

### Key State

```javascript
appState.isCustomExam  // boolean - true when in custom exam mode
appState.customExamMap // object - maps chapter ID (1-6) to exam letter ("A", "B", "C", etc.)
```

### Key Functions (in app.js)

| Function | Purpose |
|----------|---------|
| `renderExamTabs()` | Dynamically generates exam tabs from `getAvailableExams()` + "Custom" tab |
| `showBuilder()` | Initializes customExamMap (from localStorage or defaults), renders builder screen |
| `renderBuilder()` | Generates the 6 chapter cards with exam toggle buttons |
| `showCustomConfirmation()` | Populates confirmation screen for custom exam |
| `startCustomQuiz()` | Assembles questions via `getCustomExamQuestions()`, shuffles, starts quiz |

### Key Functions (in data.js)

| Function | Purpose |
|----------|---------|
| `getAvailableExams()` | Returns sorted array of exam letters derived from QUESTIONS array |
| `getCustomExamQuestions(chapterExamMap)` | Assembles questions from multiple exams based on chapter-to-exam mapping |

### localStorage Keys

| Key | Purpose |
|-----|---------|
| `theme` | Dark/light mode preference |
| `customExamMap` | Saved custom exam chapter selections (JSON object) |
