// ISTQB CTFL v4.0 Exam Practice - Shared Data Infrastructure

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

const CHAPTERS = [
    {
        id: 1,
        title: "Fundamentals of Testing",
        duration: "180 min",
        sections: [
            { id: "1.1", title: "What is Testing?", subsections: ["1.1.1 Test Objectives", "1.1.2 Testing and Debugging"] },
            { id: "1.2", title: "Why is Testing Necessary?", subsections: ["1.2.1 Testing\u2019s Contributions to Success", "1.2.2 Testing and Quality Assurance (QA)", "1.2.3 Errors, Defects, Failures, and Root Causes"] },
            { id: "1.3", title: "Testing Principles", subsections: ["1.3.1 Seven Testing Principles"] },
            { id: "1.4", title: "Test Activities, Testware and Test Roles", subsections: ["1.4.1 Test Activities and Tasks", "1.4.2 Test Process in Context", "1.4.3 Testware", "1.4.4 Traceability between the Test Basis and Testware", "1.4.5 Roles in Testing"] },
            { id: "1.5", title: "Essential Skills and Good Practices in Testing", subsections: ["1.5.1 Generic Skills Required for Testing", "1.5.2 Whole Team Approach", "1.5.3 Independence of Testing"] }
        ]
    },
    {
        id: 2,
        title: "Testing Throughout the Software Development Lifecycle",
        duration: "130 min",
        sections: [
            { id: "2.1", title: "Testing in the Context of a Software Development Lifecycle", subsections: ["2.1.1 Impact of the SDLC on Testing", "2.1.2 SDLC and Good Testing Practices", "2.1.3 Testing as a Driver for Software Development", "2.1.4 DevOps and Testing", "2.1.5 Shift Left", "2.1.6 Retrospectives and Process Improvement"] },
            { id: "2.2", title: "Test Levels and Test Types", subsections: ["2.2.1 Test Levels", "2.2.2 Test Types", "2.2.3 Confirmation Testing and Regression Testing"] },
            { id: "2.3", title: "Maintenance Testing", subsections: ["2.3.1 Triggers for Maintenance Testing"] }
        ]
    },
    {
        id: 3,
        title: "Static Testing",
        duration: "80 min",
        sections: [
            { id: "3.1", title: "Static Testing Basics", subsections: ["3.1.1 Work Products Examinable by Static Testing", "3.1.2 Value of Static Testing", "3.1.3 Differences between Static and Dynamic Testing"] },
            { id: "3.2", title: "Feedback and Review Process", subsections: ["3.2.1 Benefits of Early and Frequent Stakeholder Feedback", "3.2.2 Review Process Activities", "3.2.3 Roles and Responsibilities in Reviews", "3.2.4 Review Types", "3.2.5 Success Factors for Reviews"] }
        ]
    },
    {
        id: 4,
        title: "Test Analysis and Design",
        duration: "390 min",
        sections: [
            { id: "4.1", title: "Test Techniques Overview", subsections: ["4.1.1 Categories of Test Techniques"] },
            { id: "4.2", title: "Black-Box Test Techniques", subsections: ["4.2.1 Equivalence Partitioning", "4.2.2 Boundary Value Analysis", "4.2.3 Decision Table Testing", "4.2.4 State Transition Testing"] },
            { id: "4.3", title: "White-Box Test Techniques", subsections: ["4.3.1 Statement Testing and Coverage", "4.3.2 Branch Testing and Coverage", "4.3.3 The Value of White-box Testing"] },
            { id: "4.4", title: "Experience-based Test Techniques", subsections: ["4.4.1 Error Guessing", "4.4.2 Exploratory Testing", "4.4.3 Checklist-Based Testing"] },
            { id: "4.5", title: "Collaboration-based Test Approaches", subsections: ["4.5.1 Collaborative User Story Writing", "4.5.2 Acceptance Criteria", "4.5.3 Acceptance Test-driven Development (ATDD)"] }
        ]
    },
    {
        id: 5,
        title: "Managing the Test Activities",
        duration: "335 min",
        sections: [
            { id: "5.1", title: "Test Planning", subsections: ["5.1.1 Purpose and Content of a Test Plan", "5.1.2 Tester\u2019s Contribution to Iteration and Release Planning", "5.1.3 Entry Criteria and Exit Criteria", "5.1.4 Estimation Techniques", "5.1.5 Test Case Prioritization", "5.1.6 Test Pyramid", "5.1.7 Testing Quadrants"] },
            { id: "5.2", title: "Risk Management", subsections: ["5.2.1 Risk Definition and Risk Attributes", "5.2.2 Project Risks and Product Risks", "5.2.3 Product Risk Analysis", "5.2.4 Product Risk Control"] },
            { id: "5.3", title: "Test Monitoring, Test Control and Test Completion", subsections: ["5.3.1 Metrics used in Testing", "5.3.2 Purpose, Content and Audience for Test Reports", "5.3.3 Communicating the Status of Testing"] },
            { id: "5.4", title: "Configuration Management", subsections: ["5.4.1 Configuration Management in Testing"] },
            { id: "5.5", title: "Defect Management", subsections: ["5.5.1 Defect Reports"] }
        ]
    },
    {
        id: 6,
        title: "Test Tools",
        duration: "20 min",
        sections: [
            { id: "6.1", title: "Tool Support for Testing", subsections: ["6.1.1 Tool Categories"] },
            { id: "6.2", title: "Benefits and Risks of Test Automation", subsections: ["6.2.1 Benefits and Risks"] }
        ]
    }
];

