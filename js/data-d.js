// ISTQB CTFL v4.0 - Sample Exam D Questions (40 questions)
QUESTIONS.push(
    // ==========================================
    // CHAPTER 1: Fundamentals of Testing (DQ1-DQ8)
    // ==========================================
    {
        id: "DQ1", chapter: 1, lo: "FL-1.1.1", kLevel: "K1", points: 1, exam: "D", isMultiSelect: false,
        stem: "Which of the following is a typical test objective?",
        options: [
            { key: "a", text: "Finding and fixing defects in the test object" },
            { key: "b", text: "Maintaining effective communications with developers" },
            { key: "c", text: "Validating that legal requirements have been met" },
            { key: "d", text: "Building confidence in the quality of the test object" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Finding and fixing defects in the test object is not a typical test objective as although identifying defects is an objective of testing, fixing defects is not a test activity.",
            b: "Is not correct. Maintaining effective communications with developers is not a typical test objective although it is useful in achieving other objectives of testing, such as providing stakeholders with information that enables them to make informed decisions. It is not a primary reason for performing testing.",
            c: "Is not correct. Validating that legal requirements have been met is not a typical test objective because validation is concerned with checking whether the system meets users\u2019 and other stakeholders\u2019 needs in its operational environment. Checking that legal requirements have been met is a form of verification.",
            d: "Is correct. Building confidence in the quality of the test object is achieved by executing tests that passed."
        }
    },
    {
        id: "DQ2", chapter: 1, lo: "FL-1.2.3", kLevel: "K2", points: 1, exam: "D", isMultiSelect: false,
        scenario: "A designer documents a design for a user interface that does not suitably address disabled users because the designer is tired. The programmer implements the user interface in line with the design but as they are working under severe time pressure, they do not include suitable exception handling in their program code for bonus calculations. When the operational system is used, complaints are made by some disabled users about the interface and the company is subsequently fined by the relevant regulatory authority. No one notices that bonus calculations are sometimes incorrect.",
        stem: "Which of the following statements is CORRECT?",
        options: [
            { key: "a", text: "The miscalculation of bonuses is a defect that occasionally occurs" },
            { key: "b", text: "The fine received for failing to address some disabled users is a failure" },
            { key: "c", text: "The programmer working under severe time pressure is a root cause" },
            { key: "d", text: "The design of the user interface includes a designer error" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. The miscalculation of bonuses is a failure by the system, not a defect.",
            b: "Is not correct. The system not suitably supporting disabled users is a failure which eventually results in a fine, but the fine itself is not a failure (it appears to be the correct functioning of the regulatory system).",
            c: "Is correct. The error is made by the programmer and this mistake is caused by them working under severe time pressure, which is the root cause of the subsequent defect.",
            d: "Is not correct. The poor design of the user interface, which does not suitably address disabled users, is a design defect caused by the designer error. Thus the design of the user interface includes a design defect not a designer error."
        }
    },
    {
        id: "DQ3", chapter: 1, lo: "FL-1.3.1", kLevel: "K2", points: 1, exam: "D", isMultiSelect: false,
        scenario: "Test conditions are being used by testers to generate test cases and execute tests. Even though the test conditions remain the same, the test cases are varied each time.",
        stem: "Which of the following \u2018principles of testing\u2019 is being addressed through the variation of test cases?",
        options: [
            { key: "a", text: "Tests wear out" },
            { key: "b", text: "Absence-of-defects fallacy" },
            { key: "c", text: "Early testing saves time and money" },
            { key: "d", text: "Defects cluster together" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. The \u2018tests wear out\u2019 principle is concerned with the idea that repeating identical tests on unaltered code is unlikely to uncover novel defects and therefore, modifying tests may be essential. By using test conditions to generate new tests each time, the tests will not be identical and the risk of the tests wearing out is reduced.",
            b: "Is not correct. The \u2018absence-of-defects fallacy\u2019 principle is concerned with ensuring that users\u2019 needs are fulfilled even if lots of testing is done and no defects are found (i.e., validation is also necessary). The use of test conditions to generate test cases and execute tests does not directly address this concern.",
            c: "Is not correct. The \u2018early testing saves time and money\u2019 principle is concerned with fixing defects early on to prevent the occurrence of subsequent defects in derived work products, thereby reducing costs and the likelihood of failures. This is typically addressed by starting testing (both static and dynamic) as early as possible, but this is not addressed by using test conditions to generate test cases and execute tests.",
            d: "Is not correct. The \u2018defects cluster together\u2019 principle is concerned with the distribution of defects in a system, which typically follows a Pareto distribution. The use of test conditions to generate test cases and execute tests does not address this concern, which is typically addressed by risk-based testing."
        }
    },
    {
        id: "DQ4", chapter: 1, lo: "FL-1.4.1", kLevel: "K2", points: 1, exam: "D", isMultiSelect: false,
        stem: "Given the following test tasks:",
        stemList: [
            "1. Derive test cases from test conditions",
            "2. Identify reusable testware",
            "3. Organize test cases into test procedures",
            "4. Evaluate the test basis and the test object",
            "",
            "And the following test activities:",
            "",
            "A. Test analysis",
            "B. Test design",
            "C. Test implementation",
            "D. Test completion"
        ],
        stemAfterList: "Which of the following BEST matches the tasks with the activities?",
        options: [
            { key: "a", text: "1B, 2A, 3D, 4C" },
            { key: "b", text: "1B, 2D, 3C, 4A" },
            { key: "c", text: "1C, 2A, 3B, 4D" },
            { key: "d", text: "1C, 2D, 3A, 4B" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is correct. The CORRECT match is: 1B, 2D, 3C, 4A. Test design involves deriving test cases from test conditions (Task 1). Test completion involves identifying reusable testware (Task 2). Test implementation involves organizing test cases into test procedures (Task 3). Test analysis involves evaluating the test basis and the test object (Task 4).",
            c: "Is not correct.",
            d: "Is not correct."
        }
    },
    {
        id: "DQ5", chapter: 1, lo: "FL-1.4.3", kLevel: "K2", points: 1, exam: "D", isMultiSelect: false,
        stem: "Given the following testware:",
        stemList: [
            "i. Test completion report",
            "ii. Data held in a database used for test inputs and expected results",
            "iii. The list of elements needed to build the test environment",
            "iv. Documented sequences of test cases in execution order",
            "v. Test cases"
        ],
        stemAfterList: "Which of the following BEST shows the testware produced as a result of performing test implementation?",
        options: [
            { key: "a", text: "ii, iv" },
            { key: "b", text: "iii, v" },
            { key: "c", text: "i, ii, v" },
            { key: "d", text: "i, iii, iv" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. Items ii and iv in the list are produced as a result of test implementation. Item ii (test data) and item iv (test procedures) are outputs of test implementation.",
            b: "Is not correct. Item iii (test environment requirements) is an output of test design, and item v (test cases) is an output of test design.",
            c: "Is not correct. Item i (test completion report) is an output of test completion.",
            d: "Is not correct. Item i (test completion report) is an output of test completion, and item iii (test environment requirements) is an output of test design."
        }
    },
    {
        id: "DQ6", chapter: 1, lo: "FL-1.4.5", kLevel: "K2", points: 1, exam: "D", isMultiSelect: false,
        stem: "Which of the following is MOST likely to describe a task performed by someone in a test management role?",
        options: [
            { key: "a", text: "Evaluate the test basis and the test object" },
            { key: "b", text: "Define test environment requirements" },
            { key: "c", text: "Assess testability of the test object" },
            { key: "d", text: "Create the test completion report" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. The testing role is primarily responsible for the technical and engineering aspects of testing, such as test analysis, test design, test implementation, and test execution. Evaluating the test basis for defects and the test object for testability are tasks performed as part of test analysis, so it is likely they are tasks performed by the testing role.",
            b: "Is not correct. The testing role is primarily responsible for the technical and engineering aspects of testing. Defining the test environment requirements is a task performed as part of test design, so it is likely to be a task performed by the testing role.",
            c: "Is not correct. The testing role is primarily responsible for the technical and engineering aspects of testing. Assessing the testability of a test object is a task performed as part of test analysis, so it is likely to be a task performed by the testing role.",
            d: "Is correct. The test management role primarily involves activities related to test planning, test monitoring and test control, and test completion. Thus, creating the test completion report, which is the prime output from the test completion, is likely to be a task performed by the test management role."
        }
    },
    {
        id: "DQ7", chapter: 1, lo: "FL-1.5.2", kLevel: "K1", points: 1, exam: "D", isMultiSelect: false,
        stem: "Which of the following is an advantage of the whole team approach?",
        options: [
            { key: "a", text: "Improved communication between team members" },
            { key: "b", text: "Decreased individual accountability for quality" },
            { key: "c", text: "Faster deployment of deliverables to the end users" },
            { key: "d", text: "Reduced collaboration with external business users" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. The whole team approach promotes robust communication and collaboration between the team members.",
            b: "Is not correct. While the whole team approach prioritizes collective accountability for quality, each individual team member is still equally accountable for quality.",
            c: "Is not correct. The whole team approach is about how the team works together, with the aim of higher quality deliverables, but it does not necessarily result in faster deployment to end users.",
            d: "Is not correct. When using the whole team approach, testers work with business representatives to create acceptance tests. There is no suggestion that the approach will reduce collaboration with external business users."
        }
    },
    {
        id: "DQ8", chapter: 1, lo: "FL-1.5.3", kLevel: "K2", points: 1, exam: "D", isMultiSelect: false,
        stem: "Given the following benefits and drawbacks of the independence of testing:",
        stemList: [
            "i. The testers work in a different location from the developers",
            "ii. Testers question the assumptions programmers make while writing code",
            "iii. A confrontational dynamic has been established between testers and developers",
            "iv. Developers have convinced themselves that testers are mostly accountable for quality",
            "v. Testers have different biases than those held by the developers"
        ],
        stemAfterList: "Which are MOST likely to be considered benefits?",
        options: [
            { key: "a", text: "i, iv" },
            { key: "b", text: "ii, v" },
            { key: "c", text: "i, iii, iv" },
            { key: "d", text: "ii, iii, v" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Item i is a disadvantage (isolation reduces collaboration) and item iv is a disadvantage (developers feeling less accountable for quality).",
            b: "Is correct. Item ii (testers challenging assumptions) and item v (testers having different biases) are both benefits of the independence of testing.",
            c: "Is not correct. Items i, iii, and iv are all disadvantages of independence of testing.",
            d: "Is not correct. While items ii and v are benefits, item iii (confrontational dynamic) is a disadvantage."
        }
    },

    // ==========================================
    // CHAPTER 2: Testing Throughout the SDLC (DQ9-DQ14)
    // ==========================================
    {
        id: "DQ9", chapter: 2, lo: "FL-2.1.2", kLevel: "K1", points: 1, exam: "D", isMultiSelect: false,
        stem: "Which of the following is a good testing practice that applies to all software development lifecycles?",
        options: [
            { key: "a", text: "Each test level has specific and distinct test objectives" },
            { key: "b", text: "Test implementation and execution for a given test level should start during the corresponding development phase" },
            { key: "c", text: "Testers should start test design as soon as drafts of the relevant work products become available" },
            { key: "d", text: "Every dynamic testing activity has a corresponding static testing activity" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. Each test level has specific and distinct test objectives as a different form of test object (e.g., single component and complete system) is tested at each test level and overlapping test objectives would lead to unnecessary duplication.",
            b: "Is not correct. Test analysis and test design for a given test level should start during the corresponding development phase to facilitate early testing. Test implementation will generally start later, and test execution will start during the test level.",
            c: "Is not correct. Test design for a given test level should start during the corresponding development phase to facilitate early testing, however test design (e.g., test case generation) needs to be based on an agreed test basis, not an early draft, otherwise significant test effort may be wasted on creating test cases for a design that later changes.",
            d: "Is not correct. Quality control applies to all development activities, meaning that every software development activity has a corresponding test activity. However, the same symmetry does not apply to dynamic testing and static testing. There are some static testing activities (e.g., static analysis) for which there is no obvious corresponding dynamic testing activity."
        }
    },
    {
        id: "DQ10", chapter: 2, lo: "FL-2.1.3", kLevel: "K1", points: 1, exam: "D", isMultiSelect: false,
        stem: "Which of the following is an example of a test-first approach to development?",
        options: [
            { key: "a", text: "Behavior-Driven Development" },
            { key: "b", text: "Test Level Driven Development" },
            { key: "c", text: "Function-Driven Development" },
            { key: "d", text: "Performance-Driven Development" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. Behavior-Driven Development (BDD) is a well-known example of a test-first approach to development.",
            b: "Is not correct. Test Level Driven Development is not a correct example of a test-first approach to development.",
            c: "Is not correct. Function-Driven Development is not a correct example of a test-first approach to development.",
            d: "Is not correct. Performance-Driven Development is not a correct example of a test-first approach to development."
        }
    },
    {
        id: "DQ11", chapter: 2, lo: "FL-2.1.4", kLevel: "K2", points: 1, exam: "D", isMultiSelect: false,
        stem: "Which of the following is MOST likely to be a challenge encountered when implementing DevOps?",
        options: [
            { key: "a", text: "Making sure that non-functional quality characteristics are not overlooked" },
            { key: "b", text: "Managing continuously changing test environments" },
            { key: "c", text: "The need for more manual testers with suitable experience" },
            { key: "d", text: "Setting up the test automation as part of the delivery pipeline" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. DevOps generally increases the visibility of non-functional quality characteristics, such as performance and reliability.",
            b: "Is not correct. Automated processes like continuous integration/continuous delivery (CI/CD) used in DevOps facilitate stable test environments.",
            c: "Is not correct. Automated processes like CI/CD used in DevOps generally reduce the need for manual testing.",
            d: "Is correct. DevOps implementation can pose several risks and challenges, including the need to define and set up the delivery pipeline, introduce and maintain CI/CD tools, and establish and maintain test automation."
        }
    },
    {
        id: "DQ12", chapter: 2, lo: "FL-2.1.6", kLevel: "K2", points: 1, exam: "D", isMultiSelect: false,
        stem: "Which of the following BEST describes retrospectives?",
        options: [
            { key: "a", text: "Retrospectives allow team members to identify other team members who did not fully contribute to achieving quality as required by the whole team approach" },
            { key: "b", text: "Retrospectives give testers an opportunity to identify activities that were successful so that these are retained when potential improvements are made in the future" },
            { key: "c", text: "Retrospectives are where agile team members are allowed to voice their concerns about management and customers in a blameless environment" },
            { key: "d", text: "Retrospectives give agile team members a forum where they focus on discussing the plan and technical decisions for the next iteration" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. The benefits of retrospectives include team bonding and learning from sharing issues, and better collaboration between developers and testers through reviewing and improving working practices. Calling out individuals who a team member may feel did not fully contribute to achieving quality will not contribute to this team bonding and collaboration.",
            b: "Is correct. During the retrospective, the group discusses what aspects of the project were successful and should be retained, as well as areas that could be improved, and how to do so.",
            c: "Is not correct. The benefits of retrospectives are based on increased effectiveness and efficiency through process improvements; they are not an opportunity to let off steam and criticize management and customers.",
            d: "Is not correct. Retrospectives are meetings that are typically held at the end of an iteration where team members will focus on discussing quality-related issues that have occurred in the current iteration. They are not used for making plans or technical decisions for the next iteration; this would be done in the iteration planning meeting at the start of the next iteration."
        }
    },
    {
        id: "DQ13", chapter: 2, lo: "FL-2.2.2", kLevel: "K2", points: 1, exam: "D", isMultiSelect: false,
        stem: "Which of the following tests is MOST likely to be performed as part of functional testing?",
        options: [
            { key: "a", text: "The test checks that the sort function puts the elements of the list or array in ascending order" },
            { key: "b", text: "The test checks whether the sort function completes sorting within one second of starting" },
            { key: "c", text: "The test checks how easily the sort function can be changed from sorting ascending to sorting descending" },
            { key: "d", text: "The test checks that the sort function still functions correctly when moved from a 32-bit to a 64-bit architecture" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. Checking that the sort function puts the elements of the list or array in ascending order is evaluating the functional correctness of the sort function, which is part of functional testing.",
            b: "Is not correct. Assessing whether the sort function meets its non-functional requirement to complete within one second is part of testing its performance efficiency, which is part of non-functional testing.",
            c: "Is not correct. Evaluating the ease with which the sort function can be modified from sorting ascending to sorting descending is testing its modifiability, a form of non-functional maintainability testing, which is part of non-functional testing.",
            d: "Is not correct. Assessing that the sort function still functions correctly when moved from a 32-bit to a 64-bit architecture is testing its adaptability, a form of portability testing, which is part of non-functional testing."
        }
    },
    {
        id: "DQ14", chapter: 2, lo: "FL-2.3.1", kLevel: "K2", points: 1, exam: "D", isMultiSelect: false,
        stem: "Which of the following is MOST likely to be a trigger that leads to maintenance testing of a currency exchange system?",
        options: [
            { key: "a", text: "The developers reported that changing the currency exchange system was difficult and the testers decided to check if this was true" },
            { key: "b", text: "The refund option of the currency exchange system was removed as it did not always repay the correct amount to customers" },
            { key: "c", text: "The agile team has started developing a user story that adds a new customer loyalty feature to the currency exchange system" },
            { key: "d", text: "The language support option of the currency exchange system was used to enable both English and local language currency transactions" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Assuming that testers could check the ease of changing the currency exchange system then it would be done by maintainability testing rather than maintenance testing, so this is not a trigger for maintenance testing.",
            b: "Is correct. A system modification (such as a fix or enhancement) is an example of a trigger for maintenance testing. The removal of the refund option of the currency exchange system was a fix that would lead to maintenance testing.",
            c: "Is not correct. If the agile team has started developing a user story that adds a new customer loyalty feature to the currency exchange system, then this will result in them testing the new feature, and then they would perform regression testing. No maintenance testing is required in this situation.",
            d: "Is not correct. Reconfiguration of the currency exchange system to support both the local language and English currency transactions is not a system modification, a change to the operational environment, or a system retirement, which are the three triggers for maintenance testing."
        }
    },

    // ==========================================
    // CHAPTER 3: Static Testing (DQ15-DQ18)
    // ==========================================
    {
        id: "DQ15", chapter: 3, lo: "FL-3.1.1", kLevel: "K1", points: 1, exam: "D", isMultiSelect: false,
        stem: "Which of the following CANNOT be examined by static testing?",
        options: [
            { key: "a", text: "Contract" },
            { key: "b", text: "Test plan" },
            { key: "c", text: "Encrypted code" },
            { key: "d", text: "Test charter" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Most work products can be examined using some form of static testing, and a contract must be interpretable by humans and so could be reviewed, which is a form of static testing.",
            b: "Is not correct. Most work products can be examined using some form of static testing, and a test plan must be interpretable by humans and so could be reviewed, which is a form of static testing.",
            c: "Is correct. Most work products can be examined using some form of static testing; however it is not suitable for work products that are too complex for human interpretation and should not be analyzed by tools, and encrypted code is too complex for humans and if it is properly encrypted it will not be analyzable by most tools.",
            d: "Is not correct. Most work products can be examined using some form of static testing, and a test charter must be interpretable by humans and so could be reviewed, which is a form of static testing."
        }
    },
    {
        id: "DQ16", chapter: 3, lo: "FL-3.1.2", kLevel: "K2", points: 1, exam: "D", isMultiSelect: false,
        stem: "Which of the following statements about the value of static testing is CORRECT?",
        options: [
            { key: "a", text: "The defect types found by static testing are different from the defect types that can be found by dynamic testing" },
            { key: "b", text: "Dynamic testing can detect the defect types that can be found by static testing plus some additional defect types" },
            { key: "c", text: "Dynamic testing can identify some of the defects that can be found by static testing but not all of them" },
            { key: "d", text: "Static testing can identify the defect types that can be found by dynamic testing as well as some extra defect types" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Some defect types can be found by both static testing and dynamic testing.",
            b: "Is not correct. Some defect types can only be detected by static testing, such as unreachable code, design patterns not implemented as desired and defects in non-executable work products.",
            c: "Is correct. Some defect types can only be detected by static testing. Some defect types can be found by both static testing and dynamic testing. And some defect types can only be detected by dynamic testing, such as performance issues or memory issues that can only be observed when executing the code.",
            d: "Is not correct. Some defect types can only be detected by dynamic testing, such as performance issues or memory issues."
        }
    },
    {
        id: "DQ17", chapter: 3, lo: "FL-3.2.2", kLevel: "K2", points: 1, exam: "D", isMultiSelect: false,
        stem: "Given the following descriptions of review activities:",
        stemList: [
            "1. Detected anomalies are deliberated upon, and determinations are reached regarding their status, ownership, and any further steps needed",
            "2. Defects are recorded, and any needed updates are addressed prior to the acceptance of the work product",
            "3. Reviewers employ techniques to come up with suggestions and questions about the work product and to spot anomalies",
            "4. The objective of the review and its schedule are established to ensure a focused and efficient review",
            "5. Participants are provided with access to the item being reviewed"
        ],
        stemAfterList: "Which of the following is the CORRECT sequence in the review process of the activities that correspond to the descriptions?",
        options: [
            { key: "a", text: "4 \u2013 3 \u2013 5 \u2013 2 \u2013 1" },
            { key: "b", text: "4 \u2013 5 \u2013 3 \u2013 1 \u2013 2" },
            { key: "c", text: "5 \u2013 4 \u2013 1 \u2013 3 \u2013 2" },
            { key: "d", text: "5 \u2013 4 \u2013 3 \u2013 2 \u2013 1" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is correct. The correct sequence is: 4 (Planning) \u2013 5 (Review initiation) \u2013 3 (Individual review) \u2013 1 (Communication and analysis) \u2013 2 (Fixing and reporting).",
            c: "Is not correct.",
            d: "Is not correct."
        }
    },
    {
        id: "DQ18", chapter: 3, lo: "FL-3.2.3", kLevel: "K1", points: 1, exam: "D", isMultiSelect: false,
        stem: "Which participant in the review process is responsible for ensuring that the review meetings run effectively and that everyone at the meetings can voice their opinions freely?",
        options: [
            { key: "a", text: "Manager" },
            { key: "b", text: "Moderator" },
            { key: "c", text: "Chairperson" },
            { key: "d", text: "Review Leader" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. The manager is responsible for deciding what needs to be reviewed and allocating resources, such as staff and time, for the review.",
            b: "Is correct. The moderator (or facilitator) is responsible for ensuring that the review meetings run effectively, including managing time, mediating discussions, and creating a safe environment where everyone can voice their opinions freely.",
            c: "Is not correct. The chairperson is not a recognized role in reviews.",
            d: "Is not correct. The review leader is responsible for overseeing the review process, such as selecting the review team members, scheduling review meetings, and ensuring that the review is completed successfully."
        }
    },

    // ==========================================
    // CHAPTER 4: Test Analysis and Design (DQ19-DQ29)
    // ==========================================
    {
        id: "DQ19", chapter: 4, lo: "FL-4.1.1", kLevel: "K2", points: 1, exam: "D", isMultiSelect: false,
        scenario: "You perform system testing of an e-commerce web application and are provided with the following requirement:\n\nREQ 05-017. If the total cost of purchases exceeds $100, the customer gets a 5% discount on subsequent purchases. Otherwise, the customer does not receive a discount.",
        stem: "Which test techniques will be MOST helpful in designing test cases based on this requirement?",
        options: [
            { key: "a", text: "White-box test techniques" },
            { key: "b", text: "Black-box test techniques" },
            { key: "c", text: "Experience-based test techniques" },
            { key: "d", text: "Risk-based test techniques" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. The document does not refer to the test object\u2019s internal structure but specifies the desired behavior of the test object. Therefore, white-box test techniques will not be helpful in designing test cases.",
            b: "Is correct. The document is a requirement that specifies the desired behavior of the test object. Therefore, the most suitable test techniques in this case are the black-box test techniques (e.g., Boundary Value Analysis or Decision Table Testing).",
            c: "Is not correct. Although experience-based test techniques can be used to design test cases based on this document, black-box test techniques will be more suitable. The document describes a precise business rule and, in addition, wording like \u201cexceeds $100\u201d suggests the existence of important equivalence partition boundaries that should be tested using black-box test techniques like Boundary Value Analysis.",
            d: "Is not correct. Risk-based test techniques are not a recognized type of test technique."
        }
    },
    {
        id: "DQ20", chapter: 4, lo: "FL-4.2.1", kLevel: "K3", points: 1, exam: "D", isMultiSelect: true,
        scenario: "The system for selling cinema tickets calculates the discount type based on the client\u2019s birth year (BY) and on the current year (CY) as follows:\n\nLet D be the difference between CY and BY, that is, D = CY \u2013 BY\n\u2022 If D < 0 then print the error message \u201cbirth year cannot be greater than current year\u201d\n\u2022 If 0 \u2264 D < 18 then apply the student discount\n\u2022 If 18 \u2264 D < 65 then apply no discount\n\u2022 If D \u2265 65 then apply the pensioner discount\n\nYour test suite already contains two test cases:\n\u2022 BY = 1990, CY = 2020, expected result: no discount\n\u2022 BY = 2030, CY = 2029, expected result: print the error message",
        stem: "Which of the following test data sets should be added to achieve full valid equivalence partitioning coverage for the discount type?",
        options: [
            { key: "a", text: "BY = 2001, CY = 2065" },
            { key: "b", text: "BY = 1900, CY = 1965" },
            { key: "c", text: "BY = 1965, CY = 1900" },
            { key: "d", text: "BY = 2011, CY = 2029" },
            { key: "e", text: "BY = 2000, CY = 2000" }
        ],
        correctAnswer: "K38x",
        instruction: "Select TWO options.",
        explanation: {
            a: "Is not correct. CY \u2013 BY = 64, so these inputs correspond to the already covered \u201cno discount\u201d partition.",
            b: "Is correct. CY \u2013 BY = 65, so these inputs correspond to a partition that is not yet covered (\u201cpensioner discount\u201d).",
            c: "Is not correct. CY \u2013 BY = \u201365, so these inputs correspond to the already covered \u201cerror message\u201d partition.",
            d: "Is not correct. CY \u2013 BY = 18, so these inputs correspond to the already covered \u201cno discount\u201d partition.",
            e: "Is correct. CY \u2013 BY = 0, so these inputs correspond to a partition that is not yet covered (\u201cstudent discount\u201d)."
        }
    },
    {
        id: "DQ21", chapter: 4, lo: "FL-4.2.2", kLevel: "K3", points: 1, exam: "D", isMultiSelect: false,
        scenario: "You are testing a temperature control system for a horticultural cold storage facility. The system receives the temperature (in full degrees Celsius) as the input. If the temperature is between 0 and 2 degrees inclusive, the system displays the message \u201ctemperature OK\u201d. For lower temperatures, the system displays the message \u201ctemperature too low\u201d and for higher temperatures it displays the message \u201ctemperature too high\u201d.",
        stem: "Using two-value boundary value analysis, which of the following sets of test inputs provides the highest level of boundary value coverage?",
        options: [
            { key: "a", text: "\u20131, 3" },
            { key: "b", text: "0, 2" },
            { key: "c", text: "\u20131, 0, 2, 3" },
            { key: "d", text: "\u20132, 0, 2, 4" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Only 2 out of 4 boundary values are covered.",
            b: "Is not correct. Only 2 out of 4 boundary values are covered.",
            c: "Is correct. The boundary values are \u20131 (for the \u201ctemperature too low\u201d partition), 0, 2 (for the \u201ctemperature OK\u201d partition) and 3 (for the \u201ctemperature too high\u201d partition). All 4 boundary values are covered.",
            d: "Is not correct. Only 2 out of 4 boundary values are covered (\u20132 and 4 are not boundary values for 2-value BVA)."
        }
    },
    {
        id: "DQ22", chapter: 4, lo: "FL-4.2.3", kLevel: "K3", points: 1, exam: "D", isMultiSelect: false,
        scenario: "You are designing test cases based on the following decision table.",
        tableHtml: '<table class="question-table"><thead><tr><th></th><th>R1</th><th>R2</th><th>R3</th><th>R4</th><th>R5</th><th>R6</th><th>R7</th></tr></thead><tbody><tr><td><strong>C1: Age</strong></td><td>0-18</td><td>19-65</td><td>19-65</td><td>&gt;65</td><td>0-18</td><td>19-65</td><td>&gt;65</td></tr><tr><td><strong>C2: Experience</strong></td><td>\u2013</td><td>0-4</td><td>&gt;4</td><td>\u2013</td><td>\u2013</td><td>\u2013</td><td>\u2013</td></tr><tr><td><strong>C3: Registered?</strong></td><td>NO</td><td>NO</td><td>NO</td><td>NO</td><td>YES</td><td>YES</td><td>YES</td></tr><tr><td colspan="8" style="border-top:2px solid var(--border-color);"><strong>Actions</strong></td></tr><tr><td>Category</td><td>A</td><td>A</td><td>B</td><td>B</td><td>B</td><td>D</td><td>C</td></tr></tbody></table>',
        stemAfterTable: "So far you have designed the following test cases:\n\u2022 TC1: 19-year-old, unregistered man with no experience; expected result: category A\n\u2022 TC2: 65-year-old, unregistered woman with 5 years of experience; expected result: category B\n\u2022 TC3: 66-year-old, registered man with no experience; expected result: category C\n\u2022 TC4: 65-year-old, registered woman with 4 years of experience; expected result: category D\n\nWhich of the following test cases, when added to the existing set of test cases, will increase the decision table coverage?",
        options: [
            { key: "a", text: "66-year-old, unregistered man with no experience; expected result: category B" },
            { key: "b", text: "55-year-old, unregistered woman with 2 years of experience; expected result: category A" },
            { key: "c", text: "19-year-old, registered woman with 5 years of experience; expected result: category D" },
            { key: "d", text: "No additional test case can increase the already achieved decision table coverage" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. The conditions \u201c66-year-old\u201d, \u201cunregistered\u201d and \u201cno experience\u201d match rule R4, which is not covered by the existing test cases, so after adding this test case, the decision table coverage will increase.",
            b: "Is not correct. The conditions \u201c55-year-old\u201d, \u201cunregistered\u201d and \u201c2 years of experience\u201d match rule R2, already covered by TC1. So adding this test case will not increase the coverage.",
            c: "Is not correct. The conditions \u201c19-year-old\u201d, \u201cregistered\u201d and \u201c5 years of experience\u201d match rule R6, already covered by TC4. So adding this test case will not increase the coverage.",
            d: "Is not correct. The existing test cases cover only 4 out of 7 columns of the decision table. The coverage can be increased by adding test cases that cover yet uncovered columns, that is, R1, R4 and R5."
        }
    },
    {
        id: "DQ23", chapter: 4, lo: "FL-4.2.4", kLevel: "K3", points: 1, exam: "D", isMultiSelect: false,
        scenario: "You are applying state transition testing to the hotel room reservation system modeled by the following state transition table, with 4 states and 5 different events:",
        tableHtml: '<table class="question-table"><thead><tr><th>State \\ Event</th><th>Available</th><th>NotAvailable</th><th>ChangeRoom</th><th>Cancel</th><th>Pay</th></tr></thead><tbody><tr><td><strong>S1: Requesting</strong></td><td>S2</td><td>S3</td><td></td><td></td><td></td></tr><tr><td><strong>S2: Confirmed</strong></td><td></td><td></td><td>S1</td><td>S4</td><td>S4</td></tr><tr><td><strong>S3: Waiting list</strong></td><td>S2</td><td></td><td></td><td>S4</td><td></td></tr><tr><td><strong>S4: End</strong></td><td></td><td></td><td></td><td></td><td></td></tr></tbody></table>',
        stemAfterTable: "Assuming all test cases start in the \u2018Requesting\u2019 state, which of the following test cases, represented as sequences of events, achieves the highest valid transitions coverage?",
        options: [
            { key: "a", text: "NotAvailable, Available, ChangeRoom, NotAvailable, Cancel" },
            { key: "b", text: "Available, ChangeRoom, NotAvailable, Available, Pay" },
            { key: "c", text: "Available, ChangeRoom, Available, ChangeRoom, NotAvailable" },
            { key: "d", text: "NotAvailable, Cancel, ChangeRoom, Available, Pay" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. This sequence of five events covers 4 different valid transitions (both \u201cNotAvailable\u201d events correspond to the same transition between S1 and S3). This test case covers 4 out of 7 valid transitions.",
            b: "Is correct. This sequence of five events covers 5 different transitions (the first \u201cAvailable\u201d event corresponds to a transition between S1 and S2, and the second \u201cAvailable\u201d event corresponds to a transition between S3 and S2, so two different transitions are covered). This test case covers 5 out of 7 valid transitions and achieves the highest valid transitions coverage.",
            c: "Is not correct. This sequence of five events covers 3 different transitions (both \u201cAvailable\u201d events correspond to the same transition from S1 to S2; both \u201cChangeRoom\u201d events correspond to the same transition from S2 to S1). This test case covers 3 out of 7 valid transitions.",
            d: "Is not correct. This sequence of five events does not represent a feasible test case, because after \u201cCancel\u201d the system ends up in the End state and no further valid transitions can be executed."
        }
    },
    {
        id: "DQ24", chapter: 4, lo: "FL-4.3.1", kLevel: "K2", points: 1, exam: "D", isMultiSelect: false,
        scenario: "Your test suite S for a program P achieves 100% statement coverage. It consists of three test cases, each of which achieves 50% statement coverage.",
        stem: "Which of the following statements is CORRECT?",
        options: [
            { key: "a", text: "Executing S will cause all possible failures in P" },
            { key: "b", text: "S achieves 100% branch coverage for P" },
            { key: "c", text: "Every executable statement in P containing a defect has been run at least once during the execution of S" },
            { key: "d", text: "After removing one test case from S, the remaining two test cases will still achieve 100% statement coverage" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. A statement with a defect, when executed, does not have to cause a failure. For example, a statement x := y / z will cause a failure only when z equals 0.",
            b: "Is not correct. 100% statement coverage does not guarantee 100% branch coverage.",
            c: "Is correct. 100% statement coverage means that each executable statement was executed at least once.",
            d: "Is not correct. The removed test case may provide coverage of some statements that are not covered by either of the other two test cases, in which case the remaining two test cases together will not achieve 100% statement coverage."
        }
    },
    {
        id: "DQ25", chapter: 4, lo: "FL-4.3.3", kLevel: "K2", points: 1, exam: "D", isMultiSelect: false,
        stem: "Why does white-box testing facilitate defect detection even when the software specification is vague, outdated or incomplete?",
        options: [
            { key: "a", text: "Test cases are designed based on the structure of the test object rather than the specification" },
            { key: "b", text: "For each white-box test technique the coverage can be well-defined and easily measured" },
            { key: "c", text: "White-box test techniques are very well designed to detect omissions in the requirements" },
            { key: "d", text: "White-box test techniques can be used in both static testing and dynamic testing" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. A fundamental strength that all white-box test techniques share is that the entire software implementation is taken into account during testing, which facilitates defect detection even when the software specification is vague, outdated or incomplete.",
            b: "Is not correct. The fact that the coverage can be precisely defined is not the right reason. The achieved level of coverage would have much more impact than the possibility to measure the coverage.",
            c: "Is not correct. If the software does not implement one or more requirements, white-box testing is unlikely to detect the resulting defects of omission.",
            d: "Is not correct. While this is true, this is not the right answer, because there is no connection between the capability to be used in both static testing and dynamic testing and the claim that white-box testing facilitates defect detection with poor specifications."
        }
    },
    {
        id: "DQ26", chapter: 4, lo: "FL-4.4.1", kLevel: "K2", points: 1, exam: "D", isMultiSelect: false,
        stem: "Which of the following is NOT anticipated by the tester while applying error guessing?",
        options: [
            { key: "a", text: "The developer misunderstood the formula in the user story for calculating the interest" },
            { key: "b", text: "The developer wrote \u201cFA = A*(1+IR^N)\u201d instead of \u201cFA = A*(1+IR)^N\u201d in the source code" },
            { key: "c", text: "The developer missed the seminar on new compound interest rate legislation" },
            { key: "d", text: "The accuracy of the interest calculated by the system is not precise enough" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. This is an example of anticipating the developer\u2019s error.",
            b: "Is not correct. This is an example of anticipating the defect.",
            c: "Is correct. This is an example of a potential root cause of a defect, which is neither an error, defect nor failure, and difficult for the tester to anticipate.",
            d: "Is not correct. This is an example of anticipating a failure, perhaps based on experience of previous systems in this application domain."
        }
    },
    {
        id: "DQ27", chapter: 4, lo: "FL-4.4.2", kLevel: "K2", points: 1, exam: "D", isMultiSelect: false,
        stem: "Which of the following is true about exploratory testing?",
        options: [
            { key: "a", text: "Test cases are designed before the exploratory testing session starts" },
            { key: "b", text: "The tester can perform test execution, but cannot perform test design" },
            { key: "c", text: "Exploratory testing results are good predictors of the number of remaining defects" },
            { key: "d", text: "During exploratory testing the tester may use black-box test techniques" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. In exploratory testing, test cases are usually created during the exploratory testing session, alongside test analysis, test implementation and test execution.",
            b: "Is not correct. In exploratory testing, tests are simultaneously designed, executed, and evaluated while the tester learns about the test object.",
            c: "Is not correct. Exploratory test results depend heavily on the tester\u2019s experience. So, even if the test results of exploratory testing can be used as a predictor of risk, they are not a good example of reliable defect prediction models that can predict the number of remaining defects.",
            d: "Is correct. During exploratory testing, the testers can use any test techniques that they find useful."
        }
    },
    {
        id: "DQ28", chapter: 4, lo: "FL-4.5.1", kLevel: "K2", points: 1, exam: "D", isMultiSelect: false,
        stem: "Which collaborative user story writing practice enables the team to achieve a collective understanding of what needs to be delivered?",
        options: [
            { key: "a", text: "Planning poker, so that a team can achieve consensus on the effort needed to implement a user story" },
            { key: "b", text: "Reviews, so that a team can detect inconsistencies and contradictions in a user story" },
            { key: "c", text: "Iteration planning, so that user stories with the highest business value for a customer can be prioritized for implementation" },
            { key: "d", text: "Conversation, so that team members can understand how the software will be used" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Planning poker can estimate effort for a user story that is already written. It does not help in understanding what should be delivered.",
            b: "Is not correct. Reviews are not a collaborative user story writing practice.",
            c: "Is not correct. Iteration planning is a project-related practice, used to plan the work, not to understand what needs to be delivered.",
            d: "Is correct. Conversation explains how the software will be used and often allows the team to define meaningful acceptance criteria, thus obtaining a shared vision of what should be delivered."
        }
    },
    {
        id: "DQ29", chapter: 4, lo: "FL-4.5.3", kLevel: "K3", points: 1, exam: "D", isMultiSelect: false,
        scenario: "You have just started designing test cases for the following user story.\n\nAs a customer,\nI want to be able to filter search results by price range, so that I can find products within my budget more easily.\n\nAcceptance criteria:\n1. The filter should work for all versions of the application from version 3.0 upwards\n2. The filter should allow the customer to set a price range with a minimum and a maximum price\n3. The search results should update dynamically as the customer adjusts the price range filter\n\nIn all test cases the precondition is as follows: there are only two products available, products A and B. Product A costs $100 and product B costs $110.",
        stem: "Which of the following is the BEST example of a test case for this user story?",
        options: [
            { key: "a", text: "Enter webpage and set filter to show prices between $90 and $100. Expected result: results show product A only. Set maximum price to $110. Expected result: results now include both products A and B" },
            { key: "b", text: "Enter webpage. Expected result: the default minimum and maximum prices are $100 and $110 respectively. Add product C to stock, with price $120. Refresh the client\u2019s webpage. Expected result: the default maximum price changes to $120" },
            { key: "c", text: "Enter webpage and set filter to show prices between $90 and $115. Expected result: results show both products A and B. Change currency from USD to EUR. Expected result: the filter range changes correctly to EUR values, according to the current exchange rate" },
            { key: "d", text: "Enter webpage with three different browsers: Edge, Chrome and Opera. In each browser set filter between $90 and $110. Expected result: results include both products A and B and the results layout is the same in all three browsers" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. This test case is related to acceptance criteria 2 and 3, because we check if we can set price range (acceptance criterion 2) and if the results update dynamically after adjusting the price range filter (acceptance criterion 3).",
            b: "Is not correct. This test case is not related to any of the acceptance criteria. It checks if the filter dynamically sets the default minimum and maximum price range, and not that a customer can do it.",
            c: "Is not correct. This test case is not related to any of the acceptance criteria. It checks the currency exchange feature, which is not discussed in this user story.",
            d: "Is not correct. This test case is not related to any of the acceptance criteria. It checks the application\u2019s compatibility with different browsers, which is not discussed in this user story."
        }
    },

    // ==========================================
    // CHAPTER 5: Managing the Test Activities (DQ30-DQ38)
    // ==========================================
    {
        id: "DQ30", chapter: 5, lo: "FL-5.1.3", kLevel: "K2", points: 1, exam: "D", isMultiSelect: true,
        stem: "Which of the following BEST define EXIT criteria in a testing project?",
        options: [
            { key: "a", text: "Budget is approved" },
            { key: "b", text: "Budget runs out" },
            { key: "c", text: "Test basis is available" },
            { key: "d", text: "Test cases achieved at least 80% statement coverage" },
            { key: "e", text: "All test analysts are ISTQB certified at the Foundation Level" }
        ],
        correctAnswer: "K38w",
        instruction: "Select TWO options.",
        explanation: {
            a: "Is not correct. The approval of the budget is an example of an entry criterion. It would make no sense to approve the budget for some activity that has already been done.",
            b: "Is correct. Running out of budget can be viewed as a valid exit criterion.",
            c: "Is not correct. Availability of resources is an example of an entry criterion for testing.",
            d: "Is correct. Coverage is a measure of thoroughness, so it is a typical exit criterion.",
            e: "Is not correct. This is an example of an entry criterion, checked before the project starts."
        }
    },
    {
        id: "DQ31", chapter: 5, lo: "FL-5.1.4", kLevel: "K3", points: 1, exam: "D", isMultiSelect: false,
        scenario: "The team wants to estimate the time needed for one tester to execute four test cases for a software component. The team has gathered the following measures of the effort used to execute a single test case:\n\n\u2022 Best-case scenario: 1 hour\n\u2022 Worst-case scenario: 8 hours\n\u2022 Most likely scenario: 3 hours",
        stem: "Given that the three-point estimation technique is being used, what is the final estimate of the time needed to execute all four test cases?",
        options: [
            { key: "a", text: "14 hours" },
            { key: "b", text: "3.5 hours" },
            { key: "c", text: "16 hours" },
            { key: "d", text: "12 hours" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. Using the three-point estimation technique, the final estimate (E) is calculated as: E = (a + 4*m + b) / 6, where a is the most optimistic estimate, m is the most likely estimate, and b is the most pessimistic estimate. E = (1h + 4*3h + 8h) / 6 = 3.5 hours per test case. So, the total time needed for 4 test cases is: 3.5h \u00d7 4 = 14 hours.",
            b: "Is not correct. 3.5 hours is the estimate for a single test case, not all four.",
            c: "Is not correct.",
            d: "Is not correct."
        }
    },
    {
        id: "DQ32", chapter: 5, lo: "FL-5.1.5", kLevel: "K3", points: 1, exam: "D", isMultiSelect: false,
        scenario: "The table shows the traceability matrix from test cases to requirements. \u201cX\u201d means that a given test case covers the corresponding requirement.",
        tableHtml: '<table class="question-table"><thead><tr><th></th><th>Req1</th><th>Req2</th><th>Req3</th><th>Req4</th><th>Req5</th><th>Req6</th><th>Req7</th></tr></thead><tbody><tr><td><strong>TC1</strong></td><td>X</td><td></td><td>X</td><td>X</td><td></td><td></td><td>X</td></tr><tr><td><strong>TC2</strong></td><td>X</td><td></td><td></td><td></td><td>X</td><td></td><td>X</td></tr><tr><td><strong>TC3</strong></td><td></td><td></td><td></td><td></td><td>X</td><td>X</td><td></td></tr><tr><td><strong>TC4</strong></td><td></td><td>X</td><td></td><td></td><td></td><td></td><td></td></tr></tbody></table>',
        stemAfterTable: "You want to prioritize the test cases following the additional coverage prioritization technique. You execute all four test cases.\n\nWhich test case should be executed as the LAST one?",
        options: [
            { key: "a", text: "TC1" },
            { key: "b", text: "TC2" },
            { key: "c", text: "TC3" },
            { key: "d", text: "TC4" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is correct. TC1 achieves the highest coverage (4/7 \u2013 Req1, Req3, Req4 and Req7), so should be executed first. Req2, Req5 and Req6 are still not covered. The next test case that achieves the highest additional coverage of the remaining requirements is TC3, covering 2 out of these 3 requirements (Req5 and Req6). So, TC3 should be executed as the second one. Now the only requirement still not covered is Req2, which is covered by TC4. Therefore, TC4 should be executed as the third test case. So, the last test case executed will be TC2.",
            c: "Is not correct.",
            d: "Is not correct."
        }
    },
    {
        id: "DQ33", chapter: 5, lo: "FL-5.1.7", kLevel: "K2", points: 1, exam: "D", isMultiSelect: false,
        stem: "How can the testing quadrants be beneficial for testing?",
        options: [
            { key: "a", text: "They help in test planning by dividing the test process into four phases, corresponding to the four basic test levels: component, integration, system, and acceptance testing" },
            { key: "b", text: "They help in assessing the high-level coverage (e.g., requirements coverage) based on low-level coverage (e.g., code coverage)" },
            { key: "c", text: "They help non-technical stakeholders to understand the different test types and that some test types are more relevant to certain test levels than others" },
            { key: "d", text: "They help agile teams to develop a communication strategy based on classifying people according to four basic psychological types, and on modelling the relations between them" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Testing quadrants have nothing to do with describing the relationships between test levels.",
            b: "Is not correct. Testing quadrants cannot help in assessing any type of coverage.",
            c: "Is correct. Testing quadrants allow managers and other stakeholders to understand the relationships between test types, the activities they support (team support or product critique), and the viewpoint they are focused on (business- or technology-facing).",
            d: "Is not correct. Testing quadrants is not a psychological model."
        }
    },
    {
        id: "DQ34", chapter: 5, lo: "FL-5.2.1", kLevel: "K1", points: 1, exam: "D", isMultiSelect: false,
        stem: "For a given risk, its risk level is $1,000 and its risk likelihood is estimated as 50%.\n\nWhat is the risk impact?",
        options: [
            { key: "a", text: "$500" },
            { key: "b", text: "$2,000" },
            { key: "c", text: "$50,000" },
            { key: "d", text: "$200" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct.",
            b: "Is correct. Risk level = Risk likelihood \u00d7 Risk impact. Therefore, Risk impact = Risk level / Risk likelihood = $1,000 / 0.5 = $2,000.",
            c: "Is not correct.",
            d: "Is not correct."
        }
    },
    {
        id: "DQ35", chapter: 5, lo: "FL-5.2.2", kLevel: "K2", points: 1, exam: "D", isMultiSelect: true,
        stem: "Which of the following are product risks?",
        options: [
            { key: "a", text: "Scope creep" },
            { key: "b", text: "Poor architecture" },
            { key: "c", text: "Cost-cutting" },
            { key: "d", text: "Poor tool support" },
            { key: "e", text: "Too long response time" }
        ],
        correctAnswer: "K38x",
        instruction: "Select TWO options.",
        explanation: {
            a: "Is not correct. Scope creep is an example of a project risk related to technical issues.",
            b: "Is correct. Poor architecture is an example of a product risk since it refers to a product characteristic.",
            c: "Is not correct. Cost-cutting is an example of a project risk, related to organizational issues.",
            d: "Is not correct. Poor tool support is an example of a project risk related to technical issues.",
            e: "Is correct. Response time that is too long is an example of a product risk since it refers to a product characteristic."
        }
    },
    {
        id: "DQ36", chapter: 5, lo: "FL-5.3.2", kLevel: "K2", points: 1, exam: "D", isMultiSelect: false,
        stem: "Which of the following is NOT a valid purpose for a test report?",
        options: [
            { key: "a", text: "Tracking test progress and identifying areas that require further attention" },
            { key: "b", text: "Providing information on the tests executed, their results, and defects found" },
            { key: "c", text: "Providing information about each defect, such as the steps to reproduce it" },
            { key: "d", text: "Providing information on testing planned for the next period" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Tracking test progress and identifying areas that require further attention is an example of supporting the ongoing control of testing. This is one of the purposes of test reports.",
            b: "Is not correct. Providing information on the tests executed, their test results, and any defects found is an example of summarizing the test activities performed at a given test level. This is one of the purposes of test reports.",
            c: "Is correct. Providing information about defects is the purpose of a defect report, not a test report.",
            d: "Is not correct. Providing information on testing planned for the next period is one of the purposes of test reports."
        }
    },
    {
        id: "DQ37", chapter: 5, lo: "FL-5.4.1", kLevel: "K2", points: 1, exam: "D", isMultiSelect: false,
        scenario: "The user reported a software failure. An engineer from the support team asked the user for the software version number where the failure was observed. Based on the version number, the team reassembled all the files that made up the release. This later allowed a developer to perform analysis, find the defect, and fix it.",
        stem: "Which of the following enabled the above activity to be performed by the team?",
        options: [
            { key: "a", text: "Risk management" },
            { key: "b", text: "Test monitoring and control" },
            { key: "c", text: "Whole team approach" },
            { key: "d", text: "Configuration management" }
        ],
        correctAnswer: "LQ==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Risk management consists of risk analysis and risk control. Neither of these activities supports the reassembly of the files that made up the release, because these activities deal with risks, not with configuration items.",
            b: "Is not correct. Test monitoring is concerned with gathering information about testing. Test control uses the information from test monitoring to provide guidance and corrective actions. None of these activities deal with the management of configuration items.",
            c: "Is not correct. The whole team approach builds on the tester\u2019s skill to work effectively in a team context and to contribute positively to the team goals. So, it focuses on team-related issues, not on configuration items.",
            d: "Is correct. Configuration management provides a discipline for identifying, controlling, and tracking work products. Using configuration management, it is possible to revert to a previous baseline in order to reproduce previous test results."
        }
    },
    {
        id: "DQ38", chapter: 5, lo: "FL-5.5.1", kLevel: "K3", points: 1, exam: "D", isMultiSelect: false,
        scenario: "Consider the following defect report for a Book Lending System.\n\nDefect ID: 001 | Title: Unable to Return a Book | Severity: High | Priority: [empty]\nEnvironment: Windows 10, Google Chrome\n\nDescription: When attempting to return a book using the Book Return feature, the system does not register the return and the book remains checked out to the user.\n\nSteps to Reproduce:\n1. Login to the Book Lending System as a user who has checked out a book.\n2. Click on the \u201cBook Return\u201d button for the book that has been checked out.\n3. System does not register the return and the book remains checked out.\n\nExpected Result: The book should be returned and no longer appear as checked out to the user.\nActual Result: The book remains checked out to the user and is not registered as returned in the system.\nAttachments: [empty list]",
        stem: "Which of the following is MOST likely to help the developer reproduce the failure quickly?",
        options: [
            { key: "a", text: "Adding information about which users and which books the failure affects to the \u201cDescription\u201d section" },
            { key: "b", text: "Filling in the missing value for the \u201cPriority\u201d field" },
            { key: "c", text: "Adding memory dumps and database snapshots taken after each step described in the \u201cSteps to Reproduce\u201d section to the \u201cAttachments\u201d section" },
            { key: "d", text: "Repeating the same test case for different environments and writing defect reports for each of them separately" }
        ],
        correctAnswer: "KA==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is correct. Adding this information allows the developer to use the same input data, so it is more likely they will be able to reproduce the failure quickly and so identify the defect faster.",
            b: "Is not correct. Adding the value of Priority will not help in reproducing the defect itself.",
            c: "Is not correct. Although some of this information may be of value, adding the memory dumps and database snapshots after each step will be too much, because most of these artefacts will contain useless information for the developer, and make the defect report less readable.",
            d: "Is not correct. The question was about helping the developer to reproduce the failure for a specific environment configuration."
        }
    },

    // ==========================================
    // CHAPTER 6: Test Tools (DQ39-DQ40)
    // ==========================================
    {
        id: "DQ39", chapter: 6, lo: "FL-6.1.1", kLevel: "K2", points: 1, exam: "D", isMultiSelect: false,
        stem: "Given the following test tool categories:",
        stemList: [
            "i. Collaboration tools",
            "ii. DevOps tools",
            "iii. Management tools",
            "iv. Non-functional testing tools",
            "v. Test design and implementation tools"
        ],
        stemAfterList: "Tools from which of the categories are MOST likely to facilitate test execution?",
        options: [
            { key: "a", text: "i, v" },
            { key: "b", text: "ii, iv" },
            { key: "c", text: "i, iii, v" },
            { key: "d", text: "ii, iii, iv" }
        ],
        correctAnswer: "Kw==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. Collaboration tools facilitate communication, not test execution. Test design and implementation tools facilitate generation of test cases, test data and test procedures, not test execution.",
            b: "Is correct. Both DevOps tools (which support the delivery pipeline and CI/CD, including test execution) and Non-functional testing tools (which allow testers to perform non-functional testing including test execution) facilitate test execution.",
            c: "Is not correct. Collaboration tools, management tools, and test design tools do not directly facilitate test execution.",
            d: "Is not correct. Management tools increase the test process efficiency by facilitating management of the SDLC, requirements, tests, defects and configuration, but do not directly facilitate test execution."
        }
    },
    {
        id: "DQ40", chapter: 6, lo: "FL-6.2.1", kLevel: "K1", points: 1, exam: "D", isMultiSelect: false,
        stem: "Which of the following is MOST likely to be a risk of test automation?",
        options: [
            { key: "a", text: "The detection of additional high-severity defects" },
            { key: "b", text: "Providing measures that are too complicated for humans to derive" },
            { key: "c", text: "Incompatibility with the development platform" },
            { key: "d", text: "Substantially reduced test execution times" }
        ],
        correctAnswer: "Kg==",
        instruction: "Select ONE option.",
        explanation: {
            a: "Is not correct. The detection of additional high-severity defects would be a benefit of test automation, rather than a risk.",
            b: "Is not correct. The provision of measures that are too complicated for humans to derive themselves is normally considered to be a benefit of test automation.",
            c: "Is correct. If the test automation is incompatible with the development platform, then it will not be able to integrate them, and, for instance, pass test inputs to the test object and receive test results from the test object.",
            d: "Is not correct. Substantially reduced test execution times would normally be considered a benefit that is provided by test automation."
        }
    }
);
