// ISTQB CTFL v4.0 - Sample Exam B Questions (40 questions)
QUESTIONS.push(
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
);
