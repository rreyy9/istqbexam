// ISTQB CTFL v4.0 - Sample Exam A Questions (66 questions)
QUESTIONS.push(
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
    }
);