const LO_SECTIONS = {
    "FL-1.1.1": { section: "1.1.1", title: "Test Objectives", parent: "1.1", parentTitle: "What is Testing?", chapter: 1 },
    "FL-1.1.2": { section: "1.1.2", title: "Testing and Debugging", parent: "1.1", parentTitle: "What is Testing?", chapter: 1 },
    "FL-1.2.1": { section: "1.2.1", title: "Testing\u2019s Contributions to Success", parent: "1.2", parentTitle: "Why is Testing Necessary?", chapter: 1 },
    "FL-1.2.2": { section: "1.2.2", title: "Testing and Quality Assurance (QA)", parent: "1.2", parentTitle: "Why is Testing Necessary?", chapter: 1 },
    "FL-1.2.3": { section: "1.2.3", title: "Errors, Defects, Failures, and Root Causes", parent: "1.2", parentTitle: "Why is Testing Necessary?", chapter: 1 },
    "FL-1.3.1": { section: "1.3.1", title: "Testing Principles", parent: "1.3", parentTitle: "Testing Principles", chapter: 1 },
    "FL-1.4.1": { section: "1.4.1", title: "Test Activities and Tasks", parent: "1.4", parentTitle: "Test Activities, Testware and Test Roles", chapter: 1 },
    "FL-1.4.2": { section: "1.4.2", title: "Test Process in Context", parent: "1.4", parentTitle: "Test Activities, Testware and Test Roles", chapter: 1 },
    "FL-1.4.3": { section: "1.4.3", title: "Testware", parent: "1.4", parentTitle: "Test Activities, Testware and Test Roles", chapter: 1 },
    "FL-1.4.4": { section: "1.4.4", title: "Traceability between the Test Basis and Testware", parent: "1.4", parentTitle: "Test Activities, Testware and Test Roles", chapter: 1 },
    "FL-1.4.5": { section: "1.4.5", title: "Roles in Testing", parent: "1.4", parentTitle: "Test Activities, Testware and Test Roles", chapter: 1 },
    "FL-1.5.1": { section: "1.5.1", title: "Generic Skills Required for Testing", parent: "1.5", parentTitle: "Essential Skills and Good Practices in Testing", chapter: 1 },
    "FL-1.5.2": { section: "1.5.2", title: "Whole Team Approach", parent: "1.5", parentTitle: "Essential Skills and Good Practices in Testing", chapter: 1 },
    "FL-1.5.3": { section: "1.5.3", title: "Independence of Testing", parent: "1.5", parentTitle: "Essential Skills and Good Practices in Testing", chapter: 1 },
    "FL-2.1.1": { section: "2.1.1", title: "Impact of the SDLC on Testing", parent: "2.1", parentTitle: "Testing in the Context of a SDLC", chapter: 2 },
    "FL-2.1.2": { section: "2.1.2", title: "SDLC and Good Testing Practices", parent: "2.1", parentTitle: "Testing in the Context of a SDLC", chapter: 2 },
    "FL-2.1.3": { section: "2.1.3", title: "Testing as a Driver for Software Development", parent: "2.1", parentTitle: "Testing in the Context of a SDLC", chapter: 2 },
    "FL-2.1.4": { section: "2.1.4", title: "DevOps and Testing", parent: "2.1", parentTitle: "Testing in the Context of a SDLC", chapter: 2 },
    "FL-2.1.5": { section: "2.1.5", title: "Shift Left", parent: "2.1", parentTitle: "Testing in the Context of a SDLC", chapter: 2 },
    "FL-2.1.6": { section: "2.1.6", title: "Retrospectives and Process Improvement", parent: "2.1", parentTitle: "Testing in the Context of a SDLC", chapter: 2 },
    "FL-2.2.1": { section: "2.2.1", title: "Test Levels", parent: "2.2", parentTitle: "Test Levels and Test Types", chapter: 2 },
    "FL-2.2.2": { section: "2.2.2", title: "Test Types", parent: "2.2", parentTitle: "Test Levels and Test Types", chapter: 2 },
    "FL-2.2.3": { section: "2.2.3", title: "Confirmation Testing and Regression Testing", parent: "2.2", parentTitle: "Test Levels and Test Types", chapter: 2 },
    "FL-2.3.1": { section: "2.3.1", title: "Triggers for Maintenance Testing", parent: "2.3", parentTitle: "Maintenance Testing", chapter: 2 },
    "FL-3.1.1": { section: "3.1.1", title: "Work Products Examinable by Static Testing", parent: "3.1", parentTitle: "Static Testing Basics", chapter: 3 },
    "FL-3.1.2": { section: "3.1.2", title: "Value of Static Testing", parent: "3.1", parentTitle: "Static Testing Basics", chapter: 3 },
    "FL-3.1.3": { section: "3.1.3", title: "Differences between Static and Dynamic Testing", parent: "3.1", parentTitle: "Static Testing Basics", chapter: 3 },
    "FL-3.2.1": { section: "3.2.1", title: "Benefits of Early and Frequent Stakeholder Feedback", parent: "3.2", parentTitle: "Feedback and Review Process", chapter: 3 },
    "FL-3.2.2": { section: "3.2.2", title: "Review Process Activities", parent: "3.2", parentTitle: "Feedback and Review Process", chapter: 3 },
    "FL-3.2.3": { section: "3.2.3", title: "Roles and Responsibilities in Reviews", parent: "3.2", parentTitle: "Feedback and Review Process", chapter: 3 },
    "FL-3.2.4": { section: "3.2.4", title: "Review Types", parent: "3.2", parentTitle: "Feedback and Review Process", chapter: 3 },
    "FL-3.2.5": { section: "3.2.5", title: "Success Factors for Reviews", parent: "3.2", parentTitle: "Feedback and Review Process", chapter: 3 },
    "FL-4.1.1": { section: "4.1.1", title: "Categories of Test Techniques", parent: "4.1", parentTitle: "Test Techniques Overview", chapter: 4 },
    "FL-4.2.1": { section: "4.2.1", title: "Equivalence Partitioning", parent: "4.2", parentTitle: "Black-Box Test Techniques", chapter: 4 },
    "FL-4.2.2": { section: "4.2.2", title: "Boundary Value Analysis", parent: "4.2", parentTitle: "Black-Box Test Techniques", chapter: 4 },
    "FL-4.2.3": { section: "4.2.3", title: "Decision Table Testing", parent: "4.2", parentTitle: "Black-Box Test Techniques", chapter: 4 },
    "FL-4.2.4": { section: "4.2.4", title: "State Transition Testing", parent: "4.2", parentTitle: "Black-Box Test Techniques", chapter: 4 },
    "FL-4.3.1": { section: "4.3.1", title: "Statement Testing and Statement Coverage", parent: "4.3", parentTitle: "White-Box Test Techniques", chapter: 4 },
    "FL-4.3.2": { section: "4.3.2", title: "Branch Testing and Branch Coverage", parent: "4.3", parentTitle: "White-Box Test Techniques", chapter: 4 },
    "FL-4.3.3": { section: "4.3.3", title: "The Value of White-box Testing", parent: "4.3", parentTitle: "White-Box Test Techniques", chapter: 4 },
    "FL-4.4.1": { section: "4.4.1", title: "Error Guessing", parent: "4.4", parentTitle: "Experience-based Test Techniques", chapter: 4 },
    "FL-4.4.2": { section: "4.4.2", title: "Exploratory Testing", parent: "4.4", parentTitle: "Experience-based Test Techniques", chapter: 4 },
    "FL-4.4.3": { section: "4.4.3", title: "Checklist-Based Testing", parent: "4.4", parentTitle: "Experience-based Test Techniques", chapter: 4 },
    "FL-4.5.1": { section: "4.5.1", title: "Collaborative User Story Writing", parent: "4.5", parentTitle: "Collaboration-based Test Approaches", chapter: 4 },
    "FL-4.5.2": { section: "4.5.2", title: "Acceptance Criteria", parent: "4.5", parentTitle: "Collaboration-based Test Approaches", chapter: 4 },
    "FL-4.5.3": { section: "4.5.3", title: "Acceptance Test-driven Development (ATDD)", parent: "4.5", parentTitle: "Collaboration-based Test Approaches", chapter: 4 },
    "FL-5.1.1": { section: "5.1.1", title: "Purpose and Content of a Test Plan", parent: "5.1", parentTitle: "Test Planning", chapter: 5 },
    "FL-5.1.2": { section: "5.1.2", title: "Tester\u2019s Contribution to Iteration and Release Planning", parent: "5.1", parentTitle: "Test Planning", chapter: 5 },
    "FL-5.1.3": { section: "5.1.3", title: "Entry Criteria and Exit Criteria", parent: "5.1", parentTitle: "Test Planning", chapter: 5 },
    "FL-5.1.4": { section: "5.1.4", title: "Estimation Techniques", parent: "5.1", parentTitle: "Test Planning", chapter: 5 },
    "FL-5.1.5": { section: "5.1.5", title: "Test Case Prioritization", parent: "5.1", parentTitle: "Test Planning", chapter: 5 },
    "FL-5.1.6": { section: "5.1.6", title: "Test Pyramid", parent: "5.1", parentTitle: "Test Planning", chapter: 5 },
    "FL-5.1.7": { section: "5.1.7", title: "Testing Quadrants", parent: "5.1", parentTitle: "Test Planning", chapter: 5 },
    "FL-5.2.1": { section: "5.2.1", title: "Risk Definition and Risk Attributes", parent: "5.2", parentTitle: "Risk Management", chapter: 5 },
    "FL-5.2.2": { section: "5.2.2", title: "Project Risks and Product Risks", parent: "5.2", parentTitle: "Risk Management", chapter: 5 },
    "FL-5.2.3": { section: "5.2.3", title: "Product Risk Analysis", parent: "5.2", parentTitle: "Risk Management", chapter: 5 },
    "FL-5.2.4": { section: "5.2.4", title: "Product Risk Control", parent: "5.2", parentTitle: "Risk Management", chapter: 5 },
    "FL-5.3.1": { section: "5.3.1", title: "Metrics used in Testing", parent: "5.3", parentTitle: "Test Monitoring, Test Control and Test Completion", chapter: 5 },
    "FL-5.3.2": { section: "5.3.2", title: "Purpose, Content and Audience for Test Reports", parent: "5.3", parentTitle: "Test Monitoring, Test Control and Test Completion", chapter: 5 },
    "FL-5.3.3": { section: "5.3.3", title: "Communicating the Status of Testing", parent: "5.3", parentTitle: "Test Monitoring, Test Control and Test Completion", chapter: 5 },
    "FL-5.4.1": { section: "5.4.1", title: "Configuration Management in Testing", parent: "5.4", parentTitle: "Configuration Management", chapter: 5 },
    "FL-5.5.1": { section: "5.5.1", title: "Defect Reports", parent: "5.5", parentTitle: "Defect Management", chapter: 5 },
    "FL-6.1.1": { section: "6.1.1", title: "Tool Categories", parent: "6.1", parentTitle: "Tool Support for Testing", chapter: 6 },
    "FL-6.2.1": { section: "6.2.1", title: "Benefits and Risks of Test Automation", parent: "6.2", parentTitle: "Benefits and Risks of Test Automation", chapter: 6 }
};

// Question bank - populated by data-a.js, data-b.js, data-c.js
const QUESTIONS = [];

// Helper to get questions for a specific chapter filtered by exam
function getQuestionsByChapter(chapterId, exam) {
    return QUESTIONS.filter(q => q.chapter === chapterId && q.exam === exam);
}

// Helper to get chapter question count filtered by exam
function getChapterQuestionCount(chapterId, exam) {
    return QUESTIONS.filter(q => q.chapter === chapterId && q.exam === exam).length;
}

// Derive available exam letters dynamically from loaded questions
function getAvailableExams() {
    return Array.from(new Set(QUESTIONS.map(q => q.exam))).sort();
}

// Assemble questions from multiple exams using a chapter-to-exam mapping
function getCustomExamQuestions(chapterExamMap) {
    let questions = [];
    for (const [chapterId, exam] of Object.entries(chapterExamMap)) {
        questions = questions.concat(getQuestionsByChapter(parseInt(chapterId), exam));
    }
    return questions;
}
