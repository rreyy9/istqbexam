// ISTQB CTFL v4.0 - Sample Exam C Questions (40 questions)
QUESTIONS.push(
    // ==========================================
    // CHAPTER 1: Fundamentals of Testing (CQ1-CQ8)
    // ==========================================
    {
        id: "CQ1", chapter: 1, lo: "FL-1.1.1", kLevel: "K1", points: 1, exam: "C", isMultiSelect: false,
        stem: "Which of the following is a typical test objective?",
        options: [
            { key: "a", text: "Validating that documented requirements are met" },
            { key: "b", text: "Causing failures and identifying defects" },
            { key: "c", text: "Initiating errors and identifying root causes" },
            { key: "d", text: "Verifying the test object meets user expectations" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Validating that documented requirements are met is incorrect as validation is concerned with meeting user requirements and expectations, while verification is concerned with meeting specified requirements, so this would be correct if we replaced \u2018validating\u2019 with \u2018verifying\u2019.",
            b: "Is correct. Causing failures and identifying defects is probably the most common objective of dynamic testing.",
            c: "Is not correct. Initiating errors and identifying root causes is incorrect because testers do not initiate errors, they try to cause failures. Errors are typically made by developers and result in defects, which testers attempt to identify either directly through static testing or indirectly through failures with dynamic testing. Identifying root causes is useful but is part of debugging, which is a separate activity from testing.",
            d: "Is not correct. Verifying the test object meets user expectations is incorrect as verification is concerned with checking specified (documented) requirements are met, while validation is concerned with meeting user requirements and expectations, so this would be correct if we replaced \u2018verifying\u2019 with \u2018validating\u2019."
        }
    },
    {
        id: "CQ2", chapter: 1, lo: "FL-1.1.2", kLevel: "K2", points: 1, exam: "C", isMultiSelect: false,
        stem: "Which of the following statements BEST describes the difference between testing and debugging?",
        options: [
            { key: "a", text: "Testing causes failures while debugging fixes failures" },
            { key: "b", text: "Testing is a negative activity while debugging is a positive activity" },
            { key: "c", text: "Testing determines that defects exist while debugging removes defects" },
            { key: "d", text: "Testing finds the cause of defects while debugging fixes the cause of defects" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Dynamic testing does cause failures (from which defects can then be located and fixed). However, debugging is concerned with locating defects and fixing these defects. Therefore, debugging does not fix failures.",
            b: "Is not correct. Both testing and debugging contribute to improving the quality of the test object, so both should be considered positively.",
            c: "Is correct. Testing determines that defects exist either directly through observation of the defect in reviews (or by a tool in static analysis), or indirectly by causing a failure in dynamic testing. Debugging is a separate activity from testing (normally performed by developers) and is concerned with locating defects (only for dynamic testing) and fixing the defects.",
            d: "Is not correct. The causes of defects are typically human errors. Testing finds defects either directly through static testing, or indirectly by causing failures in dynamic testing, and debugging fixes defects. So, testing does not find the cause of defects and debugging does not fix the causes of defects."
        }
    },
    {
        id: "CQ3", chapter: 1, lo: "FL-1.3.1", kLevel: "K2", points: 1, exam: "C", isMultiSelect: false,
        stem: "The \u2018absence-of-defects fallacy\u2019 is one of the principles of testing. Which of the following is an example of addressing this principle in practice?",
        options: [
            { key: "a", text: "Explaining that it is not possible for testing to show the absence of defects" },
            { key: "b", text: "Supporting the end users to perform acceptance testing" },
            { key: "c", text: "Ensuring that no implementation defects remain in the delivered system" },
            { key: "d", text: "Modifying tests that cause no failures to ensure few defects remain" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. The \u2018testing shows the presence, not the absence of defects\u2019 principle explains that while testing can detect the existence of defects in the test object, it is not possible to demonstrate that there are no defects. Therefore, explaining that it is not possible for testing to show the absence of defects would partially address this principle, not the \u2018absence-of-defects\u2019 fallacy.",
            b: "Is correct. By supporting the end user to perform acceptance testing it should be possible to validate that the system meets users\u2019 needs and expectations.",
            c: "Is not correct. It is not possible to ensure that no implementation defects remain in the delivered system as the \u2018testing shows the presence, not the absence of defects\u2019 principle explains that while testing can detect the existence of defects in the test object, it is not possible to demonstrate that there are no defects and, therefore, guarantee its correctness.",
            d: "Is not correct. Modifying tests that cause no failures to ensure few defects remain is one way to address the \u2018tests wear out\u2019 principle. This will not validate that the system meets users\u2019 needs and expectations."
        }
    },
    {
        id: "CQ4", chapter: 1, lo: "FL-1.4.1", kLevel: "K2", points: 1, exam: "C", isMultiSelect: true,
        stem: "Which of the following test activities are MOST likely to involve the application of boundary value analysis and equivalence partitioning?",
        options: [
            { key: "a", text: "Test implementation" },
            { key: "b", text: "Test design" },
            { key: "c", text: "Test execution" },
            { key: "d", text: "Test monitoring" },
            { key: "e", text: "Test analysis" }
        ],
        correctAnswer: "K38x",
        instruction: "Select TWO options.",
        explanation: {
            a: "Is not correct. Test implementation is not likely to involve the use of test techniques as it is mostly concerned with assembling test cases into test procedures, while test techniques create test cases.",
            b: "Is correct. Test design is likely to involve the use of test techniques to create test cases from test conditions and coverage items.",
            c: "Is not correct. Test execution is not likely to involve the use of test techniques as it is mostly concerned with executing test procedures (and so test cases), while test techniques create test cases.",
            d: "Is not correct. Test monitoring is not likely to involve the use of test techniques. Test monitoring is mostly concerned with ongoing checks to ensure the plan is being followed, while test techniques create test cases.",
            e: "Is correct. Test analysis is likely to involve the use of test techniques to identify test conditions."
        }
    },
    {
        id: "CQ5", chapter: 1, lo: "FL-1.4.3", kLevel: "K2", points: 1, exam: "C", isMultiSelect: false,
        stem: "Given the following testware:",
        stemList: [
            "1. Coverage items",
            "2. Change requests",
            "3. Test execution schedule",
            "4. Prioritized test conditions",
            "",
            "And the following test activities:",
            "",
            "A. Test analysis",
            "B. Test design",
            "C. Test implementation",
            "D. Test completion"
        ],
        stemAfterList: "Which of the following BEST shows the testware produced by the activities?",
        options: [
            { key: "a", text: "1B, 2D, 3C, 4A" },
            { key: "b", text: "1B, 2D, 3A, 4C" },
            { key: "c", text: "1D, 2C, 3A, 4B" },
            { key: "d", text: "1D, 2C, 3B, 4A" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. Test analysis produces prioritized test conditions (4A). Test design produces coverage items (1B). Test implementation produces test execution schedule (3C). Test completion produces change requests (2D).",
            b: "Is not correct.",
            c: "Is not correct.",
            d: "Is not correct."
        }
    },
    {
        id: "CQ6", chapter: 1, lo: "FL-1.4.5", kLevel: "K2", points: 1, exam: "C", isMultiSelect: false,
        stem: "Which of the following statements about the different testing roles is MOST likely to be CORRECT?",
        options: [
            { key: "a", text: "In Agile software development, the test management role is the primary responsibility of the team, while the testing role is primarily the responsibility of a single individual from outside the team" },
            { key: "b", text: "The testing role is primarily responsible for test monitoring and test control, while the test management role is primarily responsible for test planning and test completion" },
            { key: "c", text: "In Agile software development, test management activities that span multiple teams are handled by a test manager outside the team, while some test management tasks are handled by the team itself" },
            { key: "d", text: "The test management role is primarily responsible for test analysis and test design, while the testing role is primarily responsible for test implementation and test execution" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Although it is correct to say that in Agile software development, some of the test management tasks may be handled by the Agile team itself, the testing role is not primarily the responsibility of a single individual from outside the team. Instead the testing is more likely to be performed by various team members following the whole-team approach.",
            b: "Is not correct. The test management role primarily involves activities related to test planning, test monitoring and test control, and test completion. So, although this statement is partially correct, it is wrong to say that the testing role is primarily responsible for test monitoring and test control.",
            c: "Is correct. In Agile software development, some of the test management tasks may be handled by the Agile team itself. However, for test activities that span multiple teams within an organization, test managers outside of the development team may perform these tasks.",
            d: "Is not correct. The test management role primarily involves activities related to test planning, test monitoring and test control, and test completion, while the testing role is primarily responsible for the technical and engineering aspects of testing, such as test analysis, test design, test implementation, and test execution."
        }
    },
    {
        id: "CQ7", chapter: 1, lo: "FL-1.5.2", kLevel: "K1", points: 1, exam: "C", isMultiSelect: false,
        stem: "Which of the following is an advantage of the whole-team approach?",
        options: [
            { key: "a", text: "Teams with no testers" },
            { key: "b", text: "Improved team dynamics" },
            { key: "c", text: "Specialist team members" },
            { key: "d", text: "Larger team sizes" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. In the whole-team approach, testers play a vital role by sharing their testing expertise with the team and guiding product development.",
            b: "Is correct. By leveraging the diverse skill sets of each team member most effectively, the whole-team approach fosters superior team dynamics, promotes robust communication and collaboration, and generates a synergistic effect that benefits the entire project.",
            c: "Is not correct. The whole-team approach allows any team member with the requisite skills and knowledge to undertake any task, thus specialist team members are not an advantage of this approach.",
            d: "Is not correct. There is no specific guidance on the optimum size of teams using the whole-team approach, and there is no suggestion that larger teams are better."
        }
    },
    {
        id: "CQ8", chapter: 1, lo: "FL-1.5.3", kLevel: "K2", points: 1, exam: "C", isMultiSelect: false,
        stem: "Which of the following statements about the independence of testing is CORRECT?",
        options: [
            { key: "a", text: "Independent testers will find defects due to their different technical perspective from developers, but their independence may lead to an adversarial relationship with the developers" },
            { key: "b", text: "Developers\u2019 familiarity with their own code means they only find a few defects in it, however their shared software background with testers means these defects would also be found by the testers" },
            { key: "c", text: "Independent testing requires testers who are outside the developer\u2019s team and ideally from outside the organization, however these testers find it difficult to understand the application domain" },
            { key: "d", text: "Testers from outside the developer\u2019s team are more independent than testers from within the team, but the testers from within the team are more likely to be blamed for delays in product release" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. The primary benefit of independence of testing is that testers are more likely to identify different types of failures and defects compared to developers, due to their varied backgrounds, technical viewpoints, and potential biases. However, the main disadvantage of independence of testing is that testers may become isolated from the development team, leading to communication problems, a lack of collaboration, and potentially an adversarial relationship.",
            b: "Is not correct. A developer\u2019s familiarity with the code does not mean that they rarely find defects in it, instead this familiarity means they can efficiently find many defects in their own code. And, rather than developers and testers having a shared background, developers having a different background to testers is normally cited as the reason that testers and developers find different kinds of defects.",
            c: "Is not correct. Testing can be performed at different levels of independence. Testers can be in the developer\u2019s team and do not need to come from outside the organization. Knowledge of the application domain will change from case to case and is not dependent on the level of independence.",
            d: "Is not correct. Testers from outside the developer\u2019s team are generally more independent than testers from within the team. However, there is more reason to believe that testers from outside the team are more likely to be blamed for delays in product release."
        }
    },

    // ==========================================
    // CHAPTER 2: Testing Throughout the SDLC (CQ9-CQ14)
    // ==========================================
    {
        id: "CQ9", chapter: 2, lo: "FL-2.1.2", kLevel: "K1", points: 1, exam: "C", isMultiSelect: false,
        stem: "Which of the following is a good testing practice that applies to all software development lifecycles?",
        options: [
            { key: "a", text: "For each test level, there is a corresponding development level" },
            { key: "b", text: "For each test objective, there is a corresponding development objective" },
            { key: "c", text: "For every test activity, there is a corresponding user activity" },
            { key: "d", text: "For every development activity, there is a corresponding test activity" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Quality control applies to all development activities, meaning that every software development activity has a corresponding test activity. However, here we are attempting to equate test levels with development levels, and there is no common understanding of the term \u2018development level\u2019.",
            b: "Is not correct. Every software development activity has a corresponding test activity; however test objectives are quite different.",
            c: "Is not correct. Quality control applies to all development activities, meaning that every software development activity has a corresponding test activity. However, the same symmetry does not apply to testing and user activities.",
            d: "Is correct. Quality control applies to all development activities, meaning that every software development activity has a corresponding test activity."
        }
    },
    {
        id: "CQ10", chapter: 2, lo: "FL-2.1.3", kLevel: "K1", points: 1, exam: "C", isMultiSelect: false,
        stem: "Which of the following is an example of a test-first approach to development?",
        options: [
            { key: "a", text: "Component Test-Driven Development" },
            { key: "b", text: "Integration Test-Driven Development" },
            { key: "c", text: "System Test-Driven Development" },
            { key: "d", text: "Acceptance Test-Driven Development" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Component Test-Driven Development is not a correct example of a test-first approach to development.",
            b: "Is not correct. Integration Test-Driven Development is not a correct example of a test-first approach to development.",
            c: "Is not correct. System Test-Driven Development is not a correct example of a test-first approach to development.",
            d: "Is correct. Acceptance Test-Driven Development (ATDD) is a well-known example of a test-first approach to development."
        }
    },
    {
        id: "CQ11", chapter: 2, lo: "FL-2.1.5", kLevel: "K2", points: 1, exam: "C", isMultiSelect: false,
        stem: "Which of the following provides the BEST description of shift-left?",
        options: [
            { key: "a", text: "When agreed by the developers, manual activities on the left-hand side of the test process are automated to support the principle of \u2018early testing saves time and money\u2019" },
            { key: "b", text: "Where cost-effective, test activities are moved earlier in the software development lifecycle (SDLC) to reduce the total cost of quality by reducing the number of defects found later in the SDLC" },
            { key: "c", text: "When they have spare time available, testers are required to automate tests for regression testing, starting with component tests and component integration tests" },
            { key: "d", text: "When available, testers are trained to perform tasks early in the SDLC to allow more test activities to be automated later in the SDLC" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Practices involved in shift left are aimed at implementing more test activities in the early phases of the SDLC. There is no such thing as the left-hand side of the test process.",
            b: "Is correct. Shift left emphasizes the importance of starting testing earlier in the SDLC. Implementing shift left testing necessitates additional training, and increased effort and costs during the early phases of the SDLC, nevertheless, overall savings should be higher.",
            c: "Is not correct. Although automated component tests and component integration tests for regression testing are generally valuable, this is not part of shift left which moves testing earlier in the SDLC.",
            d: "Is not correct. Training testers to perform tasks early in the SDLC would support a shift left approach. However, automating more test activities to be performed later in the SDLC is not part of shift-left."
        }
    },
    {
        id: "CQ12", chapter: 2, lo: "FL-2.1.6", kLevel: "K2", points: 1, exam: "C", isMultiSelect: false,
        stem: "Which of the following is LEAST likely to occur as a result of a retrospective?",
        options: [
            { key: "a", text: "The quality of future test objects improves by identifying improvements in development practices" },
            { key: "b", text: "Test efficiency improves by speeding up the configuration of test environments through automation" },
            { key: "c", text: "End users\u2019 understanding of the development and test processes is improved" },
            { key: "d", text: "Automated test scripts are enhanced through feedback from developers" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. One of the purposes of retrospectives is to identify potential process improvements, which should result in the quality of future test objects being higher. So, this is likely to occur as a result of a retrospective.",
            b: "Is not correct. A benefit of retrospectives for testing includes increased test efficiency through process improvements. So, this is likely to occur as a result of a retrospective.",
            c: "Is correct. Participants at retrospectives typically include testers, developers, architects, product owners, and business analysts, but end users are rarely invited or attend these meetings. So, it is very unlikely that they will learn and understand more about the development and test processes through retrospectives.",
            d: "Is not correct. A benefit of retrospectives for testing includes improved quality of testware (including automated test scripts) through joint reviews with developers. So, this is likely to occur as a result of a retrospective."
        }
    },
    {
        id: "CQ13", chapter: 2, lo: "FL-2.2.1", kLevel: "K2", points: 1, exam: "C", isMultiSelect: false,
        stem: "Which of the following test levels is MOST likely being performed if the testing is focused on validation and is not being performed by testers?",
        options: [
            { key: "a", text: "Component testing" },
            { key: "b", text: "Component integration testing" },
            { key: "c", text: "System integration testing" },
            { key: "d", text: "Acceptance testing" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Component testing involves testing individual components in isolation and is mostly verification against a specification, rather than validation. Developers usually carry out this testing.",
            b: "Is not correct. Component integration testing involves testing the interfaces and interactions between components and is mostly verification, rather than validation. Developers usually carry out this testing.",
            c: "Is not correct. System integration testing examines the interfaces with other systems and external services and is mostly verification. This type of testing is also most often performed by testers.",
            d: "Is correct. Acceptance testing focuses on validating that the system meets the user\u2019s business needs and is ready for deployment. Ideally, this testing is carried out by the end users."
        }
    },
    {
        id: "CQ14", chapter: 2, lo: "FL-2.2.3", kLevel: "K2", points: 1, exam: "C", isMultiSelect: false,
        scenario: "The navigation system software has been updated due to it suggesting routes that break traffic laws, such as driving the wrong way down one-way streets.",
        stem: "Which of the following BEST describes the testing that will be performed?",
        options: [
            { key: "a", text: "Only confirmation testing" },
            { key: "b", text: "Confirmation testing then regression testing" },
            { key: "c", text: "Only regression testing" },
            { key: "d", text: "Regression testing then confirmation testing" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Confirmation testing to check that the updates have resulted in a correct implementation is necessary, however, it would then be sensible to perform regression testing to ensure that no defects have been introduced or uncovered in unchanged areas of the system.",
            b: "Is correct. Confirmation testing will check that the updates have resulted in a correct implementation, and then regression testing will be used to ensure that no defects have been introduced or uncovered in unchanged areas of the system.",
            c: "Is not correct. Regression testing should be used to ensure that no defects have been introduced, however it is also necessary to perform confirmation testing.",
            d: "Is not correct. Confirmation testing will check that the updates have resulted in a correct implementation, and regression testing will be used to ensure that no defects have been introduced. However, when performed, confirmation testing precedes regression testing."
        }
    },

    // ==========================================
    // CHAPTER 3: Static Testing (CQ15-CQ18)
    // ==========================================
    {
        id: "CQ15", chapter: 3, lo: "FL-3.1.3", kLevel: "K2", points: 1, exam: "C", isMultiSelect: false,
        stem: "Given the following example defects:",
        stemList: [
            "i. Two different parts of the design specification disagree due to the complexity of the design",
            "ii. A response time is too long and so makes users lose patience",
            "iii. A path in the code cannot be reached during execution",
            "iv. A variable is declared but never subsequently used in the program",
            "v. The amount of memory needed by the program to generate a report is too high"
        ],
        stemAfterList: "Which of the following BEST identifies example defects that could be found by static testing (rather than dynamic testing)?",
        options: [
            { key: "a", text: "ii, v" },
            { key: "b", text: "iii, v" },
            { key: "c", text: "i, ii, iv" },
            { key: "d", text: "i, iii, iv" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is not correct.",
            c: "Is not correct.",
            d: "Is correct. (i) is a specification defect (inconsistency) found by static testing. (ii) is a response time defect found by dynamic testing. (iii) is a coding defect (unreachable code) found by static testing. (iv) is a coding defect (unused variable) found by static testing. (v) is a performance defect found by dynamic testing."
        }
    },
    {
        id: "CQ16", chapter: 3, lo: "FL-3.2.1", kLevel: "K1", points: 1, exam: "C", isMultiSelect: false,
        stem: "Which of the following is a benefit of early and frequent stakeholder feedback?",
        options: [
            { key: "a", text: "Changes to requirements are understood and implemented earlier" },
            { key: "b", text: "It ensures business stakeholders understand user requirements" },
            { key: "c", text: "It allows product owners to change their requirements as often as they want" },
            { key: "d", text: "End users are told which requirements will not be implemented prior to release" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. Obtaining feedback from stakeholders early and often facilitates early communication of potential quality issues, can prevent misunderstandings about requirements, and ensures that any changes in stakeholder requirements are understood and implemented sooner.",
            b: "Is not correct. The feedback is from stakeholders, so providing feedback is unlikely to improve their understanding of their own user requirements.",
            c: "Is not correct. Because changes in requirements can be understood and implemented sooner, it does not mean that unlimited changes to requirements are encouraged.",
            d: "Is not correct. The feedback is from stakeholders and does not cover communication to them."
        }
    },
    {
        id: "CQ17", chapter: 3, lo: "FL-3.2.4", kLevel: "K2", points: 1, exam: "C", isMultiSelect: false,
        stem: "Given the following review types:",
        stemList: [
            "1. Technical review",
            "2. Informal review",
            "3. Inspection",
            "4. Walkthrough",
            "",
            "And the following descriptions:",
            "",
            "A. Includes objectives such as gaining consensus, generating new ideas, and motivating authors to improve",
            "B. Includes objectives such as educating reviewers, gaining consensus, generating new ideas and detecting potential defects",
            "C. The main objective is detecting potential defects and it requires metrics collection to support process improvement",
            "D. The main objective is detecting potential defects and it generates no formal documented output"
        ],
        stemAfterList: "Which of the following BEST matches the review types and the descriptions?",
        options: [
            { key: "a", text: "1A, 2B, 3C, 4D" },
            { key: "b", text: "1A, 2D, 3C, 4B" },
            { key: "c", text: "1B, 2C, 3D, 4A" },
            { key: "d", text: "1C, 2D, 3A, 4B" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is correct. Technical review (1A): objectives include gaining consensus, generating new ideas, and motivating authors to improve. Informal review (2D): main objective is detecting potential defects, no formal documented output. Inspection (3C): main objective is detecting potential defects, requires metrics collection. Walkthrough (4B): objectives include educating reviewers, gaining consensus, generating new ideas and detecting potential defects.",
            c: "Is not correct.",
            d: "Is not correct."
        }
    },
    {
        id: "CQ18", chapter: 3, lo: "FL-3.2.5", kLevel: "K1", points: 1, exam: "C", isMultiSelect: false,
        stem: "Which of the following is a factor that contributes to a successful review?",
        options: [
            { key: "a", text: "Ensure management participate as reviewers" },
            { key: "b", text: "Split large work products into smaller parts" },
            { key: "c", text: "Set reviewer evaluation as an objective" },
            { key: "d", text: "Plan to cover one document per review" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. To ensure successful reviews, it is important to secure management\u2019s support for the review process. However that does not mean that they should participate as reviewers.",
            b: "Is correct. To ensure successful reviews, it\u2019s important to break the work product into parts that are small enough to be reviewed in a reasonable timescale to prevent reviewers from losing focus.",
            c: "Is not correct. To ensure successful reviews, it\u2019s important to clearly define objectives and measurable exit criteria, without evaluating participants.",
            d: "Is not correct. To ensure successful reviews, it\u2019s important to break down the review into smaller chunks. So you should not plan to cover one document per review."
        }
    },

    // ==========================================
    // CHAPTER 4: Test Analysis and Design (CQ19-CQ29)
    // ==========================================
    {
        id: "CQ19", chapter: 4, lo: "FL-4.1.1", kLevel: "K2", points: 1, exam: "C", isMultiSelect: false,
        stem: "What is the MAIN difference between black-box test techniques and experience-based test techniques?",
        options: [
            { key: "a", text: "The test object" },
            { key: "b", text: "The test level at which the test technique is used" },
            { key: "c", text: "The test basis" },
            { key: "d", text: "The software development lifecycle (SDLC) in which the test technique can be used" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. In most cases both black-box test techniques and experience-based test techniques can be used for the same test objects.",
            b: "Is not correct. Both black-box test techniques and experience-based test techniques can be used at all test levels.",
            c: "Is correct. Black-box test techniques are based on an analysis of the specified behavior of the test object without reference to its internal structure. So, the test basis is usually a specification. Experience-based test techniques effectively use the knowledge and experience of testers for the design and implementation of test cases, so the tester may not use the specification at all.",
            d: "Is not correct. Both black-box test techniques and experience-based test techniques can be used in all SDLCs."
        }
    },
    {
        id: "CQ20", chapter: 4, lo: "FL-4.2.1", kLevel: "K3", points: 1, exam: "C", isMultiSelect: false,
        scenario: "You are testing a PIN validator, which accepts valid PINs and rejects invalid PINs. A PIN is a sequence of digits. A PIN is valid if it consists of four digits, which are not all the same digit. You have identified the following valid equivalence partitions:\n\nVariable: PIN code length\n\u2022 The partition \u201clength correct\u201d \u2013 four-digit PINs\n\u2022 The partition \u201clength incorrect\u201d \u2013 PINs with length other than 4\n\nVariable: Number of different digits\n\u2022 The partition \u201cnumber of different digits correct\u201d \u2013 PINs with at least two different digits\n\u2022 The partition \u201cnumber of different digits incorrect\u201d \u2013 PINs with all digits being the same",
        stem: "Which of the following is the BEST set of input test data to cover the identified equivalence partitions?",
        options: [
            { key: "a", text: "12, 1111, 1234, 12345" },
            { key: "b", text: "1, 123, 1111, 1234" },
            { key: "c", text: "11, 12, 1111, 12345" },
            { key: "d", text: "123, 1222, 12345" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. Value \u201c12\u201d covers \u201clength incorrect, too few digits\u201d. Value \u201c1111\u201d covers \u201clength correct\u201d and \u201cnumber of different digits incorrect\u201d. Value \u201c1234\u201d covers \u201clength correct\u201d and \u201cnumber of different digits correct\u201d. Value \u201c12345\u201d covers \u201clength incorrect, too many digits\u201d.",
            b: "Is not correct. All partitions are covered, however it only covers the lower side of \u201clength incorrect\u201d.",
            c: "Is not correct. There are no values covering \u201ccorrect PIN\u201d.",
            d: "Is not correct. There are no values covering \u201cnumber of different digits\u201d."
        }
    },
    {
        id: "CQ21", chapter: 4, lo: "FL-4.2.2", kLevel: "K3", points: 1, exam: "C", isMultiSelect: false,
        scenario: "A developer was asked to implement the following business rule:\n\nINPUT: value (integer number)\nIF (value \u2264 100 OR value \u2265 200) THEN write \u201cvalue incorrect\u201d\nELSE write \u201cvalue OK\u201d\n\nYou design the test cases using 2-value boundary value analysis.",
        stem: "Which of the following sets of test inputs achieves the greatest coverage?",
        options: [
            { key: "a", text: "100, 150, 200, 201" },
            { key: "b", text: "99, 100, 200, 201" },
            { key: "c", text: "98, 99, 100, 101" },
            { key: "d", text: "101, 150, 199, 200" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Only 100 and 200 are valid coverage items for 2-value BVA, so we achieve 50% coverage.",
            b: "Is not correct. Only 100 and 200 are valid coverage items for 2-value BVA, so we achieve 50% coverage.",
            c: "Is not correct. Only 100 and 101 are valid coverage items for 2-value BVA, so we achieve 50% coverage.",
            d: "Is correct. The equivalence partitions are: {\u2026, 99, 100}, {101, 102, \u2026, 198, 199}, {200, 201, \u2026}. There are 4 boundary values: 100, 101, 199, 200. Values 101, 199, and 200 are valid coverage items for 2-value BVA, so we achieve 75% coverage."
        }
    },
    {
        id: "CQ22", chapter: 4, lo: "FL-4.2.3", kLevel: "K3", points: 1, exam: "C", isMultiSelect: false,
        scenario: "You are working on a project to develop a system to analyze driving test results. You have been asked to design test cases based on the following decision table.",
        tableHtml: '<table class="question-table"><thead><tr><th></th><th>R1</th><th>R2</th><th>R3</th></tr></thead><tbody><tr><td><strong>C1: First attempt at the exam?</strong></td><td>\u2013</td><td>\u2013</td><td>F</td></tr><tr><td><strong>C2: Theoretical exam passed?</strong></td><td>T</td><td>F</td><td>\u2013</td></tr><tr><td><strong>C3: Practical exam passed?</strong></td><td>T</td><td>\u2013</td><td>F</td></tr><tr><td colspan="4" style="border-top:2px solid var(--border-color);"><strong>Actions</strong></td></tr><tr><td>Issue a driving license?</td><td>X</td><td></td><td></td></tr><tr><td>Request additional driving lessons?</td><td></td><td>X</td><td></td></tr><tr><td>Request to take the exam again?</td><td></td><td></td><td>X</td></tr></tbody></table>',
        stemAfterTable: "What test data will show that there are contradictory rules in the decision table?",
        options: [
            { key: "a", text: "C1 = T, C2 = T, C3 = F" },
            { key: "b", text: "C1 = T, C2 = F, C3 = T" },
            { key: "c", text: "C1 = T, C2 = T, C3 = T and C1 = F, C2 = T, C3 = T" },
            { key: "d", text: "C1 = F, C2 = F, C3 = F" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. The combination (T, T, F) does not match any rule. This is an example of omission, not a contradiction.",
            b: "Is not correct. The combination (T, F, T) matches only one column, R2, so there is no contradiction.",
            c: "Is not correct. Both combinations (T, T, T) and (F, T, T) match only one column, R1, so there is no contradiction.",
            d: "Is correct. The combination (F, F, F) matches both R2 and R3, but R2 and R3 have different actions, so this shows a contradiction between R2 and R3."
        }
    },
    {
        id: "CQ23", chapter: 4, lo: "FL-4.2.4", kLevel: "K3", points: 1, exam: "C", isMultiSelect: false,
        scenario: "You are designing test cases based on the following state transition diagram:",
        tableHtml: '<div class="state-diagram"><svg viewBox="0 0 620 300" xmlns="http://www.w3.org/2000/svg"><defs><marker id="arrowC" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#1e293b"/></marker></defs><rect x="10" y="120" width="80" height="40" rx="6" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/><text x="50" y="145" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">START</text><rect x="160" y="120" width="120" height="40" rx="6" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/><text x="220" y="145" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">REQUESTING</text><rect x="380" y="40" width="120" height="40" rx="6" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/><text x="440" y="65" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">CONFIRMED</text><rect x="380" y="200" width="130" height="40" rx="6" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/><text x="445" y="218" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e293b">WAITING LIST</text><rect x="550" y="120" width="60" height="40" rx="6" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/><text x="580" y="145" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">END</text><line x1="90" y1="140" x2="155" y2="140" stroke="#1e293b" stroke-width="2" marker-end="url(#arrowC)"/><text x="123" y="133" text-anchor="middle" font-size="11" fill="#475569">Room</text><text x="123" y="145" text-anchor="middle" font-size="11" fill="#475569">request</text><line x1="280" y1="128" x2="375" y2="68" stroke="#1e293b" stroke-width="2" marker-end="url(#arrowC)"/><text x="310" y="88" text-anchor="middle" font-size="11" fill="#475569">Available</text><line x1="280" y1="152" x2="380" y2="208" stroke="#1e293b" stroke-width="2" marker-end="url(#arrowC)"/><text x="310" y="192" text-anchor="middle" font-size="11" fill="#475569">Not available</text><line x1="500" y1="60" x2="553" y2="125" stroke="#1e293b" stroke-width="2" marker-end="url(#arrowC)"/><text x="540" y="80" text-anchor="middle" font-size="11" fill="#475569">Pay</text><line x1="445" y1="200" x2="440" y2="85" stroke="#1e293b" stroke-width="2" marker-end="url(#arrowC)"/><text x="460" y="145" text-anchor="middle" font-size="11" fill="#475569">Available</text><line x1="510" y1="220" x2="553" y2="162" stroke="#1e293b" stroke-width="2" marker-end="url(#arrowC)"/><text x="548" y="205" text-anchor="middle" font-size="11" fill="#475569">Cancel</text></svg></div>',
        stemAfterTable: "What is the MINIMUM number of test cases required to achieve 100% valid transitions coverage?",
        options: [
            { key: "a", text: "3" },
            { key: "b", text: "2" },
            { key: "c", text: "5" },
            { key: "d", text: "6" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. Only three test cases are needed. TC1: START \u2192 REQUESTING \u2192 CONFIRMED \u2192 END. TC2: START \u2192 REQUESTING \u2192 WAITING LIST \u2192 CONFIRMED \u2192 END. TC3: START \u2192 REQUESTING \u2192 WAITING LIST \u2192 END.",
            b: "Is not correct.",
            c: "Is not correct.",
            d: "Is not correct."
        }
    },
    {
        id: "CQ24", chapter: 4, lo: "FL-4.3.2", kLevel: "K2", points: 1, exam: "C", isMultiSelect: false,
        scenario: "You want to apply branch testing to the code represented by the following control flow graph.",
        tableHtml: '<div class="state-diagram"><svg viewBox="0 0 400 340" xmlns="http://www.w3.org/2000/svg"><defs><marker id="arrowCF" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#1e293b"/></marker></defs><circle cx="200" cy="25" r="18" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/><text x="200" y="30" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">S</text><rect x="170" y="70" width="60" height="35" rx="4" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/><text x="200" y="92" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">A</text><polygon points="200,130 240,160 200,190 160,160" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/><text x="200" y="165" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">B</text><rect x="80" y="210" width="60" height="35" rx="4" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/><text x="110" y="232" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">C</text><rect x="260" y="210" width="60" height="35" rx="4" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/><text x="290" y="232" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">D</text><polygon points="200,260 240,290 200,320 160,290" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/><text x="200" y="295" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">E</text><rect x="80" y="305" width="60" height="35" rx="4" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/><text x="110" y="327" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">F</text><rect x="260" y="305" width="60" height="35" rx="4" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/><text x="290" y="327" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">G</text><line x1="200" y1="43" x2="200" y2="70" stroke="#1e293b" stroke-width="2" marker-end="url(#arrowCF)"/><line x1="200" y1="105" x2="200" y2="130" stroke="#1e293b" stroke-width="2" marker-end="url(#arrowCF)"/><line x1="164" y1="158" x2="136" y2="210" stroke="#1e293b" stroke-width="2" marker-end="url(#arrowCF)"/><text x="138" y="178" font-size="11" fill="#475569">T</text><line x1="236" y1="158" x2="264" y2="210" stroke="#1e293b" stroke-width="2" marker-end="url(#arrowCF)"/><text x="258" y="178" font-size="11" fill="#475569">F</text><line x1="110" y1="245" x2="168" y2="278" stroke="#1e293b" stroke-width="2" marker-end="url(#arrowCF)"/><line x1="290" y1="245" x2="232" y2="278" stroke="#1e293b" stroke-width="2" marker-end="url(#arrowCF)"/><line x1="164" y1="288" x2="136" y2="305" stroke="#1e293b" stroke-width="2" marker-end="url(#arrowCF)"/><text x="138" y="292" font-size="11" fill="#475569">T</text><line x1="236" y1="288" x2="264" y2="305" stroke="#1e293b" stroke-width="2" marker-end="url(#arrowCF)"/><text x="258" y="292" font-size="11" fill="#475569">F</text></svg></div>',
        stemAfterTable: "How many coverage items do you need to test?",
        options: [
            { key: "a", text: "2" },
            { key: "b", text: "4" },
            { key: "c", text: "8" },
            { key: "d", text: "7" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is not correct.",
            c: "Is correct. In branch testing the coverage items are branches, which are represented by the edges of a control flow graph. There are 8 edges in the control flow graph.",
            d: "Is not correct."
        }
    },
    {
        id: "CQ25", chapter: 4, lo: "FL-4.3.3", kLevel: "K2", points: 1, exam: "C", isMultiSelect: false,
        stem: "How can white-box testing be useful in support of black-box testing?",
        options: [
            { key: "a", text: "White-box coverage measures can help testers evaluate black-box tests in terms of the code coverage achieved by these black-box tests" },
            { key: "b", text: "White-box coverage analysis can help testers identify unreachable fragments of the source code" },
            { key: "c", text: "Branch testing subsumes black-box test techniques, so achieving full branch coverage guarantees achieving full coverage of any black-box technique" },
            { key: "d", text: "White-box test techniques can provide coverage items for black-box techniques" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. Performing only black-box testing does not provide a measure of actual code coverage. White-box coverage measures provide an objective measurement of coverage and provide the necessary information to allow additional tests to be generated to increase this coverage.",
            b: "Is not correct. This statement is correct, but it has nothing to do with black-box testing.",
            c: "Is not correct. In general there are no relationships between white-box test techniques and black-box test techniques.",
            d: "Is not correct. White-box test techniques are used to design tests based on the test object itself, while black-box test techniques are used to design tests based on the specification. Therefore, there is no relation between coverage items derived from these two types of test techniques."
        }
    },
    {
        id: "CQ26", chapter: 4, lo: "FL-4.4.1", kLevel: "K2", points: 1, exam: "C", isMultiSelect: false,
        scenario: "Consider the following list:\n\u2022 Correct input not accepted\n\u2022 Incorrect input accepted\n\u2022 Wrong output format\n\u2022 Division by zero",
        stem: "What test technique is MOST PROBABLY used by the tester who uses this list when performing testing?",
        options: [
            { key: "a", text: "Exploratory testing" },
            { key: "b", text: "Fault attack" },
            { key: "c", text: "Checklist-based testing" },
            { key: "d", text: "Boundary value analysis" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Exploratory testing uses test charters, not a list of possible defects/failures.",
            b: "Is correct. This is a list of possible failures. Fault attacks are a methodical approach to the implementation of error guessing and require the tester to create or acquire a list of possible errors, defects and failures, and to design tests that will identify defects associated with the errors, expose the defects, or cause the failures.",
            c: "Is not correct. Both error guessing and checklist-based testing use such lists, however, the list here is of possible failures, not test conditions, and so the MOST PROBABLE test technique is fault attack, which focuses on errors, defects and failures.",
            d: "Is not correct. BVA is based on an analysis of boundary values of equivalence partitions. The above list does not mention equivalence partitions or their boundaries."
        }
    },
    {
        id: "CQ27", chapter: 4, lo: "FL-4.4.3", kLevel: "K2", points: 1, exam: "C", isMultiSelect: false,
        stem: "Which of the following BEST describes how using checklist-based testing can result in increased coverage?",
        options: [
            { key: "a", text: "Checklist items can be defined at a sufficiently low level of detail, so the tester can implement and execute detailed test cases based on these items" },
            { key: "b", text: "Checklists can be automated, so each time an automated test execution covers the checklist items, it results in additional coverage" },
            { key: "c", text: "Each checklist item should be tested separately and independently, so the elements cover different areas of the software" },
            { key: "d", text: "Two testers designing and executing tests based on the same high-level checklist items will typically perform the testing in slightly different ways" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Although it is true that the tester can implement and execute detailed test cases based on the checklist, it does not explain how this would result in increased coverage.",
            b: "Is not correct. Checklist items should not be automated. But even if they are, the automated test scripts always execute the tests in the same way, which usually does not result in increased coverage.",
            c: "Is not correct. It is true that each checklist item should be tested separately and independently. But this impacts the test execution order and does not impact the achieved coverage.",
            d: "Is correct. If the checklists are high-level, some variability in the actual testing is likely to occur, resulting in potentially greater coverage but less repeatability. If two testers follow a checklist of high-level items, each of them may use different test data, test steps, etc."
        }
    },
    {
        id: "CQ28", chapter: 4, lo: "FL-4.5.2", kLevel: "K2", points: 1, exam: "C", isMultiSelect: false,
        stem: "Which of the following provides the BEST example of a scenario-oriented acceptance criterion?",
        options: [
            { key: "a", text: "The application must allow users to delete their account and all associated data upon request" },
            { key: "b", text: "When a customer adds an item to their cart and proceeds to checkout, they should be prompted to log in or create an account if they haven\u2019t already done so" },
            { key: "c", text: "IF (contain(product(23).Name, cart.products())) THEN return FALSE" },
            { key: "d", text: "The website must comply with the ICT Accessibility 508 Standards and ensure that all content is accessible to users with disabilities" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. This acceptance criterion describes what rules or regulations the system must adhere to. This is an example of a rule-oriented acceptance criterion.",
            b: "Is correct. This acceptance criterion describes an example scenario that must be realized by the system. This is an example of a scenario-oriented acceptance criterion.",
            c: "Is not correct. This sentence looks more like a line of code that implements some business rule. Acceptance criteria should be written in language stakeholders understand.",
            d: "Is not correct. This acceptance criterion describes what rules or regulations the system must adhere to. This is an example of a rule-oriented acceptance criterion."
        }
    },
    {
        id: "CQ29", chapter: 4, lo: "FL-4.5.3", kLevel: "K3", points: 1, exam: "C", isMultiSelect: false,
        scenario: "You are using acceptance test-driven development and designing test cases based on the following user story:\n\nAs a Regular or Special user, I want to be able to use my electronic floor card, to access specific floors.\n\nAcceptance Criteria:\nAC1: Regular users have access to floors 1 to 3\nAC2: Floor 4 is only accessible to Special users\nAC3: Special users have all the access rights of Regular users",
        stem: "Which test case is the MOST reasonable one to test AC3?",
        options: [
            { key: "a", text: "Check that a Regular user can access floors 1 and 3" },
            { key: "b", text: "Check that a Regular user cannot access floor 4" },
            { key: "c", text: "Check that a Special user can access floor 5" },
            { key: "d", text: "Check that a Special user can access floors 1, 2 and 3" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. We want to check that Special users have the rights of Regular users, so we need to test access rights for a Special user, not for a Regular user.",
            b: "Is not correct. We want to check that Special users have the rights of Regular users, so we need to test access rights for a Special user, not for a Regular user.",
            c: "Is not correct. There is no floor 5 described in the acceptance criteria. The test cases should not extend the scope of the user story.",
            d: "Is correct. This is the way we can check if a Special user can access floors which are accessible to a Regular user."
        }
    },

    // ==========================================
    // CHAPTER 5: Managing the Test Activities (CQ30-CQ38)
    // ==========================================
    {
        id: "CQ30", chapter: 5, lo: "FL-5.1.1", kLevel: "K2", points: 1, exam: "C", isMultiSelect: false,
        stem: "Which of the following is NOT a purpose of a test plan?",
        options: [
            { key: "a", text: "To define test data and expected results for component tests and component integration tests" },
            { key: "b", text: "To define as exit criteria from the component test level that \u201c100% statement coverage and 100% branch coverage must be achieved\u201d" },
            { key: "c", text: "To describe what fields the test progress report shall contain and what should be the form of this report" },
            { key: "d", text: "To explain why system integration testing will be excluded from testing, although the test strategy requires this test level" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. The test plan may include test data requirements (as part of the test approach), but not the detailed test data for test cases. Test data is part of the test cases, not the test plan.",
            b: "Is not correct. One of the purposes of a test plan is to help ensure that test activities will meet the established criteria, by including entry criteria and exit criteria.",
            c: "Is not correct. Documentation templates are typical content of a test plan.",
            d: "Is not correct. One of the purposes of a test plan is to demonstrate that testing will adhere to the existing test policy and test strategy, or to explain why the testing will deviate from them."
        }
    },
    {
        id: "CQ31", chapter: 5, lo: "FL-5.1.4", kLevel: "K3", points: 1, exam: "C", isMultiSelect: false,
        scenario: "At the beginning of each iteration, the team estimates the amount of work (in person-days) they will need to complete during the iteration. Let E(n) be the estimated amount of work for iteration n, and let A(n) be the actual amount of work done in iteration n. From the third iteration, the team uses the following estimation model based on extrapolation:\n\nE(n) = (3\u00d7A(n\u22121) + A(n\u22122)) / 4",
        tableHtml: '<table class="question-table"><thead><tr><th>Iteration</th><th>Estimated (person-days)</th><th>Actual (person-days)</th></tr></thead><tbody><tr><td>#1</td><td>12</td><td>10</td></tr><tr><td>#2</td><td>11</td><td>12</td></tr><tr><td>#3</td><td>10.5</td><td>8</td></tr><tr><td>#4</td><td>9</td><td>6</td></tr></tbody></table>',
        stemAfterTable: "What is the estimated amount of work for iteration #5?",
        options: [
            { key: "a", text: "10.5 person-days" },
            { key: "b", text: "8.25 person-days" },
            { key: "c", text: "6.5 person-days" },
            { key: "d", text: "9.4 person-days" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is not correct.",
            c: "Is correct. From the table: A(4) = 6 and A(3) = 8. Using the formula: E(5) = (3\u00d7A(4) + A(3)) / 4 = (3\u00d76 + 8) / 4 = 26 / 4 = 6.5 person-days.",
            d: "Is not correct."
        }
    },
    {
        id: "CQ32", chapter: 5, lo: "FL-5.1.5", kLevel: "K3", points: 1, exam: "C", isMultiSelect: false,
        scenario: "You are preparing a test execution schedule for executing seven test cases TC 1 to TC 7. The following figure includes the priorities of these test cases (1=highest priority, 3=lowest priority). The figure also shows the dependencies between test cases using arrows. For instance, the arrow from TC 4 to TC 5 means that TC 5 can only be executed if TC 4 was previously executed.",
        tableHtml: '<table class="question-table"><thead><tr><th>Test Case</th><th>Priority</th><th>Depends On</th></tr></thead><tbody><tr><td>TC 1</td><td>2</td><td>\u2013</td></tr><tr><td>TC 2</td><td>3</td><td>TC 1</td></tr><tr><td>TC 3</td><td>2</td><td>\u2013</td></tr><tr><td>TC 4</td><td>2</td><td>\u2013</td></tr><tr><td>TC 5</td><td>1</td><td>TC 4, TC 2</td></tr><tr><td>TC 6</td><td>3</td><td>\u2013</td></tr><tr><td>TC 7</td><td>1</td><td>TC 4</td></tr></tbody></table>',
        stemAfterTable: "Which test case should be executed sixth?",
        options: [
            { key: "a", text: "TC 3" },
            { key: "b", text: "TC 5" },
            { key: "c", text: "TC 6" },
            { key: "d", text: "TC 2" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. If we consider priorities and dependencies: first run TC 4 (priority 2, needed by TC 7 and TC 5), then TC 7 (priority 1), then TC 1 (priority 2, needed by TC 2 which is needed by TC 5), then TC 2 (priority 3, needed by TC 5), then TC 5 (priority 1). Next is TC 3 (priority 2, higher than TC 6). So the sixth test case is TC 3.",
            b: "Is not correct.",
            c: "Is not correct.",
            d: "Is not correct."
        }
    },
    {
        id: "CQ33", chapter: 5, lo: "FL-5.1.6", kLevel: "K1", points: 1, exam: "C", isMultiSelect: false,
        stem: "What does the test pyramid model show?",
        options: [
            { key: "a", text: "That tests may have different priorities" },
            { key: "b", text: "That tests may have different granularity" },
            { key: "c", text: "That tests may require different coverage criteria" },
            { key: "d", text: "That tests may depend on other tests" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. The test pyramid model does not provide information about test priorities.",
            b: "Is correct. The test pyramid model shows that different tests have different levels of granularity.",
            c: "Is not correct. The test pyramid model is independent of coverage criteria.",
            d: "Is not correct. Test pyramid model does not show any relations between different tests."
        }
    },
    {
        id: "CQ34", chapter: 5, lo: "FL-5.1.7", kLevel: "K2", points: 1, exam: "C", isMultiSelect: false,
        stem: "What is the relationship between the testing quadrants, test levels and test types?",
        options: [
            { key: "a", text: "Testing quadrants represent particular combinations of test levels and test types, defining their location in the software development lifecycle" },
            { key: "b", text: "Testing quadrants describe the degree of granularity of individual test types performed at each test level" },
            { key: "c", text: "Testing quadrants assign the test types that can be performed to the test levels" },
            { key: "d", text: "Testing quadrants group test levels and test types by several criteria such as targeting specific stakeholders" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Testing quadrants group test levels and test types separately. They do not represent combinations and are not related to any location within a software development lifecycle.",
            b: "Is not correct. Testing quadrants do not describe the degree of granularity. Such a model is called the test pyramid.",
            c: "Is not correct. In general any test type can be performed at any test level.",
            d: "Is correct. The testing quadrants group test levels, test types, test activities, test techniques and work products in Agile software development. Tests can be business facing or technology facing, and can support the team or critique the product."
        }
    },
    {
        id: "CQ35", chapter: 5, lo: "FL-5.2.3", kLevel: "K2", points: 1, exam: "C", isMultiSelect: false,
        stem: "Which of the following is an example of how product risk analysis may influence the thoroughness and scope of testing?",
        options: [
            { key: "a", text: "Continuous risk monitoring allows us to identify an emerging risk as soon as possible" },
            { key: "b", text: "Risk identification allows us to implement risk mitigation activities and reduce the risk level" },
            { key: "c", text: "The assessed risk level helps us to select the rigor of testing" },
            { key: "d", text: "Risk analysis allows us to derive coverage items" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Risk monitoring is part of risk control, not risk analysis.",
            b: "Is not correct. Risk identification itself does not allow us to implement risk mitigation activities. The mitigating actions are defined during the risk control phase.",
            c: "Is correct. This is an example of how risk analysis influences the thoroughness and scope of testing.",
            d: "Is not correct. Coverage items are derived using test techniques, not through risk analysis."
        }
    },
    {
        id: "CQ36", chapter: 5, lo: "FL-5.3.2", kLevel: "K2", points: 1, exam: "C", isMultiSelect: false,
        stem: "Which of the following activities in the test process makes the MOST use of test progress reports?",
        options: [
            { key: "a", text: "Test design" },
            { key: "b", text: "Test completion" },
            { key: "c", text: "Test analysis" },
            { key: "d", text: "Test planning" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Test progress reports are mostly used during test monitoring and test control, and test completion, not during test design.",
            b: "Is correct. A test completion report is prepared during test completion, when a project, test level, or test type is complete. This report uses information from test progress reports and other data.",
            c: "Is not correct. Test progress reports are mostly used during test monitoring and test control, and test completion, not during test analysis.",
            d: "Is not correct. Test progress reports are most used during test monitoring and test control, and test completion, not during test planning."
        }
    },
    {
        id: "CQ37", chapter: 5, lo: "FL-5.4.1", kLevel: "K2", points: 1, exam: "C", isMultiSelect: false,
        stem: "Which of the following is NOT an example of how configuration management supports testing?",
        options: [
            { key: "a", text: "All commits to the repository are uniquely identified and version controlled" },
            { key: "b", text: "All changes in the test environment elements are tracked" },
            { key: "c", text: "All requirement specifications are referenced unambiguously in test plans" },
            { key: "d", text: "All identified defects have an assigned status" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. When a user reports a software failure, thanks to the unique identification of commits, it is possible to reassemble the files from the software version which was used by the user and reproduce the failure.",
            b: "Is not correct. If a change to the test environment causes unexpected issues during testing, configuration management allows testers to roll back to a previous version of the environment.",
            c: "Is not correct. Configuration management ensures that all identified documentation (e.g., requirement specifications) and software items are referenced unambiguously in test documentation (e.g., test plans).",
            d: "Is correct. This is ensured by defect management, not by the configuration management process."
        }
    },
    {
        id: "CQ38", chapter: 5, lo: "FL-5.5.1", kLevel: "K3", points: 1, exam: "C", isMultiSelect: false,
        scenario: "Consider the following defect report for a web-based shopping application:\n\nApplication: WebShop v0.99\nDefect: Login button not working\nSteps to Reproduce:\n1. Launch the website\n2. Click on the login button\nExpected result: The user should be redirected to the login page.\nActual result: The login button does not respond when clicked.\nSeverity: High\nPriority: Urgent",
        stem: "What is the MOST important information that is missing from this defect report?",
        options: [
            { key: "a", text: "Name of the tester and date" },
            { key: "b", text: "Test environment elements and their version numbers" },
            { key: "c", text: "Identification of the test object" },
            { key: "d", text: "Impact on the interests of stakeholders" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. This is important, but not as important as test environment elements.",
            b: "Is correct. The important thing that is missing is the identification of the browser and device used for the testing. The browser and device information are important because such a defect can be browser- or device-specific. For example, a login button may work fine on one browser but not on another.",
            c: "Is not correct. The test object is identified (WebShop v0.99).",
            d: "Is not correct. The impact is included \u2013 this is severity (high)."
        }
    },

    // ==========================================
    // CHAPTER 6: Test Tools (CQ39-CQ40)
    // ==========================================
    {
        id: "CQ39", chapter: 6, lo: "FL-6.1.1", kLevel: "K2", points: 1, exam: "C", isMultiSelect: false,
        stem: "Tools from which of the following categories help with the organization of test cases, detected defects and configuration management?",
        options: [
            { key: "a", text: "Test execution and coverage tools" },
            { key: "b", text: "Test design and implementation tools" },
            { key: "c", text: "Defect management tools" },
            { key: "d", text: "Test management tools" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Test execution and coverage tools facilitate the automated execution of test cases and the measurement of coverage. However, these tools do not help with the organization of defects and configuration management.",
            b: "Is not correct. Test design and test implementation tools facilitate the generation of test cases, test data and test procedures, but they do not help with the organization of defects and configuration management.",
            c: "Is not correct. Defect management tools are used to manage defects but are not used to organize test cases or configuration management.",
            d: "Is correct. Test management tools increase the test process efficiency by facilitating the management of the SDLC, requirements, tests, defects, and configuration management."
        }
    },
    {
        id: "CQ40", chapter: 6, lo: "FL-6.2.1", kLevel: "K1", points: 1, exam: "C", isMultiSelect: false,
        stem: "Which of the following is MOST likely to be a benefit of test automation?",
        options: [
            { key: "a", text: "The capability of generating test cases without access to the test basis" },
            { key: "b", text: "The achievement of increased coverage through more objective assessment" },
            { key: "c", text: "The increase in test execution times available with higher processing power" },
            { key: "d", text: "The prevention of human errors through greater consistency and repeatability" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. The generation of test cases by either testers or tools requires access to the test basis.",
            b: "Is not correct. Test automation will provide more objective assessment of coverage, however that objective assessment will not increase the coverage. Only by using the results of the coverage to write further test cases can the coverage possibly be increased.",
            c: "Is not correct. Higher processing power would normally reduce execution times, and increased execution times are not a benefit.",
            d: "Is correct. The prevention of human errors through greater consistency and repeatability is a benefit of test automation as test automation cannot suffer from human errors."
        }
    }
);
