// ISTQB CTFL v4.0 Exam Practice - Question Data Bank
// Exam Sample A - All 66 questions mapped to syllabus chapters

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

const QUESTIONS = [
    // ==========================================
    // CHAPTER 1: Fundamentals of Testing
    // ==========================================
    {
        id: "Q1", chapter: 1, lo: "FL-1.1.1", kLevel: "K1", points: 1, exam: "A", isMultiSelect: false,
        stem: "Which of the following statements describe a valid test objective?",
        options: [
            { key: "a", text: "To prove that there are no unfixed defects in the system under test" },
            { key: "b", text: "To prove that there will be no failures after the implementation of the system into production" },
            { key: "c", text: "To reduce the risk level of the test object and to build confidence in the quality level" },
            { key: "d", text: "To verify that there are no untested combinations of inputs" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. It is impossible to prove that there are no defects anymore in the system under test. See testing principle 1.",
            b: "Is not correct. See testing principle 7.",
            c: "Is correct. Testing finds defects and failures which reduces the level of risk and at the same time gives more confidence in the quality level of the test object.",
            d: "Is not correct. It is impossible to test all combinations of inputs (see testing principle 2)."
        }
    },
    {
        id: "Q2", chapter: 1, lo: "FL-1.2.1", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "Which of the following options shows an example of test activities that contribute to success?",
        options: [
            { key: "a", text: "Having testers involved during various software development lifecycle (SDLC) activities will help to detect defects in work products" },
            { key: "b", text: "Testers try not to disturb the developers while coding, so that the developers write better code" },
            { key: "c", text: "Testers collaborating with end users help to improve the quality of defect reports during component integration and system testing" },
            { key: "d", text: "Certified testers will design much better test cases than non-certified testers" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. It is important that testers are involved from the beginning of the SDLC. It will increase understanding of design decisions and will detect defects early.",
            b: "Is not correct. Both developers and testers will have more understanding of each other\u2019s work products and how to test the code.",
            c: "Is not correct. End users will not help the testers in increasing the quality of defect reports; also, users usually do not participate in low-level testing levels like integration testing.",
            d: "Is not correct. Being certified does not automatically mean that the tester will be better in test design."
        }
    },
    {
        id: "Q3", chapter: 1, lo: "FL-1.3.1", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        scenario: "You have been assigned as a tester to a team producing a new system incrementally. You have noticed that no changes have been made to the existing regression test cases for several iterations and no new regression defects were identified. Your manager is happy, but you are not.",
        stem: "Which testing principle explains your skepticism?",
        options: [
            { key: "a", text: "Tests wear out" },
            { key: "b", text: "Absence-of-defects fallacy" },
            { key: "c", text: "Defects cluster together" },
            { key: "d", text: "Exhaustive testing is impossible" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. This principle means that if the same tests are repeated over and over again, eventually these tests no longer find any new defects. This is probably why the tests all passed in this release as well.",
            b: "Is not correct. This principle says about the mistaken belief that just finding and fixing a large number of defects will ensure the success of a system.",
            c: "Is not correct. This principle says that a small number of components usually contain most of the defects.",
            d: "Is not correct. This principle states that testing all combinations of inputs and preconditions is not feasible."
        }
    },
    {
        id: "Q4", chapter: 1, lo: "FL-1.4.1", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        scenario: "You work in a team that develops a mobile application for food ordering. In the current iteration the team decided to implement the payment functionality.",
        stem: "Which of the following activities is a part of test analysis?",
        options: [
            { key: "a", text: "Estimating that testing the integration with the payment service will take 8 person-days" },
            { key: "b", text: "Deciding that the team should test if it is possible to properly share payment between many users" },
            { key: "c", text: "Using boundary value analysis (BVA) to derive the test data for the test cases that check the correct payment processing for the minimum allowed amount to be paid" },
            { key: "d", text: "Analyzing the discrepancy between the actual result and expected result after executing a test case that checks the process of payment with a credit card, and reporting a defect" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Estimating the test effort is part of test planning.",
            b: "Is correct. This is an example of defining test conditions which is a part of test analysis.",
            c: "Is not correct. Using test techniques to derive coverage items is a part of test design.",
            d: "Is not correct. Reporting defects found during dynamic testing is a part of test execution."
        }
    },
    {
        id: "Q5", chapter: 1, lo: "FL-1.4.2", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "Which of the following factors have a SIGNIFICANT influence on the test approach?",
        stemList: [
            "i. The SDLC",
            "ii. The number of defects detected in previous projects",
            "iii. The identified product risks",
            "iv. New regulatory requirements forcing formal white-box testing",
            "v. The test environment setup"
        ],
        options: [
            { key: "a", text: "i, ii have significant influence" },
            { key: "b", text: "i, iii, iv have significant influence" },
            { key: "c", text: "ii, iv, v have significant influence" },
            { key: "d", text: "iii, v have significant influence" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is correct. The SDLC, identified product risks, and regulatory requirements all have significant influence on the test approach.",
            c: "Is not correct.",
            d: "Is not correct."
        }
    },
    {
        id: "Q6", chapter: 1, lo: "FL-1.4.5", kLevel: "K2", points: 1, exam: "A", isMultiSelect: true,
        stem: "Which TWO of the following tasks belong MAINLY to a testing role?",
        options: [
            { key: "a", text: "Configure test environments" },
            { key: "b", text: "Maintain the product backlog" },
            { key: "c", text: "Design solutions to new requirements" },
            { key: "d", text: "Create the test plan" },
            { key: "e", text: "Analyze the test basis" }
        ],
        correctAnswer: "KH8x",
        instruction: "Select TWO options.",
        explanation: {
            a: "Is correct. This is done by the testers.",
            b: "Is not correct. The product backlog is built and maintained by the product owner.",
            c: "Is not correct. This is done by the development team.",
            d: "Is not correct. This is a managerial role.",
            e: "Is correct. This is done by the testers since it is a technical task done as part of test analysis."
        }
    },
    {
        id: "Q7", chapter: 1, lo: "FL-1.5.1", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "Which of the following skills (i-v) are the MOST important skills of a tester?",
        stemList: [
            "i. Having domain knowledge",
            "ii. Creating a product vision",
            "iii. Being a good team player",
            "iv. Planning and organizing the work of the team",
            "v. Critical thinking"
        ],
        options: [
            { key: "a", text: "ii and iv are important" },
            { key: "b", text: "i, iii and v are important" },
            { key: "c", text: "i, ii and v are important" },
            { key: "d", text: "iii and iv are important" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is correct. Domain knowledge, being a good team player, and critical thinking are important tester skills.",
            c: "Is not correct.",
            d: "Is not correct."
        }
    },
    {
        id: "Q8", chapter: 1, lo: "FL-1.5.2", kLevel: "K1", points: 1, exam: "A", isMultiSelect: false,
        stem: "How is the whole team approach present in the interactions between testers and business representatives?",
        options: [
            { key: "a", text: "Business representatives decide on test automation approaches" },
            { key: "b", text: "Testers help business representatives to define a test strategy" },
            { key: "c", text: "Business representatives are not part of the whole team approach" },
            { key: "d", text: "Testers help business representatives to create suitable acceptance tests" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. The test automation approach is defined by testers with the help of developers and business representatives.",
            b: "Is not correct. The test strategy is decided in collaboration with the developers.",
            c: "Is not correct. Testers, developers, and business representatives are part of the whole team approach.",
            d: "Is correct. Testers will work closely with business representatives to ensure that the desired quality levels are achieved. This includes supporting and collaborating with them to help them create suitable acceptance tests."
        }
    },
    // Additional Chapter 1 questions
    {
        id: "A1", chapter: 1, lo: "FL-1.1.2", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "You were given a task to analyze and fix causes of failures in a new system to be released. Which activity are you performing?",
        options: [
            { key: "a", text: "Debugging" },
            { key: "b", text: "Software testing" },
            { key: "c", text: "Requirement elicitation" },
            { key: "d", text: "Defect management" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. Debugging is the process of finding, analyzing, and removing the causes of failures in a component or system.",
            b: "Is not correct. Testing is the process concerned with planning, preparation and evaluation of a component or system. It is not related to fixing causes of failures.",
            c: "Is not correct. Requirement elicitation is the process of gathering, capturing, and consolidating requirements from available sources. It is not related to fixing causes of failures.",
            d: "Is not correct. Defect management is the process of recognizing, recording, classifying, investigating, resolving, and disposing of defects. It is not related to fixing causes of failures."
        }
    },
    {
        id: "A2", chapter: 1, lo: "FL-1.2.2", kLevel: "K1", points: 1, exam: "A", isMultiSelect: false,
        stem: "In many software organizations the test department is called the Quality Assurance (QA) department. Is this sentence correct or not and why?",
        options: [
            { key: "a", text: "It is correct. Testing and QA mean exactly the same thing" },
            { key: "b", text: "It is correct. These names can be used interchangeably because both testing and QA focus their activities on the same quality issues" },
            { key: "c", text: "It is not correct. Testing is something more; testing includes all activities with regard to quality. QA focuses on quality-related processes" },
            { key: "d", text: "It is not correct. QA is focused on quality-related processes while testing concentrates on demonstrating that a component or system is fit for purpose and to detect defects" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is not correct.",
            c: "Is not correct.",
            d: "Is correct. Testing and quality assurance are not the same. QA is focused on establishing, introducing, monitoring, improving, and adhering to quality-related processes. Testing is concerned with planning, preparation and evaluation of a component or system."
        }
    },
    {
        id: "A3", chapter: 1, lo: "FL-1.2.3", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        scenario: "A phone ringing in a neighboring cubicle distracts a programmer causing him to improperly program the logic that checks the upper boundary of an input variable. Later, during system testing, a tester notices that this input field accepts invalid input values.",
        stem: "Which of the following correctly describes an incorrectly coded upper bound?",
        options: [
            { key: "a", text: "The root cause" },
            { key: "b", text: "A failure" },
            { key: "c", text: "An error" },
            { key: "d", text: "A defect" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. The root cause is the distraction that the programmer experienced while programming.",
            b: "Is not correct. Accepting invalid inputs is a failure.",
            c: "Is not correct. The error is the mistake in thinking that led to the defect in the code.",
            d: "Is correct. The problem in the code is a defect."
        }
    },
    {
        id: "A4", chapter: 1, lo: "FL-1.4.3", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "Consider the following testware.",
        tableHtml: '<table class="question-table"><tr><th colspan="2">Test Charter #04.018</th><th>Session time: 1h</th></tr><tr><td><strong>Explore:</strong></td><td colspan="2">Registration page</td></tr><tr><td><strong>With:</strong></td><td colspan="2">Different sets of incorrect input data</td></tr><tr><td><strong>To discover:</strong></td><td colspan="2">Defects related to accepting the registration process with the incorrect input</td></tr></table>',
        stemAfterTable: "Which test activity produces this testware as an output?",
        options: [
            { key: "a", text: "Test planning" },
            { key: "b", text: "Test monitoring and test control" },
            { key: "c", text: "Test analysis" },
            { key: "d", text: "Test design" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is not correct.",
            c: "Is not correct.",
            d: "Is correct. The testware under consideration is a test charter. Test charters are the output from test design."
        }
    },
    {
        id: "A5", chapter: 1, lo: "FL-1.4.4", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "Which of the following is the BEST example of how traceability supports testing?",
        options: [
            { key: "a", text: "Performing the impact analysis of a change will give information about the completion of the tests" },
            { key: "b", text: "Analyzing the traceability between test cases and test results will give information about the estimated level of residual risk" },
            { key: "c", text: "Performing the impact analysis of a change will help selecting the right test cases for regression testing" },
            { key: "d", text: "Analyzing the traceability between the test basis, the test objects and the test cases will help in selecting test data to achieve the assumed coverage of the test object" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Performing the impact analysis will not give information about completeness of tests.",
            b: "Is not correct. Traceability does not give information about the estimated level of residual risk if the test cases are not traced back to risks.",
            c: "Is correct. Performing the impact analysis of the changes helps in selecting the test cases for the regression test.",
            d: "Is not correct. Analyzing the traceability between the test basis, test objects and test cases does not help in selecting test data."
        }
    },
    {
        id: "A6", chapter: 1, lo: "FL-1.5.3", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "Which of the following BEST explains a benefit of independence of testing?",
        options: [
            { key: "a", text: "The use of an independent test team allows project management to assign responsibility for the quality of the final deliverable to the test team" },
            { key: "b", text: "If a test team external to the organization can be afforded, then there are distinct benefits in terms of this external team not being so easily swayed by the delivery concerns of project management and the need to meet strict delivery deadlines" },
            { key: "c", text: "An independent test team can work separately from the developers, need not be distracted with project requirement changes, and can restrict communication with the developers to defect reporting through the defect management system" },
            { key: "d", text: "When specifications contain ambiguities and inconsistencies, assumptions are made on their interpretation, and an independent tester can be useful in questioning those assumptions and the interpretation made by the developer" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Quality should be the responsibility of everyone working on the project.",
            b: "Is not correct. It is not a benefit if an external test team does not meet delivery deadlines.",
            c: "Is not correct. It is bad practice for the test team to work in complete isolation.",
            d: "Is correct. An independent tester is useful in that they can challenge and verify the assumptions and subsequent interpretation made by the developer."
        }
    },

    // ==========================================
    // CHAPTER 2: Testing Throughout the SDLC
    // ==========================================
    {
        id: "Q9", chapter: 2, lo: "FL-2.1.2", kLevel: "K1", points: 1, exam: "A", isMultiSelect: false,
        stem: 'Consider the following rule: "for every SDLC activity there is a corresponding test activity". In which SDLC models does this rule hold?',
        options: [
            { key: "a", text: "Only in sequential development models" },
            { key: "b", text: "Only in iterative development models" },
            { key: "c", text: "Only in iterative and incremental development models" },
            { key: "d", text: "In sequential, incremental, and iterative development models" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is not correct.",
            c: "Is not correct.",
            d: "Is correct. This rule holds for all SDLC models."
        }
    },
    {
        id: "Q10", chapter: 2, lo: "FL-2.1.3", kLevel: "K1", points: 1, exam: "A", isMultiSelect: false,
        stem: "Which of the following statements BEST describes the acceptance test-driven development (ATDD) approach?",
        options: [
            { key: "a", text: "In ATDD, acceptance criteria are typically created based on the given/when/then format" },
            { key: "b", text: "In ATDD, test cases are mainly created at component testing and are code-oriented" },
            { key: "c", text: "In ATDD, tests are created, based on acceptance criteria to drive the development of the related software" },
            { key: "d", text: "In ATDD, tests are based on the desired behavior of the software, which makes it easier for team members to understand them" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. It is more often used in behavior-driven development (BDD).",
            b: "Is not correct. It is the description of test-driven development (TDD).",
            c: "Is correct. In ATDD, tests are written from acceptance criteria as part of the design process.",
            d: "Is not correct. It is used in BDD."
        }
    },
    {
        id: "Q11", chapter: 2, lo: "FL-2.1.5", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "Which of the following is NOT an example of the shift-left approach?",
        options: [
            { key: "a", text: "Reviewing the user requirements before they are formally accepted by the stakeholders" },
            { key: "b", text: "Writing a component test before the corresponding code is written" },
            { key: "c", text: "Executing a performance efficiency test for a component during component testing" },
            { key: "d", text: "Writing a test script before setting up the configuration management process" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Early review is an example of the shift-left approach.",
            b: "Is not correct. TDD is an example of the shift-left approach.",
            c: "Is not correct. Early non-functional testing is an example of the shift-left approach.",
            d: "Is correct. Test scripts should be subject to configuration management, so it makes no sense to create the test scripts before this process is set up."
        }
    },
    {
        id: "Q12", chapter: 2, lo: "FL-2.1.6", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "Which of the arguments below would you use to convince your manager to organize retrospectives at the end of each release cycle?",
        options: [
            { key: "a", text: "Retrospectives are very popular these days and clients would appreciate it if we added them to our processes" },
            { key: "b", text: "Organizing retrospectives will save the organization money because without them end user representatives do not provide immediate feedback about the product" },
            { key: "c", text: "Process weaknesses identified during the retrospective can be analyzed and serve as a to do list for the organization\u2019s continuous process improvement program" },
            { key: "d", text: "Retrospectives embrace five values including courage and respect, which are crucial to maintain continuous improvement in the organization" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Retrospectives are more useful for identifying improvement opportunities and have little importance for clients.",
            b: "Is not correct. Retrospectives are not aimed to collect feedback about the product, but about the process.",
            c: "Is correct. Regularly conducted retrospectives, when appropriate follow up activities occur, are critical to continual improvement of development and testing.",
            d: "Is not correct. Courage and respect are values of Extreme Programming and are not closely related to retrospectives."
        }
    },
    {
        id: "Q13", chapter: 2, lo: "FL-2.2.1", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "Which types of failures (1-4) fit which test levels (A-D) BEST?",
        stemList: [
            "1. Failures in system behavior as it deviates from the user\u2019s business needs",
            "2. Failures in communication between components",
            "3. Failures in logic in the code",
            "4. Failures in not correctly implemented business rules",
            "",
            "A. Component testing",
            "B. Component integration testing",
            "C. System testing",
            "D. Acceptance testing"
        ],
        options: [
            { key: "a", text: "1D, 2B, 3A, 4C" },
            { key: "b", text: "1D, 2B, 3C, 4A" },
            { key: "c", text: "1B, 2A, 3D, 4C" },
            { key: "d", text: "1C, 2B, 3A, 4D" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. Acceptance testing checks business needs (1D), component integration testing checks communication between components (2B), component testing checks logic in code (3A), system testing checks business rules (4C).",
            b: "Is not correct.",
            c: "Is not correct.",
            d: "Is not correct."
        }
    },
    {
        id: "Q14", chapter: 2, lo: "FL-2.2.3", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        scenario: "You are testing a user story with three acceptance criteria: AC1, AC2 and AC3. AC1 is covered by test case TC1, AC2 by TC2, and AC3 by TC3. The test execution history had three test runs on three consecutive versions of the software as follows:",
        tableHtml: '<table class="question-table"><thead><tr><th></th><th>Execution 1</th><th>Execution 2</th><th>Execution 3</th></tr></thead><tbody><tr><td><strong>TC1</strong></td><td>(1) Failed</td><td>(4) Passed</td><td>(7) Passed</td></tr><tr><td><strong>TC2</strong></td><td>(2) Passed</td><td>(5) Failed</td><td>(8) Passed</td></tr><tr><td><strong>TC3</strong></td><td>(3) Failed</td><td>(6) Failed</td><td>(9) Passed</td></tr></tbody></table>',
        stemAfterTable: "Tests are repeated once you are informed that all defects found in the test run are corrected and a new version of the software is available. Which of the above tests are executed as regression tests?",
        options: [
            { key: "a", text: "Only 4, 7, 8, 9" },
            { key: "b", text: "Only 5, 7" },
            { key: "c", text: "Only 4, 6, 8, 9" },
            { key: "d", text: "Only 5, 6" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is correct. TC2 passed in Execution 1 (test 2), so test 5 is a regression test. TC1 passed in Execution 2 (test 4), so test 7 is also a regression test. Tests 4, 6, 8, 9 are confirmation tests.",
            c: "Is not correct.",
            d: "Is not correct."
        }
    },
    // Additional Chapter 2 questions
    {
        id: "A7", chapter: 2, lo: "FL-2.1.1", kLevel: "K2", points: 1, exam: "A", isMultiSelect: true,
        stem: "You are working as a tester in the team that follows the V-model. Which of the following activities CAN be performed in the initial phases of the SDLC?",
        options: [
            { key: "a", text: "Dynamic test execution" },
            { key: "b", text: "Static testing" },
            { key: "c", text: "Test planning" },
            { key: "d", text: "Acceptance test execution" },
            { key: "e", text: "Maintenance testing" }
        ],
        correctAnswer: "K383",
        instruction: "Select TWO options.",
        explanation: {
            a: "Is not correct. The executable code is usually created in the later phases, so dynamic test execution cannot be performed early in the SDLC.",
            b: "Is correct. In sequential development models, in the initial phases, testers participate in requirement reviews, which is a form of static testing.",
            c: "Is correct. Test planning could be performed early in the SDLC before the test project begins together with test analysis and test design.",
            d: "Is not correct. Acceptance test execution can be performed when there is a working product.",
            e: "Is not correct. Maintenance testing requires a working and deployed product."
        }
    },
    {
        id: "A8", chapter: 2, lo: "FL-2.1.4", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "Which of the following are advantages of DevOps?",
        stemList: [
            "i. Faster product release and faster time to market",
            "ii. Increases the need for repetitive manual testing",
            "iii. Constant availability of executable software",
            "iv. Reduction in the number of regression tests associated with code refactoring",
            "v. Setting up the test automation framework is inexpensive since everything is automated"
        ],
        options: [
            { key: "a", text: "i, ii, iv are advantages" },
            { key: "b", text: "iii, v are advantages" },
            { key: "c", text: "i, iii are advantages" },
            { key: "d", text: "ii, iv, v are advantages" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is not correct.",
            c: "Is correct. Faster product release and constant availability of executable software are advantages of DevOps.",
            d: "Is not correct."
        }
    },
    {
        id: "A9", chapter: 2, lo: "FL-2.2.2", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        scenario: 'You work as a tester on a project on a mobile application for food ordering for one of your clients. The client sent you a list of requirements. One of them, with high priority, says "The order must be processed in less than 10 seconds in 95% of the cases". You created a set of test cases in which a number of random orders were made, the processing time measured, and the test results were checked against the requirements.',
        stem: "What test type did you perform?",
        options: [
            { key: "a", text: "Functional, because the test cases cover the user\u2019s business requirement for the system" },
            { key: "b", text: "Non-functional, because they measure the system\u2019s performance" },
            { key: "c", text: "Functional, because the test cases interact with the user interface" },
            { key: "d", text: "White-box, because we need to know the internal structure of the program to measure the order processing time" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. The fact that the requirement comes directly from the client does not make these tests functional.",
            b: "Is correct. This is an example of testing for performance efficiency, a type of non-functional testing.",
            c: "Is not correct. The main test objective is to check the performance, not the usability.",
            d: "Is not correct. We do not need to know the internal structure of the code to perform performance efficiency testing."
        }
    },
    {
        id: "A10", chapter: 2, lo: "FL-2.3.1", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "Your organization\u2019s test strategy suggests that once a system is going to be retired, data migration shall be tested. As part of what test type is this testing MOST likely to be performed?",
        options: [
            { key: "a", text: "Maintenance testing" },
            { key: "b", text: "Regression testing" },
            { key: "c", text: "Reliability testing" },
            { key: "d", text: "Integration testing" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. When a system is retired, this can require testing of data migration, which is a form of maintenance testing.",
            b: "Is not correct. Regression testing verifies whether a fix accidentally affected the behavior of other parts of the code.",
            c: "Is not correct. Portability testing focuses on transferring the system to another environment.",
            d: "Is not correct. Integration testing focuses on interactions between components and/or systems, not on data migration."
        }
    },

    // ==========================================
    // CHAPTER 3: Static Testing
    // ==========================================
    {
        id: "Q15", chapter: 3, lo: "FL-3.1.2", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "Which of the following is NOT a benefit of static testing?",
        options: [
            { key: "a", text: "Having less expensive defect management due to the ease of detecting defects later in the SDLC" },
            { key: "b", text: "Fixing defects found during static testing is generally much less expensive than fixing defects found during dynamic testing" },
            { key: "c", text: "Finding coding defects that might not have been found by only performing dynamic testing" },
            { key: "d", text: "Detecting gaps and inconsistencies in requirements" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. Defect management is no less expensive. Finding and fixing defects later in the SDLC is more costly.",
            b: "Is not correct. This is a benefit of static testing.",
            c: "Is not correct. This is a benefit of static testing.",
            d: "Is not correct. This is a benefit of static testing."
        }
    },
    {
        id: "Q16", chapter: 3, lo: "FL-3.2.1", kLevel: "K1", points: 1, exam: "A", isMultiSelect: false,
        stem: "Which of the following is a benefit of early and frequent feedback?",
        options: [
            { key: "a", text: "It improves the test process for future projects" },
            { key: "b", text: "It forces customers to prioritize their requirements based on agreed risks" },
            { key: "c", text: "It provides a measure for the quality of changes" },
            { key: "d", text: "It helps avoid requirements misunderstandings" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Feedback can improve the test process, but if one only wants to improve future projects, the feedback does not need to come early or frequently.",
            b: "Is not correct. Feedback is not used to prioritize requirements.",
            c: "Is not correct. There is no one recommended way to measure quality of changes.",
            d: "Is correct. Early and frequent feedback can prevent misunderstandings about requirements."
        }
    },
    {
        id: "Q17", chapter: 3, lo: "FL-3.2.4", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        scenario: "The reviews being used in your organization have the following attributes:\n\u2022 There is the role of a scribe\n\u2022 The main purpose is to evaluate quality\n\u2022 The meeting is led by the author of the work product\n\u2022 There is individual preparation\n\u2022 A review report is produced",
        stem: "Which of the following review types is MOST likely being used?",
        options: [
            { key: "a", text: "Informal review" },
            { key: "b", text: "Walkthrough" },
            { key: "c", text: "Technical review" },
            { key: "d", text: "Inspection" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. The scribe role and individual preparation indicate a more formal review.",
            b: "Is correct. The purpose of evaluating quality is one of the most important objectives of a walkthrough, and the meeting led by the author is characteristic of a walkthrough.",
            c: "Is not correct. In technical reviews, the meeting is typically not led by the author.",
            d: "Is not correct. In inspections, the meeting is not led by the author but by a trained moderator."
        }
    },
    {
        id: "Q18", chapter: 3, lo: "FL-3.2.5", kLevel: "K1", points: 1, exam: "A", isMultiSelect: false,
        stem: "Which of these statements is NOT a factor that contributes to successful reviews?",
        options: [
            { key: "a", text: "Participants should dedicate adequate time for the review" },
            { key: "b", text: "Splitting large work products into small parts to make the required effort less intense" },
            { key: "c", text: "Participants should avoid behaviors that might indicate boredom, exasperation, or hostility to other participants" },
            { key: "d", text: "Failures found should be acknowledged, appreciated, and handled objectively" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Adequate time for individuals is a success factor.",
            b: "Is not correct. Splitting work products into small adequate parts is a success factor.",
            c: "Is not correct. Avoiding behaviors that might indicate boredom, exasperation, etc. is a success factor.",
            d: "Is correct. During reviews one can find defects, not failures."
        }
    },
    // Additional Chapter 3 questions
    {
        id: "A11", chapter: 3, lo: "FL-3.1.1", kLevel: "K1", points: 1, exam: "A", isMultiSelect: false,
        stem: "The following is a list of the work products produced in the SDLC.",
        stemList: [
            "i. Business requirements",
            "ii. Schedule",
            "iii. Test budget",
            "iv. Third-party executable code",
            "v. User stories and their acceptance criteria"
        ],
        stemAfterList: "Which of them can be reviewed?",
        options: [
            { key: "a", text: "i and iv can be reviewed" },
            { key: "b", text: "i, ii, iii and iv can be reviewed" },
            { key: "c", text: "i, ii, iii, and v can be reviewed" },
            { key: "d", text: "iii, iv, v can be reviewed" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is not correct.",
            c: "Is correct. Only third-party executable code cannot be reviewed.",
            d: "Is not correct."
        }
    },
    {
        id: "A12", chapter: 3, lo: "FL-3.1.3", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "Decide which of the following statements (i-v) are true for static testing.",
        stemList: [
            "i. Abnormal external behaviors are easier to identify with this testing",
            "ii. Discrepancies from a coding standard are easier to find with this testing",
            "iii. It identifies failures caused by defects when the software is run",
            "iv. Its test objective is to identify defects as early as possible",
            "v. Missing coverage for critical security requirements is easier to find and fix"
        ],
        options: [
            { key: "a", text: "i, iv, v are true for static testing" },
            { key: "b", text: "i, iii, iv are true for static testing" },
            { key: "c", text: "ii, iii are true for static testing" },
            { key: "d", text: "ii, iv, v are true for static testing" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is not correct.",
            c: "Is not correct.",
            d: "Is correct. Discrepancies from standards (ii), identifying defects early (iv), and missing coverage for security requirements (v) are true for static testing."
        }
    },
    {
        id: "A13", chapter: 3, lo: "FL-3.2.2", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "Which of the following statements about formal reviews is TRUE?",
        options: [
            { key: "a", text: "Some reviews do not require more than one role" },
            { key: "b", text: "The review process has several activities" },
            { key: "c", text: "Documentation to be reviewed is not distributed before the review meeting, with the exception of the work product for specific review types" },
            { key: "d", text: "Defects found during the review are not reported since they are not found by dynamic testing" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. In all types of reviews there is more than one role.",
            b: "Is correct. There are several activities during the formal review process.",
            c: "Is not correct. Documentation to be reviewed should be distributed as early as possible.",
            d: "Is not correct. Defects found during the review should be reported."
        }
    },
    {
        id: "A14", chapter: 3, lo: "FL-3.2.3", kLevel: "K1", points: 1, exam: "A", isMultiSelect: false,
        stem: "What task may management take on during a formal review?",
        options: [
            { key: "a", text: "Taking overall responsibility for the review" },
            { key: "b", text: "Deciding what is to be reviewed" },
            { key: "c", text: "Ensuring the effective running of review meetings, and moderating, if necessary" },
            { key: "d", text: "Recording review information such as review decisions" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. This is the task of the review leader.",
            b: "Is correct. This is the task of the management in a formal review.",
            c: "Is not correct. This is the task of the moderator.",
            d: "Is not correct. This is the task of the scribe."
        }
    },

    // ==========================================
    // CHAPTER 4: Test Analysis and Design
    // ==========================================
    {
        id: "Q19", chapter: 4, lo: "FL-4.1.1", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "Which of the following is a characteristic of experience-based test techniques?",
        options: [
            { key: "a", text: "Test cases are created based on detailed design information" },
            { key: "b", text: "Items tested within the interface code section are used to measure coverage" },
            { key: "c", text: "The test techniques heavily rely on the tester\u2019s knowledge of the software and the business domain" },
            { key: "d", text: "The test cases are used to identify deviations from the requirements" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. This is a common characteristic of white-box test techniques.",
            b: "Is not correct. This is a common characteristic of white-box test techniques.",
            c: "Is correct. This is a common characteristic of experience-based test techniques.",
            d: "Is not correct. This is a common characteristic of black-box test techniques."
        }
    },
    {
        id: "Q20", chapter: 4, lo: "FL-4.2.1", kLevel: "K3", points: 1, exam: "A", isMultiSelect: false,
        scenario: "You are testing a simplified apartment search form which has only two search criteria:\n\u2022 floor (with three possible options: ground floor; first floor; second or higher floor)\n\u2022 garden type (with three possible options: no garden; small garden; large garden)\n\nEach of the apartments on the ground floor has a garden, apartments on higher floors don\u2019t. The form has a built-in validation mechanism that will not allow you to use the search criteria which violate this rule.\n\nEach test has two input values: floor and garden type. You want to apply equivalence partitioning (EP) to cover each floor and each garden type in your tests.",
        stem: "What is the minimal number of test cases to achieve 100% EP coverage for valid partitions?",
        options: [
            { key: "a", text: "3" },
            { key: "b", text: "4" },
            { key: "c", text: "5" },
            { key: "d", text: "6" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is correct. We need: TC1 (ground floor, small garden), TC2 (ground floor, large garden), TC3 (first floor, no garden), TC4 (second or higher floor, no garden). Total: 4 test cases.",
            c: "Is not correct.",
            d: "Is not correct."
        }
    },
    {
        id: "Q21", chapter: 4, lo: "FL-4.2.2", kLevel: "K3", points: 1, exam: "A", isMultiSelect: false,
        scenario: "You are testing a system that calculates the final course grade for a given student. The final grade is assigned based on the final result, according to the following rules:\n\u2022 0 \u2013 50 points: failed\n\u2022 51 \u2013 60 points: fair\n\u2022 61 \u2013 70 points: satisfactory\n\u2022 71 \u2013 80 points: good\n\u2022 81 \u2013 90 points: very good\n\u2022 91 \u2013 100 points: excellent\n\nYou have prepared the following set of test cases:",
        tableHtml: '<table class="question-table"><thead><tr><th>Test Case</th><th>Final result</th><th>Final grade</th></tr></thead><tbody><tr><td>TC1</td><td>91</td><td>excellent</td></tr><tr><td>TC2</td><td>50</td><td>failed</td></tr><tr><td>TC3</td><td>81</td><td>very good</td></tr><tr><td>TC4</td><td>60</td><td>fair</td></tr><tr><td>TC5</td><td>70</td><td>satisfactory</td></tr><tr><td>TC6</td><td>80</td><td>good</td></tr></tbody></table>',
        stemAfterTable: "What is the 2-value boundary value analysis (BVA) coverage for the final result that is achieved with the existing test cases?",
        options: [
            { key: "a", text: "50%" },
            { key: "b", text: "60%" },
            { key: "c", text: "33.3%" },
            { key: "d", text: "100%" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. There are 12 boundary values: 0, 50, 51, 60, 61, 70, 71, 80, 81, 90, 91, and 100. The test cases cover six of them (50, 60, 70, 80, 81, 91). Therefore coverage is 6/12 = 50%.",
            b: "Is not correct.",
            c: "Is not correct.",
            d: "Is not correct."
        }
    },
    {
        id: "Q22", chapter: 4, lo: "FL-4.2.3", kLevel: "K3", points: 1, exam: "A", isMultiSelect: false,
        scenario: "Your favorite bicycle daily rental store has just introduced a new Customer Relationship Management system and asked you to test it. The implemented features are:\n\u2022 Anyone can rent a bicycle, but members receive a 20% discount\n\u2022 However, if the return deadline is missed, the discount is no longer available\n\u2022 After 15 rentals, members get a gift: a T-Shirt",
        tableHtml: '<table class="question-table"><thead><tr><th>Conditions</th><th>R1</th><th>R2</th><th>R3</th><th>R4</th><th>R5</th><th>R6</th><th>R7</th><th>R8</th></tr></thead><tbody><tr><td>Being a member</td><td>T</td><td>T</td><td>T</td><td>T</td><td>F</td><td>F</td><td>F</td><td>F</td></tr><tr><td>Missed deadline</td><td>T</td><td>F</td><td>T</td><td>F</td><td>T</td><td>F</td><td>F</td><td>T</td></tr><tr><td>15th rental</td><td>F</td><td>F</td><td>T</td><td>T</td><td>F</td><td>F</td><td>T</td><td>T</td></tr><tr><td colspan="9"><strong>Actions</strong></td></tr><tr><td>20% discount</td><td></td><td>X</td><td></td><td>X</td><td></td><td></td><td></td><td></td></tr><tr><td>Gift T-Shirt</td><td></td><td></td><td>X</td><td>X</td><td></td><td></td><td>X</td><td></td></tr></tbody></table>',
        stemAfterTable: "Based ONLY on the feature description, which of the above rules describes an impossible situation?",
        options: [
            { key: "a", text: "R4" },
            { key: "b", text: "R2" },
            { key: "c", text: "R6" },
            { key: "d", text: "R8" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. A member without a missed deadline can get a discount and a gift T-Shirt after 15 bicycle rentals.",
            b: "Is not correct. A member without a missed deadline can get a discount but no gift T-Shirt until they rented a bicycle 15 times.",
            c: "Is not correct. Non-members cannot get a discount, even if they did not miss a deadline yet.",
            d: "Is correct. No discount as a non-member that has also missed a deadline, but only members can receive a gift T-Shirt. Hence, the action is not correct."
        }
    },
    {
        id: "Q23", chapter: 4, lo: "FL-4.2.4", kLevel: "K3", points: 1, exam: "A", isMultiSelect: false,
        scenario: "You test a system whose lifecycle is modeled by the state transition diagram shown below. The system starts in the INIT state and ends its operation in the OFF state.",
        tableHtml: '<div class="state-diagram"><svg viewBox="0 0 500 280" xmlns="http://www.w3.org/2000/svg"><defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#1e293b"/></marker></defs><rect x="20" y="110" width="80" height="40" rx="6" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/><text x="60" y="135" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e293b">INIT</text><rect x="180" y="30" width="80" height="40" rx="6" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/><text x="220" y="55" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e293b">READY</text><rect x="180" y="190" width="80" height="40" rx="6" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/><text x="220" y="215" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e293b">RUNNING</text><rect x="370" y="30" width="80" height="40" rx="6" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/><text x="410" y="55" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e293b">PAUSED</text><rect x="370" y="190" width="80" height="40" rx="6" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/><text x="410" y="215" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e293b">OFF</text><line x1="100" y1="120" x2="175" y2="55" stroke="#1e293b" stroke-width="2" marker-end="url(#arrow)"/><text x="120" y="78" font-size="12" fill="#475569">test</text><line x1="100" y1="140" x2="175" y2="205" stroke="#1e293b" stroke-width="2" marker-end="url(#arrow)"/><text x="120" y="185" font-size="12" fill="#475569">run</text><line x1="230" y1="70" x2="375" y2="195" stroke="#1e293b" stroke-width="2" marker-end="url(#arrow)"/><text x="320" y="120" font-size="12" fill="#475569">done</text><line x1="260" y1="210" x2="365" y2="210" stroke="#1e293b" stroke-width="2" marker-end="url(#arrow)"/><text x="310" y="205" font-size="12" fill="#475569">done</text><line x1="245" y1="190" x2="370" y2="65" stroke="#1e293b" stroke-width="2" marker-end="url(#arrow)"/><text x="325" y="140" font-size="12" fill="#475569">error</text><line x1="370" y1="50" x2="265" y2="50" stroke="#1e293b" stroke-width="2" marker-end="url(#arrow)"/><text x="320" y="42" font-size="12" fill="#475569">resume</text><line x1="260" y1="210" x2="370" y2="50" stroke="#1e293b" stroke-width="1.5" stroke-dasharray="0" marker-end="url(#arrow)"/><text x="280" y="140" font-size="12" fill="#475569" transform="rotate(0)">pause</text><line x1="360" y1="55" x2="275" y2="195" stroke="#1e293b" stroke-width="2" marker-end="url(#arrow)"/></svg></div>',
        stemAfterTable: "What is the MINIMAL number of test cases to achieve valid transitions coverage?",
        options: [
            { key: "a", text: "4" },
            { key: "b", text: "2" },
            { key: "c", text: "7" },
            { key: "d", text: "3" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is not correct.",
            c: "Is not correct.",
            d: "Is correct. We need at least three test cases. For example: TC1: test, done; TC2: run, error, done; TC3: run, pause, resume, pause, done."
        }
    },
    {
        id: "Q24", chapter: 4, lo: "FL-4.3.1", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "Your test suite achieved 100% statement coverage. What is the consequence of this fact?",
        options: [
            { key: "a", text: "Each instruction in the code that contains a defect has been executed at least once" },
            { key: "b", text: "Any test suite containing more test cases than your test suite will also achieve 100% statement coverage" },
            { key: "c", text: "Each path in the code has been executed at least once" },
            { key: "d", text: "Every combination of input values has been tested at least once" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. Since 100% statement coverage is achieved, every statement, including the ones with defects, must have been executed and evaluated at least once.",
            b: "Is not correct. Coverage depends on what is tested, not on the number of test cases.",
            c: "Is not correct. If there is a loop in the code there may be an infinite number of possible paths.",
            d: "Is not correct. Exhaustive testing is not possible."
        }
    },
    {
        id: "Q25", chapter: 4, lo: "FL-4.3.3", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "Which of the following is NOT true for white-box testing?",
        options: [
            { key: "a", text: "During white-box testing the entire software implementation is considered" },
            { key: "b", text: "White-box coverage metrics can help identify additional tests to increase code coverage" },
            { key: "c", text: "White-box test techniques can be used in static testing" },
            { key: "d", text: "White-box testing can help identify gaps in requirements implementation" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. This is true for white-box testing.",
            b: "Is not correct. This is true for white-box testing.",
            c: "Is not correct. This is true for white-box testing.",
            d: "Is correct. This is the weakness of white-box test techniques. They are not able to identify the missing implementation, because they are based solely on the test object structure, not on the requirements specification."
        }
    },
    {
        id: "Q26", chapter: 4, lo: "FL-4.4.1", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "Which of the following BEST describes the concept behind error guessing?",
        options: [
            { key: "a", text: "Error guessing involves using your knowledge and experience of defects found in the past and typical errors made by developers" },
            { key: "b", text: "Error guessing involves using your personal experience of development and the errors you made as a developer" },
            { key: "c", text: "Error guessing requires you to imagine that you are the user of the test object and to guess errors the user could make interacting with it" },
            { key: "d", text: "Error guessing requires you to rapidly duplicate the development task to identify the sort of errors a developer might make" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. The basic concept behind error guessing is that the tester tries to guess what errors may have been made by the developer and what defects may be in the test object based on past experience.",
            b: "Is not correct. Error guessing is not based on prior knowledge of development.",
            c: "Is not correct. Error guessing is not a usability technique.",
            d: "Is not correct. Duplicating the development task is impractical and is not error guessing."
        }
    },
    {
        id: "Q27", chapter: 4, lo: "FL-4.4.2", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        scenario: "In your project there has been a delay in the release of a brand-new application and test execution started late, but you have very detailed domain knowledge and good analytical skills. The full list of requirements has not yet been shared with the team, but management is asking for some test results to be presented.",
        stem: "Which test technique fits BEST in this situation?",
        options: [
            { key: "a", text: "Checklist-based testing" },
            { key: "b", text: "Error guessing" },
            { key: "c", text: "Exploratory testing" },
            { key: "d", text: "Branch testing" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. This is a new product. You probably do not have a checklist yet.",
            b: "Is not correct. This is a new product. You probably do not have enough information to make correct error guesses.",
            c: "Is correct. Exploratory testing is most useful when there are few known specifications and/or there is a pressing timeline for testing.",
            d: "Is not correct. Branch testing is time-consuming and does not involve domain knowledge."
        }
    },
    {
        id: "Q28", chapter: 4, lo: "FL-4.5.2", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "Which of the following BEST describes the way acceptance criteria can be documented?",
        options: [
            { key: "a", text: "Performing retrospectives to determine the actual needs of the stakeholders regarding a given user story" },
            { key: "b", text: "Using the given/when/then format to describe an example test condition related to a given user story" },
            { key: "c", text: "Using verbal communication to reduce the risk of misunderstanding the acceptance criteria by others" },
            { key: "d", text: "Documenting risks related to a given user story in a test plan to facilitate the risk-based testing of a given user story" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Retrospectives are used to capture lessons learned, not to document acceptance criteria.",
            b: "Is correct. This is the standard way to document acceptance criteria.",
            c: "Is not correct. Verbal communication does not allow to physically document the acceptance criteria.",
            d: "Is not correct. Acceptance criteria are the conditions that have to be fulfilled to decide if the user story is complete. Risks are not such conditions."
        }
    },
    {
        id: "Q29", chapter: 4, lo: "FL-4.5.3", kLevel: "K3", points: 1, exam: "A", isMultiSelect: false,
        scenario: "Consider the following user story:\n\nAs an Editor\nI want to review content before it is published\nso that I can ensure the grammar is correct\n\nand its acceptance criteria:\n\u2022 The user can log in to the content management system with \"Editor\" role\n\u2022 The editor can view existing content pages\n\u2022 The editor can edit the page content\n\u2022 The editor can add markup comments\n\u2022 The editor can save changes\n\u2022 The editor can reassign to the \"content owner\" role to make updates",
        stem: "Which of the following is the BEST example of an ATDD test for this user story?",
        options: [
            { key: "a", text: "Test if the editor can save the document after editing the page content" },
            { key: "b", text: "Test if the content owner can log in and make updates to the content" },
            { key: "c", text: "Test if the editor can schedule the edited content for publication" },
            { key: "d", text: "Test if the editor can reassign to another editor to make updates" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. This test covers two acceptance criteria: one about editing the document and one about saving changes.",
            b: "Is not correct. Acceptance criteria cover the editor activities, not the content owner activities.",
            c: "Is not correct. Scheduling the edited content for publication is not covered by the acceptance criteria.",
            d: "Is not correct. Acceptance criteria state about reassigning from an editor to the content owner, not to another editor."
        }
    },
    // Additional Chapter 4 questions
    {
        id: "A15", chapter: 4, lo: "FL-4.2.2", kLevel: "K3", points: 1, exam: "A", isMultiSelect: false,
        scenario: "A wine storage system uses a control device that measures the wine cell temperature T (measured in \u00B0C, rounded to the nearest degree) and alarms the user if it deviates from the optimal value of 12, according to the following rules:\n\u2022 if T = 12, the system says, \"optimal temperature\"\n\u2022 if T < 12, the system says, \"temperature is too low!\"\n\u2022 if T > 12, the system says, \"temperature is too high!\"\n\nYou want to use the 3-point boundary value analysis (BVA) to verify the behavior of the control device. A test input is a temperature in \u00B0C provided by the device.",
        stem: "What is the MINIMAL set of test inputs that achieves 100% of the desired coverage?",
        options: [
            { key: "a", text: "11, 12, 13" },
            { key: "b", text: "10, 12, 14" },
            { key: "c", text: "10, 11, 12, 13, 14" },
            { key: "d", text: "10, 11, 13, 14" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is not correct.",
            c: "Is correct. There are three equivalence partitions. The boundary values are 11, 12 and 13. In 3-point BVA, for each boundary, we test the boundary and both its neighbors: for 11 we test 10, 11, 12; for 12 we test 11, 12, 13; for 13 we test 12, 13, 14. Altogether: 10, 11, 12, 13, 14.",
            d: "Is not correct."
        }
    },
    {
        id: "A16", chapter: 4, lo: "FL-4.3.2", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "Which of the following statements about branch testing is CORRECT?",
        options: [
            { key: "a", text: "If a program includes only unconditional branches, then 100% branch coverage can be achieved without executing any test cases" },
            { key: "b", text: "If the test cases exercise all unconditional branches in the code, then 100% branch coverage is achieved" },
            { key: "c", text: "If 100% statement coverage is achieved, then 100% branch coverage is also achieved" },
            { key: "d", text: "If 100% branch coverage is achieved, then all decision outcomes in each decision statement in the code are exercised" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. At least one test case is still needed since there is at least one branch to be covered.",
            b: "Is not correct. Covering only unconditional branches does not imply covering all conditional branches.",
            c: "Is not correct. 100% branch coverage implies 100% statement coverage, not the other way around.",
            d: "Is correct. Each decision outcome corresponds to a conditional branch, so 100% branch coverage implies 100% coverage of the decision outcomes."
        }
    },
    {
        id: "A17", chapter: 4, lo: "FL-4.4.3", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        scenario: "You are testing a mobile application that allows customers to access and manage their bank accounts. You are running a test suite that involves evaluating each screen, and each field on each screen, against a general list of user interface best practices derived from a popular book on the topic that maximizes usability for such applications.",
        stem: "Which of the following options BEST categorizes the test technique you are using?",
        options: [
            { key: "a", text: "Black-box" },
            { key: "b", text: "Exploratory" },
            { key: "c", text: "Checklist-based" },
            { key: "d", text: "Error guessing" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is not correct.",
            c: "Is correct. Testing against a general list of best practices is checklist-based testing.",
            d: "Is not correct."
        }
    },
    {
        id: "A18", chapter: 4, lo: "FL-4.5.1", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "Which of the following BEST describes the collaborative approach to user story writing?",
        options: [
            { key: "a", text: "User stories are created by testers and developers and then accepted by business representatives" },
            { key: "b", text: "User stories are created by business representatives, developers, and testers together" },
            { key: "c", text: "User stories are created by business representatives and verified by developers and testers" },
            { key: "d", text: "User stories are created in a way that they are independent, negotiable, valuable, estimable, small, and testable" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is correct. User stories are created by business representatives, developers, and testers together.",
            c: "Is not correct.",
            d: "Is not correct. This describes the INVEST criteria, not the collaborative approach."
        }
    },

    // ==========================================
    // CHAPTER 5: Managing the Test Activities
    // ==========================================
    {
        id: "Q30", chapter: 5, lo: "FL-5.1.2", kLevel: "K1", points: 1, exam: "A", isMultiSelect: false,
        stem: "How do testers add value to iteration and release planning?",
        options: [
            { key: "a", text: "Testers determine the priority of the user stories to be developed" },
            { key: "b", text: "Testers focus only on the functional aspects of the system to be tested" },
            { key: "c", text: "Testers participate in the detailed risk identification and risk assessment of user stories" },
            { key: "d", text: "Testers guarantee the release of high-quality software through early test design during the release planning" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Priorities for user stories are determined by the business representative together with the development team.",
            b: "Is not correct. Testers focus on both functional and non-functional aspects.",
            c: "Is correct. This is one of the ways testers add value to iteration and release planning.",
            d: "Is not correct. Early test design is not part of release planning."
        }
    },
    {
        id: "Q31", chapter: 5, lo: "FL-5.1.3", kLevel: "K2", points: 1, exam: "A", isMultiSelect: true,
        stem: "Which TWO of the following options are the exit criteria for testing a system?",
        options: [
            { key: "a", text: "Test environment readiness" },
            { key: "b", text: "The ability to log in to the test object by the tester" },
            { key: "c", text: "Estimated defect density is reached" },
            { key: "d", text: "Requirements are translated into given/when/then format" },
            { key: "e", text: "Regression tests are automated" }
        ],
        correctAnswer: "Kn8x",
        instruction: "Select TWO options.",
        explanation: {
            a: "Is not correct. Test environment readiness is an entry criterion.",
            b: "Is not correct. This is an entry criterion.",
            c: "Is correct. Estimated defect density is a measure of diligence; hence it belongs to the exit criteria.",
            d: "Is not correct. Requirements translated into a given format belong to the entry criteria.",
            e: "Is correct. Automation of regression tests is a completion criterion; hence it belongs to the exit criteria."
        }
    },
    {
        id: "Q32", chapter: 5, lo: "FL-5.1.4", kLevel: "K3", points: 1, exam: "A", isMultiSelect: false,
        scenario: "Your team uses the three-point estimation technique to estimate the test effort for a new high-risk feature. The following estimates were made:\n\u2022 Most optimistic estimation: 2 person-hours\n\u2022 Most likely estimation: 11 person-hours\n\u2022 Most pessimistic estimation: 14 person-hours",
        stem: "What is the final estimate?",
        options: [
            { key: "a", text: "9 person-hours" },
            { key: "b", text: "14 person-hours" },
            { key: "c", text: "11 person-hours" },
            { key: "d", text: "10 person-hours" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is not correct.",
            c: "Is not correct.",
            d: "Is correct. E = (optimistic + 4*most likely + pessimistic)/6 = (2 + 4*11 + 14)/6 = 60/6 = 10 person-hours."
        }
    },
    {
        id: "Q33", chapter: 5, lo: "FL-5.1.5", kLevel: "K3", points: 1, exam: "A", isMultiSelect: false,
        scenario: "You are testing a mobile application that allows users to find a nearby restaurant based on the type of food they want to eat. Consider the following list of test cases, priorities, and dependencies:",
        tableHtml: '<table class="question-table"><thead><tr><th>Test case number</th><th>Test condition covered</th><th>Priority</th><th>Logical dependency</th></tr></thead><tbody><tr><td>TC 001</td><td>Select type of food</td><td>3</td><td>none</td></tr><tr><td>TC 002</td><td>Select restaurant</td><td>2</td><td>TC 001</td></tr><tr><td>TC 003</td><td>Get direction</td><td>1</td><td>TC 002</td></tr><tr><td>TC 004</td><td>Call restaurant</td><td>2</td><td>TC 002</td></tr><tr><td>TC 005</td><td>Make reservation</td><td>3</td><td>TC 002</td></tr></tbody></table>',
        stemAfterTable: "Which of the following test cases should be executed as the third one?",
        options: [
            { key: "a", text: "TC 003" },
            { key: "b", text: "TC 005" },
            { key: "c", text: "TC 002" },
            { key: "d", text: "TC 001" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. TC 001 must come first (no dependency), followed by TC 002 (depends on TC 001), then TC 003 (highest priority among remaining, depends on TC 002).",
            b: "Is not correct.",
            c: "Is not correct.",
            d: "Is not correct."
        }
    },
    {
        id: "Q34", chapter: 5, lo: "FL-5.1.7", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "Consider the following test categories (1-4) and agile testing quadrants (A-D):",
        stemList: [
            "1. Usability testing",
            "2. Component testing",
            "3. Functional testing",
            "4. Reliability testing",
            "",
            "A. Agile testing quadrant Q1: technology facing, supporting the development team",
            "B. Agile testing quadrant Q2: business facing, supporting the development team",
            "C. Agile testing quadrant Q3: business facing, critique the product",
            "D. Agile testing quadrant Q4: technology facing, critique the product"
        ],
        stemAfterList: "How do the following test categories map onto the agile testing quadrants?",
        options: [
            { key: "a", text: "1C, 2A, 3B, 4D" },
            { key: "b", text: "1D, 2A, 3C, 4B" },
            { key: "c", text: "1C, 2B, 3D, 4A" },
            { key: "d", text: "1D, 2B, 3C, 4A" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. Usability testing is Q3 (1C), Component testing is Q1 (2A), Functional testing is Q2 (3B), Reliability testing is Q4 (4D).",
            b: "Is not correct.",
            c: "Is not correct.",
            d: "Is not correct."
        }
    },
    {
        id: "Q35", chapter: 5, lo: "FL-5.2.4", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        scenario: "During a risk analysis the following risk was identified and assessed:\n\u2022 Risk: Response time is too long to generate a report\n\u2022 Risk likelihood: medium; risk impact: high\n\u2022 Response to risk:\n  \u2013 An independent test team performs performance efficiency testing during system testing\n  \u2013 A selected sample of end users performs alpha testing and beta testing before the release",
        stem: "What measure is proposed to be taken in response to this analyzed risk?",
        options: [
            { key: "a", text: "Risk acceptance" },
            { key: "b", text: "Contingency plan" },
            { key: "c", text: "Risk mitigation" },
            { key: "d", text: "Risk transfer" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. We do not accept the risk; concrete actions are proposed.",
            b: "Is not correct. No contingency plans are proposed.",
            c: "Is correct. The proposed actions are related to testing, which is a form of risk mitigation.",
            d: "Is not correct. Risk is not transferred but mitigated."
        }
    },
    {
        id: "Q36", chapter: 5, lo: "FL-5.3.3", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "Which work product can be used by an agile team to show the amount of work that has been completed and the amount of total work remaining for a given iteration?",
        options: [
            { key: "a", text: "Acceptance criteria" },
            { key: "b", text: "Defect report" },
            { key: "c", text: "Test completion report" },
            { key: "d", text: "Burndown chart" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Acceptance criteria are the conditions used to decide whether the user story is ready.",
            b: "Is not correct. Defect reports inform about defects, not work progress.",
            c: "Is not correct. Test completion report is created after the iteration is finished.",
            d: "Is correct. Burndown charts are a graphical representation of work left to do versus time remaining."
        }
    },
    {
        id: "Q37", chapter: 5, lo: "FL-5.4.1", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "You need to update one of the automated test scripts to be in line with a new requirement. Which process indicates that you create a new version of the test script in the test repository?",
        options: [
            { key: "a", text: "Traceability management" },
            { key: "b", text: "Maintenance testing" },
            { key: "c", text: "Configuration management" },
            { key: "d", text: "Requirements engineering" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Traceability is the relationship between two or more work products.",
            b: "Is not correct. Maintenance testing is about testing changes; it is not related closely to versioning.",
            c: "Is correct. Configuration management may involve version control of all test items.",
            d: "Is not correct. Requirements engineering is about elicitation, documentation, and management of requirements."
        }
    },
    {
        id: "Q38", chapter: 5, lo: "FL-5.5.1", kLevel: "K3", points: 1, exam: "A", isMultiSelect: false,
        scenario: "You received the following defect report from the developers stating that the anomaly described in this test report is not reproducible.",
        tableHtml: '<div class="defect-report"><div class="defect-header"><strong>Application hangs up</strong><br>2022-May-03 \u2013 John Doe \u2013 Rejected</div><div class="defect-body">The application hangs up after entering "Test input: $" in the Name field on the new user creation screen. Tried to log off, log in with test_admin01 account, same issue. Tried with other test admin accounts, same issue. No error message received; log (see attached) contains fatal error notification. Based on the test case TC-1305, the application should accept the provided input and create the user. Please fix with high priority, this feature is related to REQ-0012, which is a critical new business requirement.</div></div>',
        stemAfterTable: "What critical information is MISSING from this test report that would have been useful for the developers?",
        options: [
            { key: "a", text: "Expected result and actual result" },
            { key: "b", text: "References and defect status" },
            { key: "c", text: "Test environment and test item" },
            { key: "d", text: "Priority and severity" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. The expected result and actual result are already in the report.",
            b: "Is not correct. There is a reference to the test case and requirement, and the defect status is shown as rejected.",
            c: "Is correct. We do not know in which test environment the anomaly was detected, and we also do not know which application (and its version) is affected.",
            d: "Is not correct. The defect report states urgency and impact information."
        }
    },
    // Additional Chapter 5 questions
    {
        id: "A19", chapter: 5, lo: "FL-5.1.1", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        scenario: "Consider the following part of a test plan.\n\nTesting will be performed using component testing and component integration testing. The regulations require to demonstrate that 100% branch coverage is achieved for each component classified as critical.",
        stem: "Which part of the test plan does this part belong to?",
        options: [
            { key: "a", text: "Communication" },
            { key: "b", text: "Risk register" },
            { key: "c", text: "Context of testing" },
            { key: "d", text: "Test approach" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is not correct.",
            c: "Is not correct.",
            d: "Is correct. The test approach describes how testing will be performed, including test levels and coverage criteria."
        }
    },
    {
        id: "A20", chapter: 5, lo: "FL-5.1.4", kLevel: "K3", points: 1, exam: "A", isMultiSelect: false,
        scenario: "Your team uses planning poker to estimate the test effort for a newly required feature. There is a rule in your team that if there is no time to reach full agreement and the variation in the results is small, rules like \"accept the number with the most votes\" can be applied.\n\nAfter two rounds, the consensus was not reached, so the third round was initiated.",
        tableHtml: '<table class="question-table"><thead><tr><th></th><th colspan="7">Team members\u2019 estimations</th></tr></thead><tbody><tr><td><strong>Round 1</strong></td><td>21</td><td>2</td><td>5</td><td>34</td><td>13</td><td>8</td><td>2</td></tr><tr><td><strong>Round 2</strong></td><td>13</td><td>8</td><td>8</td><td>34</td><td>13</td><td>8</td><td>5</td></tr><tr><td><strong>Round 3</strong></td><td>13</td><td>8</td><td>13</td><td>13</td><td>13</td><td>13</td><td>8</td></tr></tbody></table>',
        stemAfterTable: "Which of the following is the BEST example of the next step?",
        options: [
            { key: "a", text: "The product owner has to step in and make a final decision" },
            { key: "b", text: "Accept 13 as the final test estimate as this has most of the votes" },
            { key: "c", text: "No further action is needed. Consensus has been reached" },
            { key: "d", text: "Remove the new feature from the current release because consensus has not been reached" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is correct. The variation is small (only 8 and 13), and 13 has the most votes (5 out of 7).",
            c: "Is not correct. Full consensus has not been reached as two members still estimate 8.",
            d: "Is not correct."
        }
    },
    {
        id: "A21", chapter: 5, lo: "FL-5.1.6", kLevel: "K1", points: 1, exam: "A", isMultiSelect: false,
        stem: "Which of the following is TRUE regarding the test pyramid?",
        options: [
            { key: "a", text: "It emphasizes having far more tests at the lower test levels" },
            { key: "b", text: "It suggests that each low-level test checks a large part of the functionality" },
            { key: "c", text: "It describes distribution of test types across the SDLC" },
            { key: "d", text: "It has no impact on the construction of automated tests" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. The test pyramid emphasizes having far more tests at the lower test levels (e.g., unit/component tests).",
            b: "Is not correct.",
            c: "Is not correct.",
            d: "Is not correct."
        }
    },
    {
        id: "A22", chapter: 5, lo: "FL-5.2.1", kLevel: "K1", points: 1, exam: "A", isMultiSelect: false,
        scenario: 'During risk analysis the team considered the following risk: "The system allows too high a discount for a customer". The team estimated the risk impact to be very high.',
        stem: "What can one say about the risk likelihood?",
        options: [
            { key: "a", text: "It is also very high. High risk impact always implies high risk likelihood" },
            { key: "b", text: "It is very low. High risk impact always implies low risk likelihood" },
            { key: "c", text: "One cannot say anything about risk likelihood. Risk impact and risk likelihood are independent." },
            { key: "d", text: "Risk likelihood is not important with such a high-risk impact. One does not need to define it." }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is not correct.",
            c: "Is correct. Risk impact and risk likelihood are independent.",
            d: "Is not correct."
        }
    },
    {
        id: "A23", chapter: 5, lo: "FL-5.2.2", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "The following list contains risks that have been identified for a new software product to be developed:",
        stemList: [
            "i. Management moves two experienced testers to another project",
            "ii. The system does not comply with security standards",
            "iii. System response time exceeds user requirements",
            "iv. Stakeholders have inaccurate expectations",
            "v. Disabled people have problems when using the system"
        ],
        stemAfterList: "Which of them are project risks?",
        options: [
            { key: "a", text: "i, iv are project risks" },
            { key: "b", text: "iv, v are project risks" },
            { key: "c", text: "i, iii are project risks" },
            { key: "d", text: "ii, v are project risks" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. Management moving testers (i) and inaccurate stakeholder expectations (iv) are project risks. The others (ii, iii, v) are product risks.",
            b: "Is not correct.",
            c: "Is not correct.",
            d: "Is not correct."
        }
    },
    {
        id: "A24", chapter: 5, lo: "FL-5.2.3", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "Which of the following is an example of how product risk analysis influences thoroughness and scope of testing?",
        options: [
            { key: "a", text: "The test manager monitors and reports the level of all known risks on a daily basis so the stakeholders can make an informed decision on the release date" },
            { key: "b", text: 'One of the identified risks was "Lack of support of open-source databases", so the team decided to integrate the system with an open-source database' },
            { key: "c", text: "During the quantitative risk analysis, the team estimated the total level of all identified risks and reported it as the total residual risk before testing" },
            { key: "d", text: "Risk assessment revealed a very high level of performance risks, so it was decided to perform detailed performance efficiency testing early in the SDLC" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is not correct.",
            c: "Is not correct.",
            d: "Is correct. Risk assessment revealed high performance risks, so detailed performance testing was planned early \u2013 this is how risk analysis influences testing scope."
        }
    },
    {
        id: "A25", chapter: 5, lo: "FL-5.3.1", kLevel: "K1", points: 1, exam: "A", isMultiSelect: true,
        stem: "Which TWO of the following options are common metrics used for reporting on the quality level of the test object?",
        options: [
            { key: "a", text: "Number of defects found during system testing" },
            { key: "b", text: "Total effort on test design divided by the number of designed test cases" },
            { key: "c", text: "Number of executed test procedures" },
            { key: "d", text: "Number of defects found divided by the size of a work product" },
            { key: "e", text: "Time needed to repair a defect" }
        ],
        correctAnswer: "KH8w",
        instruction: "Select TWO options.",
        explanation: {
            a: "Is correct. Number of defects found is a common metric for quality level.",
            b: "Is not correct. This measures test design efficiency, not quality level.",
            c: "Is not correct. This measures test execution progress, not quality level.",
            d: "Is correct. Defect density (defects per size) is a common quality metric.",
            e: "Is not correct. This measures repair efficiency, not quality level."
        }
    },
    {
        id: "A26", chapter: 5, lo: "FL-5.3.2", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "Which of the following pieces of information contained in a test progress report is the LEAST useful for business representatives?",
        options: [
            { key: "a", text: "Impediments to testing" },
            { key: "b", text: "Branch coverage achieved" },
            { key: "c", text: "Test progress" },
            { key: "d", text: "New risks within the test cycle" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Impediments to testing can affect delivery schedules, which business representatives care about.",
            b: "Is correct. Branch coverage is a technical metric that is the least useful for business representatives.",
            c: "Is not correct. Test progress is relevant to business representatives.",
            d: "Is not correct. New risks are relevant to business representatives."
        }
    },

    // ==========================================
    // CHAPTER 6: Test Tools
    // ==========================================
    {
        id: "Q39", chapter: 6, lo: "FL-6.1.1", kLevel: "K2", points: 1, exam: "A", isMultiSelect: false,
        stem: "Which test activity does a data preparation tool support?",
        options: [
            { key: "a", text: "Test monitoring and test control" },
            { key: "b", text: "Test analysis" },
            { key: "c", text: "Test design and test implementation" },
            { key: "d", text: "Test completion" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Test monitoring involves checking activities and comparing progress against the test plan.",
            b: "Is not correct. Test analysis includes analysis of the test basis to identify test conditions.",
            c: "Is correct. Test design and implementation can both include the identification, creation or acquisition of the testware necessary for test execution (e.g., test data).",
            d: "Is not correct. Test completion activities occur at project milestones."
        }
    },
    {
        id: "Q40", chapter: 6, lo: "FL-6.2.1", kLevel: "K1", points: 1, exam: "A", isMultiSelect: false,
        stem: "Which item correctly identifies a potential risk of performing test automation?",
        options: [
            { key: "a", text: "It may introduce unknown regressions in production" },
            { key: "b", text: "Sufficient efforts to maintain testware may not be properly allocated" },
            { key: "c", text: "Testing tools and associated testware may not be sufficiently relied upon" },
            { key: "d", text: "It may reduce the time allocated for manual testing" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Test automation does not introduce unknown regressions in production.",
            b: "Is correct. Wrong allocation of effort to maintain testware is a risk.",
            c: "Is not correct. Test tools must be selected so that they and their testware can be relied upon.",
            d: "Is not correct. The primary goal of test automation is to reduce manual testing. This is a benefit, not a risk."
        }
    },

    // ========================================
    // EXAM SAMPLE B - 40 Questions
    // ========================================

    // Chapter 1: Fundamentals of Testing (BQ1-BQ8)
    {
        id: "BQ1", chapter: 1, lo: "FL-1.2.1", kLevel: "K2", points: 1, exam: "B", isMultiSelect: false,
        stem: "Which of the following is an example of why testing is necessary?",
        options: [
            { key: "a", text: "Dynamic testing increases quality by causing test objects to fail in ways that could never be achieved by the users" },
            { key: "b", text: "Static testing is used by developers to identify failures in their code earlier than can be achieved through dynamic testing" },
            { key: "c", text: "Static analysis provides evidence to customers that the elements of the system that provide no outputs are fit for release" },
            { key: "d", text: "Reviews increase the quality of requirements specifications and lead to fewer changes being needed in derived work products" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. It is often possible to use dynamic testing to cause a test object to fail in ways that could never be achieved by the users, such as by using fault injection. However, if the failure can never occur with real end users, then identifying it is not especially valuable as testing is ultimately aimed at improving the work product for the end users.",
            b: "Is not correct. Static testing in the form of static analysis is used by developers to identify defects in their code earlier than can be achieved through dynamic testing. Note, however, that static testing (and static analysis) is used to detect defects, not failures, which are found by dynamic testing.",
            c: "Is not correct. Static analysis directly detects defects in code, and this is normally information for the developer, not the customer.",
            d: "Is correct. Reviews are a form of static testing that can be applied from the very start of the software development lifecycle and are used to find defects that can be removed before subsequent development activities waste effort on faulty requirements."
        }
    },
    {
        id: "BQ2", chapter: 1, lo: "FL-1.2.2", kLevel: "K1", points: 1, exam: "B", isMultiSelect: false,
        stem: "Which of the following statements about quality assurance (QA) and/or quality control (QC) is correct?",
        options: [
            { key: "a", text: "QA is performed as part of testing" },
            { key: "b", text: "Testing is performed as part of QC" },
            { key: "c", text: "Testing is another term for QC" },
            { key: "d", text: "Testing is performed as part of QA" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. QA concentrates on process improvement and implementation, using a preventive approach to avoid errors and defects, while testing is a form of QC that is used to detect defects.",
            b: "Is correct. QC aims to achieve appropriate levels of quality by focusing on identifying and correcting product defects. Testing is a significant part of QC and helps to uncover these defects.",
            c: "Is not correct. Although testing is a significant part of QC and helps to uncover defects, other (non-testing) techniques utilized in QC include formal methods like model checking and proof of correctness, as well as simulation and prototyping.",
            d: "Is not correct. QA concentrates on process improvement and implementation, using a preventive approach to avoid errors and defects, while testing is a form of QC that is used to detect defects."
        }
    },
    {
        id: "BQ3", chapter: 1, lo: "FL-1.3.1", kLevel: "K2", points: 1, exam: "B", isMultiSelect: false,
        stem: "One of the \u2018principles of testing\u2019 states that exhaustive testing is impossible. Which of the following is an example of addressing this principle in practice?",
        options: [
            { key: "a", text: "Creating test cases that cover every possible specified output" },
            { key: "b", text: "Documenting all possible test input variations and prioritizing these based on importance" },
            { key: "c", text: "Starting testing as early as possible with reviews and other static testing approaches" },
            { key: "d", text: "Using equivalence partitioning and boundary value analysis to generate test cases" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. The principle states that it is not feasible to test everything except in trivial cases. Testing every possible expected result will not address this problem as the relationship between inputs and expected results can be different for each test object.",
            b: "Is not correct. The principle states that it is not feasible to test every possible variation of inputs in all different circumstances. For non-trivial systems there is a practically infinite number. Therefore, documenting all possible input variations would be impractical.",
            c: "Is not correct. Starting testing as early as possible with reviews and other static testing approaches will not address the problem of there being too many possible test cases. The \u2018early testing saves time and money\u2019 principle is concerned with fixing defects early on.",
            d: "Is correct. The use of equivalence partitioning and boundary value analysis to generate test cases is one way to address the principle as these test techniques provide a systematic way to derive a finite subset of all possible test cases."
        }
    },
    {
        id: "BQ4", chapter: 1, lo: "FL-1.4.1", kLevel: "K2", points: 1, exam: "B", isMultiSelect: false,
        stem: "Which test activity involves working with test data requirements, test conditions, test environment requirements and test cases?",
        options: [
            { key: "a", text: "Test design" },
            { key: "b", text: "Test execution" },
            { key: "c", text: "Test analysis" },
            { key: "d", text: "Test implementation" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. Test design involves using test conditions to create test cases and other necessary testware, such as test data requirements and test charters for exploratory testing. Test environment requirements are also specified.",
            b: "Is not correct. Test execution involves executing test cases (as part of test procedures), however it does not directly cover the other testware mentioned in the question.",
            c: "Is not correct. Test analysis is used to identify the features that require testing. The test basis is analyzed and defined as test conditions. While this activity involves working with test conditions, it does not cover the other testware mentioned.",
            d: "Is not correct. Test implementation includes the generation of test procedures, such as manual and automated test scripts, which are created from test cases. While this activity involves explicitly working with test cases, it does not cover test conditions."
        }
    },
    {
        id: "BQ5", chapter: 1, lo: "FL-1.4.2", kLevel: "K2", points: 1, exam: "B", isMultiSelect: false,
        stem: "Which of the following is MOST likely to impact how testing is performed for a given test object?",
        options: [
            { key: "a", text: "The average level of experience of the organization\u2019s marketing team" },
            { key: "b", text: "The knowledge of users that a new system is being developed for them" },
            { key: "c", text: "The number of years\u2019 experience of the members of the test team" },
            { key: "d", text: "The end user\u2019s organizational structure for a commercial music streaming application" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. The organization\u2019s marketing team is unlikely to perform much testing, so their average level of experience is not likely to impact how testing is performed.",
            b: "Is not correct. The level of knowledge of users that a new system is being built for them is unlikely to affect how testing is performed.",
            c: "Is correct. The number of years\u2019 experience of the members of the test team will help to determine the capabilities and knowledge that the team members will apply when they are testing.",
            d: "Is not correct. The organizational structure of the different end users will change between users and may not even be known when the application is being tested."
        }
    },
    {
        id: "BQ6", chapter: 1, lo: "FL-1.4.4", kLevel: "K2", points: 1, exam: "B", isMultiSelect: false,
        stem: "Which of the following statements is a CORRECT example of the value of traceability?",
        options: [
            { key: "a", text: "Traceability between the mitigated risks and test cases that passed provides a means of determining the level of residual risk" },
            { key: "b", text: "Traceability between user requirements and test results provides a means of measuring project progress against business goals" },
            { key: "c", text: "Traceability between testers and test cases that failed provides a means of determining the skill level of the testers" },
            { key: "d", text: "Traceability between the identified risks and written test conditions provides a means of determining which risks are worth testing" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Traceability between the mitigated risks and test cases that passed provides little information, because to be mitigated the risks would need to have a corresponding test case that passed. To assess residual risk, traceability between all risks and test results needs to be available.",
            b: "Is correct. Traceability between user requirements and test results provides an indication of which user requirements have been tested and so provides a means of measuring project progress against business goals.",
            c: "Is not correct. It is not clear that test cases that failed provide an indication of tester\u2019s skills any more than test cases that passed. Such measurement can be counter-productive.",
            d: "Is not correct. Traceability between the identified risks and written test conditions provides a means of determining which further test conditions need to be written, not which risks are worth testing."
        }
    },
    {
        id: "BQ7", chapter: 1, lo: "FL-1.5.1", kLevel: "K2", points: 1, exam: "B", isMultiSelect: false,
        stem: "Which of the following is MOST likely to be an example of a tester using a generic skill when testing?",
        options: [
            { key: "a", text: "The tester\u2019s deep knowledge of a variety of computer games meant that they got on well with one of the developers who was also into gaming" },
            { key: "b", text: "The tester was a former pilot and was better able to understand the acceptance criteria for the helicopter control system" },
            { key: "c", text: "The tester previously worked as a programmer and used their skills in this area to better communicate with the business analysts" },
            { key: "d", text: "The tester was very careful not to make mistakes when they methodically generated test cases prior to starting their exploratory testing session" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Strong communication skills, active listening, and teamwork abilities enable a tester to interact effectively with all stakeholders, however a deep knowledge of computer games that allowed them to get on well with one developer is not an example of a generic skill useful to testers.",
            b: "Is correct. Domain knowledge that can be used to understand and communicate with end-users and business representatives is one of the generic skills required by testers. A tester with experience as a pilot would make them better able to appreciate the acceptance criteria for the helicopter control system.",
            c: "Is not correct. Although programming skills could be considered as technical knowledge which can increase efficiency when utilizing some test tools, it is unlikely that these skills would improve their communication with business analysts.",
            d: "Is not correct. Although thoroughness, attention to detail, curiosity, and a methodical approach are all useful generic skills for testers, it is doubtful they would be generating test cases prior to starting exploratory testing, as test cases are generated during the testing in exploratory testing."
        }
    },
    {
        id: "BQ8", chapter: 1, lo: "FL-1.5.2", kLevel: "K1", points: 1, exam: "B", isMultiSelect: false,
        stem: "Which of the following is an advantage of the whole-team approach?",
        options: [
            { key: "a", text: "It allows team members to take on any role at any time" },
            { key: "b", text: "It only needs a single team to support the complete development project" },
            { key: "c", text: "It embeds business representatives alongside developers in the same team" },
            { key: "d", text: "It generates a team synergy that benefits the entire project" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. The whole-team approach allows any team member with the requisite skills and knowledge to undertake any task, however that does not mean that team members can take on any role at any time.",
            b: "Is not correct. The whole-team approach applies to how a single team works; it does not cover how multiple teams are supposed to work on larger projects.",
            c: "Is not correct. The whole-team approach does not expect every team member to be involved in every important decision.",
            d: "Is correct. By leveraging the diverse skill sets of each team member most effectively, the whole-team approach fosters superior team dynamics, promotes robust communication and collaboration, and generates a team synergy that benefits the entire project."
        }
    },

    // Chapter 2: Testing Throughout the SDLC (BQ9-BQ14)
    {
        id: "BQ9", chapter: 2, lo: "FL-2.1.1", kLevel: "K2", points: 1, exam: "B", isMultiSelect: false,
        stem: "Which of the following statements about the chosen software development lifecycle is CORRECT?",
        options: [
            { key: "a", text: "If agile software development is used, automation of system tests replaces the need for regression testing" },
            { key: "b", text: "If a sequential development model is used, then the dynamic testing is typically restricted to later in the lifecycle" },
            { key: "c", text: "If an iterative development model is used, then component testing is typically performed manually by developers" },
            { key: "d", text: "If an incremental development model is used, then static testing is done in early increments and dynamic testing in later increments" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. In agile software development, deliverables are produced in each iteration, and the frequent delivery of increments necessitates extensive regression testing. The regression testing cannot be replaced by automation of system tests.",
            b: "Is correct. If a sequential development model is used, then early in the software development lifecycle no code is available for execution, and so during this time static testing is performed. Later in the lifecycle, when code is available, dynamic testing is possible.",
            c: "Is not correct. If an iterative development model is used, then component tests may well be used for regression testing for each iteration. There is a strong argument for automating these component tests.",
            d: "Is not correct. In most incremental development models, deliverables are produced in each increment, requiring both static testing and dynamic testing at all test levels for each increment delivered."
        }
    },
    {
        id: "BQ10", chapter: 2, lo: "FL-2.1.2", kLevel: "K1", points: 1, exam: "B", isMultiSelect: false,
        stem: "Which of the following is a good testing practice that applies to all software development lifecycles?",
        options: [
            { key: "a", text: "Testers should review work products as part of the next development phase" },
            { key: "b", text: "Testers should review work products as soon as drafts are available" },
            { key: "c", text: "Testers should review work products before test analysis and test design begin" },
            { key: "d", text: "Testers should review work products immediately after they are published" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Testers should review work products as soon as drafts are available to enable early testing as part of a shift-left approach. If they waited until the next development phase, then unnecessary work could be started on unreviewed, flawed work products.",
            b: "Is correct. Testers should review work products as soon as drafts are available to enable early testing as part of a shift-left approach.",
            c: "Is not correct. Testers typically review work products that form the test basis as part of test analysis, not before test analysis and test design.",
            d: "Is not correct. Testers should review work products as soon as drafts are available. Waiting until they are published means that any defects found by tester\u2019s review will be in the published document."
        }
    },
    {
        id: "BQ11", chapter: 2, lo: "FL-2.1.3", kLevel: "K1", points: 1, exam: "B", isMultiSelect: false,
        stem: "Which of the following is an example of a test-first approach to development?",
        options: [
            { key: "a", text: "Test-Driven Development" },
            { key: "b", text: "Coverage-Driven Development" },
            { key: "c", text: "Quality-Driven Development" },
            { key: "d", text: "Feature-Driven Development" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. Test-Driven Development (TDD) is a well-known example of a test-first approach to development.",
            b: "Is not correct. Coverage-Driven Development is not a correct example of a test-first approach to development.",
            c: "Is not correct. Quality-Driven Development is not a correct example of a test-first approach to development.",
            d: "Is not correct. Feature-Driven Development is not an example of a test-first approach to development, but is, instead, an agile software development methodology based around delivering features."
        }
    },
    {
        id: "BQ12", chapter: 2, lo: "FL-2.1.4", kLevel: "K2", points: 1, exam: "B", isMultiSelect: false,
        stem: "Which of the following statements about DevOps is CORRECT?",
        options: [
            { key: "a", text: "To speed up releases, continuous integration is used to encourage developers to submit code quickly without the need to complete component testing" },
            { key: "b", text: "To be able to update and release systems on a more frequent basis, many automated regression tests are required to reduce the risk of regression" },
            { key: "c", text: "To treat both developers and operations equally, the testers will allocate more effort to release testing by operations using a shift-right approach" },
            { key: "d", text: "To create increased synergy between testers, developers and operations, the testing must become fully automated with no manual testing" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. DevOps promotes a shift-left approach with high-quality code submission and component tests. Developers do need to complete component testing.",
            b: "Is correct. DevOps enhances testing in several ways, such as by providing fast feedback on code quality, automated regression testing that minimizes regression risk, and promoting a shift-left approach.",
            c: "Is not correct. Testers do not attempt to treat developers and operations equally by spending more time on release testing, although a shift-right approach may well be used.",
            d: "Is not correct. Automated processes like CI/CD in DevOps facilitate stable test environments and reduce the need for manual testing, however, there is a risk of overlooking the importance of manual testing, especially from a user\u2019s perspective."
        }
    },
    {
        id: "BQ13", chapter: 2, lo: "FL-2.2.1", kLevel: "K2", points: 1, exam: "B", isMultiSelect: false,
        stem: "Which of the following is MOST likely to be performed as part of system testing?",
        options: [
            { key: "a", text: "Security testing of a credit management system by an independent test team" },
            { key: "b", text: "Testing the interface of a currency exchange system with an external banking system" },
            { key: "c", text: "Beta testing of a remote learning system by courseware developers" },
            { key: "d", text: "Testing interactions between the user interface and database of a human resources system" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. System testing examines the behavior and capabilities of the complete system and covers non-functional testing of quality characteristics, which includes security testing. This type of testing is often performed by an independent test team.",
            b: "Is not correct. System integration testing examines the interfaces with other systems and external services.",
            c: "Is not correct. Beta testing is a type of acceptance testing performed at an external site by roles outside the development organization.",
            d: "Is not correct. Component integration testing involves testing the interactions between components of a system, such as the user interface and database."
        }
    },
    {
        id: "BQ14", chapter: 2, lo: "FL-2.2.3", kLevel: "K2", points: 1, exam: "B", isMultiSelect: false,
        stem: "Which of the following statements is CORRECT?",
        options: [
            { key: "a", text: "Regression tests increase in number as the project progresses, whereas the number of confirmation tests decreases as the project progresses" },
            { key: "b", text: "Regression tests are created and run when the test object is fixed, whereas confirmation tests are run whenever the test object is enhanced" },
            { key: "c", text: "Regression testing is concerned with checking that the operational environment remains unchanged, whereas confirmation testing is concerned with testing changes to the test object" },
            { key: "d", text: "Regression testing is concerned with adverse effects in unchanged code, whereas confirmation testing is concerned with testing changed code" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Regression tests increase in number as the project progresses, but the number of confirmation tests also typically increases as new confirmation tests are needed for each fix.",
            b: "Is not correct. It is the other way round. Confirmation tests are created and run when the test object is fixed, and regression tests are run whenever the test object is enhanced.",
            c: "Is not correct. Confirmation testing verifies that a defect has been fixed correctly. Regression testing ensures that changes (including changes to the operational environment) do not have negative effects on unchanged software.",
            d: "Is correct. Regression testing ensures that changes do not have negative effects on unchanged software. Confirmation testing verifies that a defect has been fixed \u2013 and so is concerned with changed code."
        }
    },

    // Chapter 3: Static Testing (BQ15-BQ18)
    {
        id: "BQ15", chapter: 3, lo: "FL-3.1.3", kLevel: "K2", points: 1, exam: "B", isMultiSelect: false,
        stem: "Which of the following is an example of a defect that can be found by static testing but NOT by dynamic testing?",
        options: [
            { key: "a", text: "Lack of usability provided through the user interface" },
            { key: "b", text: "Code with no path that reaches it" },
            { key: "c", text: "Poor response times for most of the expected users" },
            { key: "d", text: "Required features that are not implemented in the code" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. A lack of usability can also be identified by getting typical users to dynamically test the user interface and provide feedback.",
            b: "Is correct. A code review can detect code that cannot be reached by any path, however dynamic tests can only exercise reachable code and cannot determine that code cannot be reached.",
            c: "Is not correct. Poor response times are difficult to determine without executing the code, so dynamic testing could find this defect, but static testing is unlikely to.",
            d: "Is not correct. A review could detect unimplemented features, but dynamic testing could also determine that required features had not been implemented."
        }
    },
    {
        id: "BQ16", chapter: 3, lo: "FL-3.2.1", kLevel: "K1", points: 1, exam: "B", isMultiSelect: false,
        stem: "Which of the following is a benefit of early and frequent stakeholder feedback?",
        options: [
            { key: "a", text: "Managers are aware of which developers are less productive" },
            { key: "b", text: "It allows project managers to prioritize their stakeholder interactions" },
            { key: "c", text: "It facilitates early communication of potential quality issues" },
            { key: "d", text: "End users better understand why the delivery of the work product is delayed" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. The feedback is from stakeholders, not from developers, so this feedback is not likely to inform managers which developers are more or less productive.",
            b: "Is not correct. Early and frequent feedback from stakeholders is not used by project managers to prioritize how they interact with the different stakeholders.",
            c: "Is correct. Obtaining feedback from stakeholders early and often facilitates early communication of potential quality issues, can prevent misunderstandings about requirements, and ensures that changes in stakeholder requirements are understood sooner.",
            d: "Is not correct. Early and frequent feedback can prevent the development of a product that does not meet stakeholder needs. The feedback is from stakeholders, not to them."
        }
    },
    {
        id: "BQ17", chapter: 3, lo: "FL-3.2.2", kLevel: "K2", points: 1, exam: "B", isMultiSelect: false,
        stem: "Which of the following BEST matches the task descriptions and activities?",
        stemList: [
            "1. The quality characteristics to be evaluated and the exit criteria are selected",
            "2. Everyone has access to the work product",
            "3. Anomalies are identified in the work product",
            "4. Anomalies are discussed",
            "",
            "A. Individual review",
            "B. Review initiation",
            "C. Planning",
            "D. Communication and analysis"
        ],
        options: [
            { key: "a", text: "1B, 2C, 3D, 4A" },
            { key: "b", text: "1B, 2D, 3C, 4A" },
            { key: "c", text: "1C, 2A, 3B, 4D" },
            { key: "d", text: "1C, 2B, 3A, 4D" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is not correct.",
            c: "Is not correct.",
            d: "Is correct. The correct match is: 1C (Planning), 2B (Review initiation), 3A (Individual review), 4D (Communication and analysis)."
        }
    },
    {
        id: "BQ18", chapter: 3, lo: "FL-3.2.3", kLevel: "K1", points: 1, exam: "B", isMultiSelect: false,
        stem: "Which of the following BEST matches the roles and responsibilities?",
        stemList: [
            "1. Scribe",
            "2. Review leader",
            "3. Facilitator",
            "4. Manager",
            "",
            "A. Ensures the effective running of review meetings and the setting up a safe review environment",
            "B. Records review information, such as decisions and new anomalies found during the review meeting",
            "C. Decides what is to be reviewed and provides resources, such as staff and time for the review",
            "D. Takes overall responsibility for the review such as organizing when and where the review will take place"
        ],
        options: [
            { key: "a", text: "1A, 2B, 3D, 4C" },
            { key: "b", text: "1A, 2C, 3B, 4D" },
            { key: "c", text: "1B, 2D, 3A, 4C" },
            { key: "d", text: "1B, 2D, 3C, 4A" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is not correct.",
            c: "Is correct. The correct match is: 1B (Scribe records information), 2D (Review leader takes overall responsibility), 3A (Facilitator ensures effective running), 4C (Manager decides what to review and provides resources).",
            d: "Is not correct."
        }
    },

    // Chapter 4: Test Analysis and Design (BQ19-BQ29)
    {
        id: "BQ19", chapter: 4, lo: "FL-4.1.1", kLevel: "K2", points: 1, exam: "B", isMultiSelect: false,
        stem: "Which of the following statements BEST describes the difference between decision table testing and branch testing?",
        options: [
            { key: "a", text: "In decision table testing, the test cases are derived from the decision statements in the code. In branch testing, the test cases are derived from knowledge of the control flow of the test object." },
            { key: "b", text: "In decision table testing, the test cases are derived from the specification that describes the business logic. In branch testing the test cases are based on anticipation of potential defects in the source code." },
            { key: "c", text: "In decision table testing, the test cases are derived from knowledge of the control flow of the test object. In branch testing, test cases are derived from the specification that describes the business logic." },
            { key: "d", text: "In decision table testing, the test cases are independent of how the software is implemented. In branch testing, test cases can be created only after the design or implementation of the code." }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Decision table testing is a black-box test technique \u2013 the test cases are not based on the decisions in the source code.",
            b: "Is not correct. Anticipation of potential defects is used in error guessing, not in branch testing.",
            c: "Is not correct. Decision table testing is based on analysis of business logic, so it is a black-box test technique. Branch testing is a white-box test technique based on source code structure.",
            d: "Is correct. Decision table testing is a black-box test technique, so test cases are independent of how the software is implemented. Branch testing is a white-box test technique, so test cases can only be created after the design or implementation."
        }
    },
    {
        id: "BQ20", chapter: 4, lo: "FL-4.2.1", kLevel: "K3", points: 1, exam: "B", isMultiSelect: false,
        scenario: "Customers of the TestWash car wash chain have cards with a record of the number of washes they have bought so far. The initial value is 0. After entering the car wash, the system increases the number on the card by one. This value represents the number of the current wash. Based on this number the system decides what discount the customer is entitled to.\n\nFor every tenth wash the system gives a 10% discount, and for every twentieth wash, the system gives a further 40% discount (i.e., a 50% discount in total).",
        stem: "Which of the following sets of input data (understood as the numbers of the current wash) achieves the highest equivalence partition coverage?",
        options: [
            { key: "a", text: "19, 20, 30" },
            { key: "b", text: "11, 12, 20" },
            { key: "c", text: "1, 10, 50" },
            { key: "d", text: "10, 29, 30, 31" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. 19 covers the \u201cno discount\u201d partition, 20 covers the \u201c50% discount\u201d partition, and 30 covers the \u201c10% discount\u201d partition. These three values cover all three valid equivalence partitions.",
            b: "Is not correct. 11 and 12 cover the \u201cno discount\u201d partition, while 20 covers the \u201c50% discount\u201d partition, covering only two of three partitions.",
            c: "Is not correct. 1 covers the \u201cno discount\u201d partition, while 10 and 50 cover the \u201c10% discount\u201d partition. The \u201c50% discount\u201d partition is not covered.",
            d: "Is not correct. 29 and 31 cover the \u201cno discount\u201d partition, while 10 and 30 cover the \u201c10% discount\u201d partition. The \u201c50% discount\u201d partition is not covered."
        }
    },
    {
        id: "BQ21", chapter: 4, lo: "FL-4.2.2", kLevel: "K3", points: 1, exam: "B", isMultiSelect: false,
        scenario: "You are testing a form that verifies the correctness of the length of the password given as input. The form accepts a password with the correct length and rejects a password that is too short or too long. The password length is correct if it has between 6 and 12 characters inclusive. Otherwise, it is considered incorrect.\n\nAt first, the form is empty (password length = 0). You apply boundary value analysis to the \u201cpassword length\u201d variable.\n\nYour set of test cases achieves 100% 2-value boundary value coverage. The team decided that due to the high risk of this component, test cases should be added to ensure 100% 3-value boundary value coverage.",
        stem: "Which additional password lengths should be tested to achieve this?",
        options: [
            { key: "a", text: "4, 5, 13, 14" },
            { key: "b", text: "7, 11" },
            { key: "c", text: "1, 5, 13" },
            { key: "d", text: "1, 4, 7, 11, 14" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is not correct.",
            c: "Is not correct.",
            d: "Is correct. For 3-value BVA we need: 0, 1, 4, 5, 6, 7, 11, 12, 13, 14. Since 2-value BVA already covers 0, 5, 6, 12, 13, the additional values needed are 1, 4, 7, 11, and 14."
        }
    },
    {
        id: "BQ22", chapter: 4, lo: "FL-4.2.3", kLevel: "K3", points: 1, exam: "B", isMultiSelect: false,
        scenario: "The following decision table contains the rules for determining the risk of atherosclerosis.",
        tableHtml: '<table class="exam-table"><thead><tr><th></th><th>Rule 1</th><th>Rule 2</th><th>Rule 3</th><th>Rule 4</th><th>Rule 5</th></tr></thead><tbody><tr><td colspan="6"><strong>Conditions</strong></td></tr><tr><td>Cholesterol (mg/dl)</td><td>\u2264 124</td><td>\u2264 124</td><td>125 \u2013 200</td><td>125 \u2013 200</td><td>\u2265 201</td></tr><tr><td>Blood pressure (mm Hg)</td><td>\u2264 140</td><td>&gt; 140</td><td>\u2264 140</td><td>&gt; 140</td><td>\u2013</td></tr><tr><td colspan="6"><strong>Action</strong></td></tr><tr><td>Risk level</td><td>very low</td><td>low</td><td>medium</td><td>high</td><td>very high</td></tr></tbody></table><div class="scenario-text" style="margin-top:1rem;">You designed the test cases with the following input data:<br>TC1: Cholesterol = 125 mg/dl, Blood pressure = 141 mm Hg<br>TC2: Cholesterol = 200 mg/dl, Blood pressure = 201 mm Hg<br>TC3: Cholesterol = 124 mg/dl, Blood pressure = 201 mm Hg<br>TC4: Cholesterol = 109 mg/dl, Blood pressure = 200 mm Hg<br>TC5: Cholesterol = 201 mg/dl, Blood pressure = 140 mm Hg</div>',
        stemAfterTable: "What is the decision table coverage achieved by these test cases?",
        options: [
            { key: "a", text: "40%" },
            { key: "b", text: "60%" },
            { key: "c", text: "80%" },
            { key: "d", text: "100%" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is correct. TC1 and TC2 both cover Rule 4, TC3 and TC4 both cover Rule 2, TC5 covers Rule 5. So these five test cases cover three out of five columns, achieving (3/5)*100% = 60%.",
            c: "Is not correct.",
            d: "Is not correct."
        }
    },
    {
        id: "BQ23", chapter: 4, lo: "FL-4.2.4", kLevel: "K3", points: 1, exam: "B", isMultiSelect: false,
        scenario: "A storage system can store up to three elements and is modeled by the following state transition diagram. The variable N represents the number of currently stored elements.",
        tableHtml: '<div class="state-diagram"><svg viewBox="0 0 580 260" xmlns="http://www.w3.org/2000/svg"><defs><marker id="arrowB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#1e293b"/></marker></defs><ellipse cx="80" cy="130" rx="55" ry="30" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/><text x="80" y="135" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e293b">START</text><ellipse cx="280" cy="130" rx="55" ry="35" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/><text x="280" y="125" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">NOT</text><text x="280" y="142" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">FULL</text><ellipse cx="490" cy="130" rx="55" ry="30" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/><text x="490" y="135" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e293b">FULL</text><line x1="135" y1="130" x2="220" y2="130" stroke="#1e293b" stroke-width="2" marker-end="url(#arrowB)"/><text x="178" y="120" text-anchor="middle" font-size="11" fill="#475569">Add / N:=1</text><path d="M 260 95 C 240 45 320 45 300 95" fill="none" stroke="#1e293b" stroke-width="2" marker-end="url(#arrowB)"/><text x="280" y="42" text-anchor="middle" font-size="11" fill="#475569">Add [N&lt;2] / N:=N+1</text><line x1="335" y1="118" x2="432" y2="118" stroke="#1e293b" stroke-width="2" marker-end="url(#arrowB)"/><text x="383" y="108" text-anchor="middle" font-size="11" fill="#475569">Add [N=2] / N:=N+1</text><line x1="435" y1="142" x2="338" y2="142" stroke="#1e293b" stroke-width="2" marker-end="url(#arrowB)"/><text x="383" y="162" text-anchor="middle" font-size="11" fill="#475569">Remove / N:=N\u22121</text><path d="M 260 165 C 240 215 320 215 300 165" fill="none" stroke="#1e293b" stroke-width="2" marker-end="url(#arrowB)"/><text x="280" y="225" text-anchor="middle" font-size="11" fill="#475569">Remove [N&gt;0] / N:=N\u22121</text></svg></div>',
        stemAfterTable: "Which of the following test cases, represented as sequences of events, achieves the highest level of valid transitions coverage?",
        options: [
            { key: "a", text: "Add, Remove, Add, Add, Add" },
            { key: "b", text: "Add, Add, Add, Add, Remove, Remove" },
            { key: "c", text: "Add, Add, Add, Remove, Remove" },
            { key: "d", text: "Add, Add, Add, Remove, Add" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Covers 4 out of 5 valid transitions (80%).",
            b: "Is not correct. This test is infeasible because after three Add actions the system is in the FULL state and there is no valid transition from FULL triggered by Add.",
            c: "Is correct. This can be written as E1, E2, E4, E5, E3 covering all 5 valid transitions (100% valid transitions coverage).",
            d: "Is not correct. Covers 4 out of 5 valid transitions (80%)."
        }
    },
    {
        id: "BQ24", chapter: 4, lo: "FL-4.3.1", kLevel: "K2", points: 1, exam: "B", isMultiSelect: false,
        scenario: "You run two test cases, T1 and T2, on the same code. Test T1 achieved 40% statement coverage and test T2 achieved 65% statement coverage.",
        stem: "Which of the following sentences must be necessarily true?",
        options: [
            { key: "a", text: "The test suite composed of tests T1 and T2 achieves 105% statement coverage" },
            { key: "b", text: "There exists at least one statement that must have been executed by both T1 and T2" },
            { key: "c", text: "At least 5% of the statements in the code that was tested are non-executable" },
            { key: "d", text: "The test suite composed of tests T1 and T2 achieves full branch coverage" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Coverage is always defined as a percentage of the covered elements. Therefore, it cannot exceed 100%.",
            b: "Is correct. If the statements executed by T1 and T2 were disjoint, the coverage of the test suite {T1, T2} would be 105%, which is impossible. Therefore, at least 5% of executable statements must have been executed by both T1 and T2.",
            c: "Is not correct. Statement coverage does not tell us anything about the number of non-executable statements in the code.",
            d: "Is not correct. Even if a test suite achieves full statement coverage, this does not imply achieving full branch coverage."
        }
    },
    {
        id: "BQ25", chapter: 4, lo: "FL-4.3.2", kLevel: "K2", points: 1, exam: "B", isMultiSelect: false,
        stem: "Let the branch coverage metric be defined as BCov = (X / Y) * 100%.\n\nWhat do X and Y represent in this formula?",
        options: [
            { key: "a", text: "X = number of decision outcomes exercised by the test cases\nY = total number of decision outcomes in the code" },
            { key: "b", text: "X = number of conditional branches exercised by the test cases\nY = total number of branches in the code" },
            { key: "c", text: "X = number of branches exercised by the test cases\nY = total number of branches in the code" },
            { key: "d", text: "X = number of conditional branches exercised by the test cases\nY = total number of decision outcomes in the code" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. A decision outcome is a conditional branch. For branch testing, X counts not only conditional, but also unconditional branches.",
            b: "Is not correct. Branch coverage counts not only conditional, but also unconditional branches.",
            c: "Is correct. Branch coverage is measured as the number of branches exercised by the test cases divided by the total number of branches, and is expressed as a percentage.",
            d: "Is not correct. Both X and Y count only conditional branches and do not take into account the unconditional branches."
        }
    },
    {
        id: "BQ26", chapter: 4, lo: "FL-4.4.2", kLevel: "K2", points: 1, exam: "B", isMultiSelect: true,
        stem: "Which TWO of the following statements provide the BEST rationale for using exploratory testing?",
        options: [
            { key: "a", text: "Testers have not been allocated enough time for test design and test execution" },
            { key: "b", text: "The existing test strategy requires that testers use formal, black-box test techniques" },
            { key: "c", text: "The specification is written in a formal language that can be processed by a tool" },
            { key: "d", text: "Testers are the members of an agile team and have good programming skills" },
            { key: "e", text: "Testers are experienced in the business domain and have good analytical skills" }
        ],
        correctAnswer: "KH8x",
        instruction: "Select TWO options.",
        explanation: {
            a: "Is correct. Exploratory testing is useful when there are few or inadequate specifications or there is significant time pressure on the testing.",
            b: "Is not correct. Exploratory testing is not a black-box test technique.",
            c: "Is not correct. Exploratory testing is useful when the specifications are poorly written.",
            d: "Is not correct. Programming skills have nothing to do with exploratory testing in principle.",
            e: "Is correct. Exploratory testing will be more effective if the tester is experienced, has domain knowledge and has a high degree of essential skills, like analytical skills, curiosity and creativeness."
        }
    },
    {
        id: "BQ27", chapter: 4, lo: "FL-4.4.3", kLevel: "K2", points: 1, exam: "B", isMultiSelect: false,
        stem: "Which of the following BEST fits as an element of the checklist used in checklist-based testing?",
        options: [
            { key: "a", text: "\u201cThe developer made an error when implementing the code\u201d" },
            { key: "b", text: "\u201cThe achieved statement coverage exceeds 85%\u201d" },
            { key: "c", text: "\u201cThe program works correctly regarding functional and non-functional requirements\u201d" },
            { key: "d", text: "\u201cThe error messages are written in language that the user can understand\u201d" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Checklists should contain test conditions to be verified. This is an example of an error, not a test condition.",
            b: "Is not correct. Checklists should not contain items that are better suited as exit criteria.",
            c: "Is not correct. Checklists should not contain items that are too general. This practically describes a test objective.",
            d: "Is correct. This is an example of a test condition that can be checked by a human."
        }
    },
    {
        id: "BQ28", chapter: 4, lo: "FL-4.5.2", kLevel: "K2", points: 1, exam: "B", isMultiSelect: false,
        scenario: "Consider the following acceptance criteria for a user story written from the perspective of an online store owner.\n\nGiven that the user is logged in and on the homepage,\nWhen the user clicks on the \u201cAdd Item\u201d button,\nThen the \u201cCreate Item\u201d form should appear,\nAnd the user should be able to input a name and price for the new item.",
        stem: "In what format is this acceptance criteria written?",
        options: [
            { key: "a", text: "Rule-oriented" },
            { key: "b", text: "Scenario-oriented" },
            { key: "c", text: "Product-oriented" },
            { key: "d", text: "Process-oriented" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. The rule-oriented format includes formats like bullet point verification lists or tabulated forms of input-output mappings. Given/When/Then is a scenario-oriented format.",
            b: "Is correct. This is a Given/When/Then format, which is scenario-oriented.",
            c: "Is not correct. There is no \u201cproduct-oriented\u201d format of acceptance criteria.",
            d: "Is not correct. There is no \u201cprocess-oriented\u201d format of acceptance criteria."
        }
    },
    {
        id: "BQ29", chapter: 4, lo: "FL-4.5.3", kLevel: "K3", points: 1, exam: "B", isMultiSelect: false,
        scenario: "Your team analyzes the following user story in order to define the acceptance criteria:\n\nAs a registered customer, I want to be able to view my previous orders on the company\u2019s website, so that I can keep track of my purchases.",
        stem: "Which of the following test cases will NOT be relevant for this user story?",
        options: [
            { key: "a", text: "Input: the customer logs into their account on the website and clicks the \u201csee order history\u201d button\nExpected result: the system shows a list of all the customer\u2019s previous orders, including the date, order number, and total cost" },
            { key: "b", text: "Input: the customer clicks on an order from the order list\nExpected result: the system displays the individual items purchased, along with their prices and quantities" },
            { key: "c", text: "Input: the customer clicks \u201cSort ascending\u201d button on the order history screen\nExpected result: the system shows the order history sorted by order number in ascending order" },
            { key: "d", text: "Input: an unregistered customer registers as a new customer with a valid e-mail address that does not already exist in the customer database\nExpected result: the system accepts the registration and creates the account" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. The test case is related to viewing previous orders in the order history.",
            b: "Is not correct. The test case is related to viewing previous orders.",
            c: "Is not correct. The test case is related to viewing previous orders in the order history.",
            d: "Is correct. The test case is related to the registration process, which is not discussed in the user story. The user story is about viewing previous orders."
        }
    },

    // Chapter 5: Managing the Test Activities (BQ30-BQ38)
    {
        id: "BQ30", chapter: 5, lo: "FL-5.1.3", kLevel: "K2", points: 1, exam: "B", isMultiSelect: false,
        scenario: "Your team follows the process that uses the DevOps delivery pipeline. The first three steps of this process are:\n\n(1) Code development\n(2) Submit code into a version control system and merge it into the \u201ctest\u201d branch\n(3) Perform component testing for the submitted code",
        stem: "Which of the following is BEST suited to be the entry criterion for step (2) of this pipeline?",
        options: [
            { key: "a", text: "Static analysis returns no high severity warnings for the submitted code" },
            { key: "b", text: "System version control reports no conflicts when merging code into the \u201ctest\u201d branch" },
            { key: "c", text: "Component tests are compiled and ready to be executed" },
            { key: "d", text: "Statement coverage is at least 80%" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. This is something that can (and should) be checked before the code is submitted to version control.",
            b: "Is not correct. This is something that can be checked after step (2) is performed, because merge conflict reporting can be done after the code is submitted and merged.",
            c: "Is not correct. This fits better as the entry criterion for step (3).",
            d: "Is not correct. This fits better as the exit criterion for step (3)."
        }
    },
    {
        id: "BQ31", chapter: 5, lo: "FL-5.1.4", kLevel: "K3", points: 1, exam: "B", isMultiSelect: false,
        scenario: "You want to estimate the test effort for the new project using estimation based on ratios. You calculate the test-to-development effort ratio using averaged data for both development effort and test effort from four historical projects similar to the new one.",
        tableHtml: '<table class="exam-table"><thead><tr><th>Project</th><th>Development effort ($)</th><th>Test effort ($)</th></tr></thead><tbody><tr><td>P1</td><td>800,000</td><td>40,000</td></tr><tr><td>P2</td><td>1,200,000</td><td>130,000</td></tr><tr><td>P3</td><td>600,000</td><td>70,000</td></tr><tr><td>P4</td><td>1,000,000</td><td>120,000</td></tr></tbody></table><div class="scenario-text" style="margin-top:1rem;">The estimated development effort for the new project is $800,000.</div>',
        stemAfterTable: "What is your estimate of the test effort in this project?",
        options: [
            { key: "a", text: "$40,000" },
            { key: "b", text: "$80,000" },
            { key: "c", text: "$81,250" },
            { key: "d", text: "$82,500" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is correct. The average development effort is $900,000 and the average test effort is $90,000. The ratio is 1:10 (10%). For $800,000 development effort, the estimated test effort is 10% * $800,000 = $80,000.",
            c: "Is not correct.",
            d: "Is not correct."
        }
    },
    {
        id: "BQ32", chapter: 5, lo: "FL-5.1.5", kLevel: "K3", points: 1, exam: "B", isMultiSelect: false,
        scenario: "You are testing a web application that allows users to SEARCH for products, VIEW product details, ADD products to a shopping cart, and place an ORDER.\n\nYou have prepared the following seven test cases, all of which you want to execute. The tests should be executed in the best order, based on test priority.",
        tableHtml: '<table class="exam-table"><thead><tr><th>Test</th><th></th><th>Priority (1 = higher)</th></tr></thead><tbody><tr><td>TC1</td><td>SEARCH for product A</td><td>4</td></tr><tr><td>TC2</td><td>SEARCH for product B</td><td>4</td></tr><tr><td>TC3</td><td>VIEW product A details</td><td>3</td></tr><tr><td>TC4</td><td>VIEW product B details</td><td>2</td></tr><tr><td>TC5</td><td>ADD product A to a shopping cart</td><td>3</td></tr><tr><td>TC6</td><td>ADD product B to a shopping cart</td><td>1</td></tr><tr><td>TC7</td><td>place an ORDER</td><td>5</td></tr></tbody></table><div class="scenario-text" style="margin-top:1rem;">You also identified the following logical dependencies between test cases:<br>\u2022 SEARCH functionality must be tested before VIEW functionality can be tested.<br>\u2022 VIEW functionality must be tested before ADD functionality.<br>\u2022 ADD functionality must be tested before ORDER functionality.</div>',
        stemAfterTable: "Which test case should be executed as the fourth one?",
        options: [
            { key: "a", text: "TC3" },
            { key: "b", text: "TC1" },
            { key: "c", text: "TC7" },
            { key: "d", text: "TC2" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. TC1 must be executed before TC3.",
            b: "Is correct. The execution order is: TC2 \u2192 TC4 \u2192 TC6 \u2192 TC1 \u2192 TC3 \u2192 TC5 \u2192 TC7. Product B has higher priority test cases, so it\u2019s tested first. TC1 is the fourth test case.",
            c: "Is not correct. TC7 is the last to be executed.",
            d: "Is not correct. Product B must be executed before product A."
        }
    },
    {
        id: "BQ33", chapter: 5, lo: "FL-5.1.7", kLevel: "K2", points: 1, exam: "B", isMultiSelect: false,
        stem: "According to the testing quadrants model, which of the following falls into quadrant Q1 (\u201ctechnology facing\u201d and \u201csupport the team\u201d)?",
        options: [
            { key: "a", text: "Usability testing" },
            { key: "b", text: "Functional testing" },
            { key: "c", text: "User acceptance testing" },
            { key: "d", text: "Component integration testing" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Usability testing is business facing testing that critiques the product (Q3).",
            b: "Is not correct. Functional testing is business facing testing (Q2).",
            c: "Is not correct. User acceptance testing is business facing testing that critiques the product (Q3).",
            d: "Is correct. Component integration testing is technology facing testing that supports the team (guides the development) (Q1)."
        }
    },
    {
        id: "BQ34", chapter: 5, lo: "FL-5.2.4", kLevel: "K2", points: 1, exam: "B", isMultiSelect: false,
        stem: "Which of the following BEST matches the risks with the mitigation activities?",
        stemList: [
            "1. Ineffective loop implementation causes long system responses",
            "2. Consumers change their preferences",
            "3. Flooding of the server room",
            "4. Patients above a certain age receive inaccurate reports",
            "",
            "A. Risk acceptance",
            "B. Testing for performance efficiency",
            "C. Using boundary value analysis as the test technique",
            "D. Risk transfer"
        ],
        options: [
            { key: "a", text: "1C, 2D, 3A, 4B" },
            { key: "b", text: "1B, 2D, 3A, 4C" },
            { key: "c", text: "1B, 2A, 3D, 4C" },
            { key: "d", text: "1C, 2A, 3D, 4B" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is not correct.",
            c: "Is correct. Long system responses (1) can be tested in performance testing (B). Changes in consumers\u2019 preferences (2) are usually out of our control, so we accept this risk (A). Flooding of the server room (3) can cause significant loss, so we transfer the risk, e.g., by buying insurance (D). Patients above a certain age receiving inaccurate reports (4) suggests a boundary problem, tested with BVA (C).",
            d: "Is not correct."
        }
    },
    {
        id: "BQ35", chapter: 5, lo: "FL-5.3.1", kLevel: "K1", points: 1, exam: "B", isMultiSelect: false,
        stem: "Which of the following is a product quality metric?",
        options: [
            { key: "a", text: "Mean time to failure" },
            { key: "b", text: "Number of defects found" },
            { key: "c", text: "Requirements coverage" },
            { key: "d", text: "Defect detection percentage" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. Product quality metrics measure quality characteristics. Mean time to failure measures maturity, so it is a product quality metric.",
            b: "Is not correct. This is an example of a defect metric, not a product quality metric.",
            c: "Is not correct. This is an example of a coverage metric, not a product quality metric.",
            d: "Is not correct. This is an example of a defect metric, not a product quality metric."
        }
    },
    {
        id: "BQ36", chapter: 5, lo: "FL-5.3.3", kLevel: "K2", points: 1, exam: "B", isMultiSelect: false,
        scenario: "You are a member of a test team located in North America, developing a product for a client located in Europe. The team is agile and follows the DevOps approach and uses a continuous integration/continuous delivery pipeline.",
        stem: "Which of the following is the LEAST effective way to communicate test progress to the customer?",
        options: [
            { key: "a", text: "Face-to-face" },
            { key: "b", text: "Dashboards" },
            { key: "c", text: "Email" },
            { key: "d", text: "Video conferencing" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. The client is in a different location and time zone, so it may be difficult to communicate face-to-face.",
            b: "Is not correct. Dashboards are usually available to any user at any time, so the difference in time zones will not be as much of a hindrance.",
            c: "Is not correct. Although the time difference may cause some inconvenience, it\u2019s not as great as with face-to-face communication.",
            d: "Is not correct. Video conferencing tools are a convenient means of communication, not as much of an inconvenience as face-to-face."
        }
    },
    {
        id: "BQ37", chapter: 5, lo: "FL-5.4.1", kLevel: "K2", points: 1, exam: "B", isMultiSelect: false,
        stem: "Which of the following BEST describes an example of how configuration management (CM) supports testing?",
        options: [
            { key: "a", text: "Having the version number of the environment, the CM tool can retrieve the version numbers of libraries, stubs and drivers used in that environment" },
            { key: "b", text: "Having a record of the values of the inputs, the CM tool can execute the test cases for these configurations and calculate the coverage" },
            { key: "c", text: "Having data about the date of purchase of a software license, the CM tool automatically generates information about the fact that the product license is coming to an end" },
            { key: "d", text: "Having the version number of the test case, the CM tool can automatically generate test data for this test case" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. For a complex configuration item (e.g., a test environment), configuration management records the items it consists of, their relationships, and versions.",
            b: "Is not correct. CM tools do not execute test cases and do not calculate coverage.",
            c: "Is not correct. A CM tool is not a licensed management tool.",
            d: "Is not correct. CM tools do not generate test data."
        }
    },
    {
        id: "BQ38", chapter: 5, lo: "FL-5.5.1", kLevel: "K3", points: 1, exam: "B", isMultiSelect: false,
        scenario: "You are testing a sort function that gets a set of numbers as input and returns the same set of numbers sorted in ascending order. The log from the test execution looks as follows.\n\nEnvironment configuration: sort function build 2.002.2182, test case set: TCS-3, # of TCs: 5\nTest run ID: 736\nStart 12:43:21.003\n12:43:21.003 Execution of TC1. Input: 3. Output: 3. Result: passed\n12:43:21.003 Execution of TC2. Input: 3 11 6 5. Output: 3 5 6 11. Result: passed\n12:43:21.004 Execution of TC3. Input: 8 7 3 7 1. Output: 1 3 7 8. Result: failed\n12:43:21.005 Execution of TC4. Input: -2 -2 -2 -3 -3. Output: -3 -2. Result: failed\n12:43:21.005 Execution of TC5. Input: 0 -2 0 3 4 4. Output: -2 0 3 4. Result: failed\nEnd 12:43:21.005\nTotal time of test cycle: 0:00:00.002",
        stem: "Which of the following provides the BEST description of the failure that can be used in a defect report?",
        options: [
            { key: "a", text: "The system fails to sort several sets of numbers. Reference: TC3, TC4, TC5." },
            { key: "b", text: "The system seems to disregard duplicates while sorting. Reference: TC3, TC4, TC5." },
            { key: "c", text: "The system fails to sort negative numbers. Reference: TC4, TC5." },
            { key: "d", text: "TC3, TC4 and TC5 have defects (duplicate input data) and should be corrected." }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. While the sentence is true, it does not provide much value for the developer.",
            b: "Is correct. From the test results it seems that the system ignores duplicates and sorts the list disregarding the repetitions. This is probably the cause of failures in TC3, TC4, TC5. Such information may help the developer to find the defect and fix it more efficiently.",
            c: "Is not correct. The system does not fail in sorting negative numbers. The problem is rather in disregarding duplicates.",
            d: "Is not correct. The test cases TC3, TC4 and TC5 fail, but we aren\u2019t aware that the test cases have any defects."
        }
    },

    // Chapter 6: Test Tools (BQ39-BQ40)
    {
        id: "BQ39", chapter: 6, lo: "FL-6.1.1", kLevel: "K2", points: 1, exam: "B", isMultiSelect: false,
        stem: "Which of the following BEST matches the descriptions and categories?",
        stemList: [
            "1. Support workflow tracking",
            "2. Facilitate communication",
            "3. Virtual machines",
            "4. Support reviews",
            "",
            "A. Static testing tools",
            "B. Tools supporting scalability and deployment standardization",
            "C. DevOps tools",
            "D. Collaboration tools"
        ],
        options: [
            { key: "a", text: "1A, 2B, 3C, 4D" },
            { key: "b", text: "1B, 2D, 3C, 4A" },
            { key: "c", text: "1C, 2D, 3B, 4A" },
            { key: "d", text: "1D, 2C, 3A, 4B" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is not correct.",
            c: "Is correct. DevOps tools support workflow tracking (1C). Collaboration tools facilitate communication (2D). Virtual machines support scalability and deployment standardization (3B). Static testing tools support reviews (4A).",
            d: "Is not correct."
        }
    },
    {
        id: "BQ40", chapter: 6, lo: "FL-6.2.1", kLevel: "K1", points: 1, exam: "B", isMultiSelect: false,
        stem: "Which of the following is MOST likely to be a benefit of test automation?",
        options: [
            { key: "a", text: "It provides coverage measures that are too complicated for humans to derive" },
            { key: "b", text: "It shares responsibility for the testing with the tool vendor" },
            { key: "c", text: "It removes the need for critical thinking when analyzing test results" },
            { key: "d", text: "It generates test cases from an analysis of the program code" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. Test automation can provide measures that are too complicated for humans to derive, such as white-box testing coverage measures for all but the most trivial code.",
            b: "Is not correct. By using test tools, the responsibility for the testing is NOT shared with the tool vendor.",
            c: "Is not correct. Testers still need to apply critical thinking when analyzing anomalies in the test results.",
            d: "Is not correct. Neither testers nor tools can generate test cases simply from an analysis of the program code as the code provides no information on the expected results."
        }
    }
];

// Helper to get questions for a specific chapter, optionally filtered by exam
function getQuestionsByChapter(chapterId, exam) {
    return QUESTIONS.filter(q => q.chapter === chapterId && (!exam || exam === "All" || q.exam === exam));
}

// Helper to get chapter question count, optionally filtered by exam
function getChapterQuestionCount(chapterId, exam) {
    return QUESTIONS.filter(q => q.chapter === chapterId && (!exam || exam === "All" || q.exam === exam)).length;
}
