const QUESTIONS = [
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A test lead lists the goals for the next test cycle. Which goal is a typical test objective rather than a debugging activity?",
    "options": {
      "A": "Altering the code so the defect disappears from later builds",
      "B": "Triggering failures and finding defects in the test object",
      "C": "Tracing the call stack to the line that raised the exception",
      "D": "Locating the faulty statement in the source code and correcting it"
    },
    "answer": "B",
    "explanation": "Triggering failures and finding defects is a core test objective. Locating and correcting the faulty code, and tracing the cause, are debugging tasks done by developers.",
    "id": 1
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A tester runs a test and the invoice total is wrong. A developer then finds the faulty formula and corrects it. How are the two activities classified?",
    "options": {
      "A": "Debugging exposed the failure and testing then fixed the formula",
      "B": "Testing located and corrected the defect, so both steps count as testing",
      "C": "Both steps are quality control, so they are one activity under two names",
      "D": "Testing exposed the failure, and fixing its cause is debugging"
    },
    "answer": "D",
    "explanation": "Testing shows failures caused by defects. Debugging is the separate development activity of reproducing, diagnosing and fixing the cause. Mixing them up is a classic terminology trap.",
    "id": 2
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A developer misreads a requirement, writes a wrong comparison in the code, and later a user sees a wrong result. Which sequence names the chain correctly?",
    "options": {
      "A": "Error by the developer, defect in the code, failure when the code runs",
      "B": "Error in the output, failure in the code, defect made by the developer",
      "C": "Defect in the requirement, error in the output, failure of the developer",
      "D": "Failure in the code, defect when it runs, error seen by the user"
    },
    "answer": "A",
    "explanation": "A human error (mistake) can introduce a defect into a work product, and executing the defect under the right conditions can produce a failure.",
    "id": 3
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A faulty branch exists in delivered code, but no user has ever reached it. What is true about this situation?",
    "options": {
      "A": "The defect exists, but no failure occurred as the faulty code never ran",
      "B": "A failure has already occurred, since a defect in delivered code causes one",
      "C": "The defect and the failure are the same thing until a tester logs it",
      "D": "No defect exists yet, because a defect needs a user report to be called one"
    },
    "answer": "A",
    "explanation": "A defect leads to a failure only when the faulty code runs under conditions that trigger it. Defects and failures are different concepts.",
    "id": 4
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "Which statement best describes a root cause in the ISTQB sense?",
    "options": {
      "A": "The earliest action or condition that led to the defect being created",
      "B": "The statement in the code where the failure became visible at run time",
      "C": "The tester who first noticed the wrong behavior during a test run",
      "D": "The first failure that a user reported after the release went live"
    },
    "answer": "A",
    "explanation": "A root cause is the fundamental reason for a problem, such as a missing review or an unclear requirement. Removing it prevents similar defects.",
    "id": 5
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A team studies why several defects came from ambiguous user stories. What is the main purpose of such a root cause analysis?",
    "options": {
      "A": "To rank the open defect reports by business priority for the release board",
      "B": "To estimate how many test cases the next regression cycle will need",
      "C": "To decide which defect reports can be closed as duplicates of older ones",
      "D": "To reduce similar defects in the future by improving the process"
    },
    "answer": "D",
    "explanation": "Root cause analysis looks for the earliest cause so that process improvements prevent similar defects. It is not an estimation or triage tool.",
    "id": 6
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "Which of the following is a typical reason why people introduce defects into software?",
    "options": {
      "A": "Review meetings held before the code is written by the team",
      "B": "Time pressure that leads to shortcuts in design and coding",
      "C": "Traceability kept between the requirements and the test cases",
      "D": "Use of equivalence partitioning when the tests are designed"
    },
    "answer": "B",
    "explanation": "Time pressure, human fallibility, miscommunication and complex code are classic causes of defects. The other items are good practices, not causes.",
    "id": 7
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "Which statement about testing and quality assurance (QA) is correct?",
    "options": {
      "A": "QA means dynamic test execution on the product, while testing means auditing the process followed",
      "B": "Both are preventive and process-oriented activities and differ mainly in the people who perform them",
      "C": "QA prevents defects through proper processes, while testing is product-oriented and corrective",
      "D": "Testing is preventive and process-oriented, while QA is product-oriented, corrective quality control"
    },
    "answer": "C",
    "explanation": "QA is process-oriented and preventive. Testing is a form of quality control: product-oriented and corrective. Together they form part of quality management.",
    "id": 8
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A tester joins the refinement meeting and asks what should happen when a coupon has expired. How does this contribute to success?",
    "options": {
      "A": "It replaces the need for later dynamic testing of the story",
      "B": "It transfers responsibility for the story's quality to the tester",
      "C": "It reduces the risk of building incorrect or untestable functionality",
      "D": "It measures the code coverage achieved for the story so far"
    },
    "answer": "C",
    "explanation": "Testers who take part in requirements work help find ambiguities early, which reduces the risk of incorrect or untestable functionality being built.",
    "id": 9
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "The goal of a user acceptance test run is to confirm that the system works as the business expects. Which general test objective does this match best?",
    "options": {
      "A": "Building confidence that the system works as expected for the business",
      "B": "Checking that the interfaces between components exchange data correctly",
      "C": "Finding as many failures as possible in the smallest testable units",
      "D": "Measuring the statement coverage of each component's source code"
    },
    "answer": "A",
    "explanation": "Typical acceptance testing objectives are building confidence, validating that the system works as stakeholders expect, and informing them about release risk.",
    "id": 10
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "Which objective is typical for component testing?",
    "options": {
      "A": "Checking that the delivered system complies with its contractual obligations",
      "B": "Finding failures to identify defects early, and increasing code coverage",
      "C": "Confirming that the system meets the business needs of its end users",
      "D": "Verifying that the production environment is configured for operations"
    },
    "answer": "B",
    "explanation": "Component testing typically aims to find failures and defects early, reduce risk, and achieve code coverage. Business confidence belongs to acceptance testing.",
    "id": 11
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A tester compares a delivered feature line by line with the written specification. Which term describes this check?",
    "options": {
      "A": "Validation, checking that the test object meets the users' real needs",
      "B": "Verification, checking that the test object meets its specified requirements",
      "C": "Debugging, checking the code for the cause of a known failure",
      "D": "Quality assurance, checking that the process was documented properly"
    },
    "answer": "B",
    "explanation": "Verification confirms conformance to specified requirements. Validation confirms the product is fit for its intended use and meets stakeholder needs.",
    "id": 12
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "Users report that a delivered system follows its specification exactly, yet it does not support their daily workflow. Which activity would have exposed this gap?",
    "options": {
      "A": "Static analysis, checking whether the code follows the coding standard",
      "B": "Verification, checking whether the system follows the written specification",
      "C": "Debugging, checking whether the code contains a faulty statement",
      "D": "Validation, checking whether the system meets the stakeholders' real needs"
    },
    "answer": "D",
    "explanation": "Conformance to the specification is verification and was fine. Fitness for the users' needs is validation, which would have shown the workflow gap.",
    "id": 13
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "Which list shows the debugging steps in the correct order?",
    "options": {
      "A": "Diagnose the cause, fix the code, then log the failure for the first time",
      "B": "Report the failure, close the report, then search for the faulty code",
      "C": "Reproduce the failure, diagnose to find the root cause, fix the cause",
      "D": "Fix the cause, reproduce the failure, then diagnose why it happened"
    },
    "answer": "C",
    "explanation": "Debugging reproduces the failure, diagnoses the cause, and fixes it. A tester then performs confirmation testing.",
    "id": 14
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "After a developer fixes a defect, a tester runs the failed test again to see whether the failure is gone. What is this activity called?",
    "options": {
      "A": "Confirmation testing",
      "B": "Root cause analysis",
      "C": "Static analysis of the fix",
      "D": "Regression testing of the module"
    },
    "answer": "A",
    "explanation": "Re-running the test that exposed the failure to check the fix is confirmation testing. Regression testing looks for unintended side effects elsewhere.",
    "id": 15
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "Who typically performs debugging?",
    "options": {
      "A": "Test managers, because they assign the defect and approve the code change",
      "B": "Business analysts, because they confirm that the requirement was met",
      "C": "Testers, because they found the failure and know the steps to reproduce it",
      "D": "Developers, because debugging is a development activity"
    },
    "answer": "D",
    "explanation": "Testing and debugging are separate. Testers find failures, developers diagnose and remove the defects.",
    "id": 16
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "Which test objective can NOT be realistically achieved by testing alone?",
    "options": {
      "A": "Reducing the level of risk of inadequate software quality",
      "B": "Evaluating work products such as requirements and user stories",
      "C": "Demonstrating that no defects remain in the test object",
      "D": "Providing information to stakeholders so they can make decisions"
    },
    "answer": "C",
    "explanation": "Testing can show the presence of defects but cannot prove their absence. The other three are standard test objectives.",
    "id": 17
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A colleague says that reviewing requirements is not testing because no code is executed. What is the best response?",
    "options": {
      "A": "Correct, since reviews belong to project management and fall outside testing",
      "B": "Testing includes reviews when an external auditor leads and records the review meeting",
      "C": "Correct, since testing in the syllabus means execution of code in a test environment",
      "D": "Testing includes static work such as reviewing work products, not only running code"
    },
    "answer": "D",
    "explanation": "Testing covers both dynamic testing and static testing. Evaluating work products is one of the typical test objectives.",
    "id": 18
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A test reports a failure, but the investigation shows the code is correct and the test data was outdated. How is this result named?",
    "options": {
      "A": "False positive",
      "B": "False negative",
      "C": "Blocked test result",
      "D": "True positive"
    },
    "answer": "A",
    "explanation": "A false positive is a reported failure that is not caused by a defect in the test object. A false negative is a pass despite a real defect.",
    "id": 19
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A test passes, yet the delivered feature contains a defect that the test should have exposed. What is this result called?",
    "options": {
      "A": "False negative",
      "B": "True positive",
      "C": "Confirmation result",
      "D": "False positive"
    },
    "answer": "A",
    "explanation": "A false negative means the test did not report a failure although a defect exists. It hides a real problem.",
    "id": 20
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A system fails after a strong electromagnetic pulse, although its code is correct. What does this show about failures?",
    "options": {
      "A": "The failure was a false positive created by faulty test data",
      "B": "Each failure points back to a defect in the code that triggered it at run time",
      "C": "Failures can be caused by environmental conditions, not only by code defects",
      "D": "The failure shows that the requirements document contained a defect from the start"
    },
    "answer": "C",
    "explanation": "Environmental conditions such as radiation, magnetism, electronic fields or pollution can cause failures even when the software is correct.",
    "id": 21
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A requirements specification contains two statements that contradict each other. How should this be described?",
    "options": {
      "A": "Not a defect, because defects are possible in executable code alone",
      "B": "A failure of the requirements, which appears when the contradiction is read",
      "C": "A false positive, because the specification itself has not been tested",
      "D": "A defect in a work product, which was introduced by an error of its author"
    },
    "answer": "D",
    "explanation": "Defects can exist in any work product, including requirements, designs and tests. They arise from human errors.",
    "id": 22
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "Which activity belongs to quality control rather than to quality assurance?",
    "options": {
      "A": "Defining the review procedure the team follows for each document",
      "B": "Training developers on the coding standard used across projects",
      "C": "Executing tests on the build to detect failures",
      "D": "Running a retrospective to improve the team's way of working"
    },
    "answer": "C",
    "explanation": "Quality control is product-oriented and includes testing. Quality assurance is process-oriented and aims at preventing defects.",
    "id": 23
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "After a retrospective, a team introduces a checklist for requirement reviews to prevent recurring defects. Which area does this belong to?",
    "options": {
      "A": "Confirmation testing, because it repeats a test after the fix",
      "B": "Debugging, because it removes the faulty statements from the code",
      "C": "Quality assurance, because it improves the process",
      "D": "Quality control, because it directly detects failures in the product"
    },
    "answer": "C",
    "explanation": "Process improvements that prevent defects are QA activities. Quality control detects problems in the product through testing.",
    "id": 24
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A contract requires that a banking app meets an accessibility regulation. Which test objective is described?",
    "options": {
      "A": "Verifying compliance with legal, regulatory or contractual requirements",
      "B": "Tracing each failure back to its root cause in the development process",
      "C": "Building confidence that the test process is documented in line with standards",
      "D": "Preventing defects by training analysts to write the regulations themselves"
    },
    "answer": "A",
    "explanation": "Verifying that a test object complies with contractual, legal and regulatory requirements is one of the typical test objectives.",
    "id": 25
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "Why does a review of a user story before coding count as a testing contribution?",
    "options": {
      "A": "It measures the statement and branch coverage that the finished story code reaches",
      "B": "It evaluates a work product and helps prevent defects from being built in",
      "C": "It executes the acceptance criteria on the finished code",
      "D": "It replaces the later dynamic tests of the finished story"
    },
    "answer": "B",
    "explanation": "Evaluating work products is a test objective, and early detection of ambiguities prevents defects. It does not replace dynamic testing.",
    "id": 26
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "Which statement about the scope of testing is correct?",
    "options": {
      "A": "Testing consists of running test cases and comparing the actual results with the expected ones",
      "B": "Testing includes planning, analysis, design and implementation, not only execution",
      "C": "Testing starts when code is delivered and ends when the last test has run",
      "D": "Testing is limited to defects in code and excludes documentation"
    },
    "answer": "B",
    "explanation": "Testing is a process with several activities. Execution is only one of them, and work products other than code can be tested too.",
    "id": 27
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A test run has 25 failed tests. Five are false positives, and four of the remaining failures were caused by the same defect. At most, how many different defects did the run expose?",
    "options": {
      "A": "20",
      "B": "21",
      "C": "16",
      "D": "17"
    },
    "answer": "D",
    "explanation": "25 minus 5 false positives leaves 20 real failures. Four of them share one defect, so 20 - 4 + 1 = 17 distinct defects at most.",
    "id": 28
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A bank app shows a wrong balance after a transfer. Which term describes this wrong balance on the screen?",
    "options": {
      "A": "A root cause",
      "B": "A failure",
      "C": "An error",
      "D": "A defect"
    },
    "answer": "B",
    "explanation": "The wrong behavior seen by the user while the system runs is a failure. The defect is the fault in the code that caused it.",
    "id": 29
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A source file contains if (age > 18) where the specification demands age >= 18. Which term describes this wrong comparison in the code?",
    "options": {
      "A": "An error",
      "B": "A failure",
      "C": "A false negative",
      "D": "A defect"
    },
    "answer": "D",
    "explanation": "A flaw in a work product such as code is a defect. The developer's mistake that created it is the error, and the failure appears on execution.",
    "id": 30
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A tired developer misunderstands the discount rule and writes the wrong formula. Which term describes the developer's misunderstanding?",
    "options": {
      "A": "A failure seen when the program runs",
      "B": "An error, also called a mistake",
      "C": "A test objective set by the team",
      "D": "A defect in the code of the module"
    },
    "answer": "B",
    "explanation": "A human action that produces an incorrect result is an error or mistake. It can introduce a defect, which can later cause a failure.",
    "id": 31
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "Which of the following is a test objective of component testing in many projects?",
    "options": {
      "A": "Checking that users accept the system for productive use",
      "B": "Evaluating the operational readiness of the production site",
      "C": "Confirming that the business process matches the contract wording",
      "D": "Preventing defects from propagating to higher test levels"
    },
    "answer": "D",
    "explanation": "Component testing typically reduces risk and finds defects early so they do not spread to later levels. The other items belong to acceptance testing.",
    "id": 32
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "Management asks the test team for information that supports a go-live decision. Which test objective is addressed?",
    "options": {
      "A": "Providing information so stakeholders can make informed decisions",
      "B": "Evaluating the work products produced during requirements analysis",
      "C": "Triggering as many failures as possible in the delivered software",
      "D": "Ensuring the required coverage of the test object is reached"
    },
    "answer": "A",
    "explanation": "Test results and the assessed risk give stakeholders the information to decide on release. This is a typical test objective.",
    "id": 33
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "The test plan demands that every branch of a component is executed at least once. Which test objective is directly addressed?",
    "options": {
      "A": "Ensuring the required coverage of a test object",
      "B": "Validating that the test object works as the stakeholders expect",
      "C": "Verifying compliance with regulatory requirements and standards",
      "D": "Providing information to stakeholders about project progress"
    },
    "answer": "A",
    "explanation": "Ensuring the required coverage of a test object, such as branches or requirements, is one of the typical test objectives.",
    "id": 34
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A tester working closely with developers during coding gains a better understanding of how to test the code. How is this benefit described?",
    "options": {
      "A": "Testers who work with developers take over responsibility for fixing defects",
      "B": "Testers who work with developers can skip confirmation testing after fixes",
      "C": "Testers who work with developers understand the code and its tests better",
      "D": "Testers who work with developers need fewer test cases for later levels"
    },
    "answer": "C",
    "explanation": "Early collaboration with developers and designers improves the testers' understanding of the code and design, and thus the quality of the tests.",
    "id": 35
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "Which statement describes quality management best?",
    "options": {
      "A": "It covers the removal of defects found by the testers in the delivered code base",
      "B": "It covers the monitoring of schedules and costs in the test project plan",
      "C": "It covers the activities that direct and control an organization regarding quality",
      "D": "It covers the execution of test cases and the reporting of the test results to management"
    },
    "answer": "C",
    "explanation": "Quality management includes quality assurance and quality control, with testing as one form of quality control.",
    "id": 36
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "Why can good testing support the quality assurance work of an organization?",
    "options": {
      "A": "Test results replace the need for audits of the development process",
      "B": "Test results show where processes fail and feed process improvement work",
      "C": "Test results decide which developers should receive further training",
      "D": "Test results show that the development process has no weaknesses"
    },
    "answer": "B",
    "explanation": "Testing is quality control, and its findings can show which process steps let defects through. QA uses this for improvement.",
    "id": 37
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A defect report is written for a failure found during testing. What is its main benefit for the team?",
    "options": {
      "A": "It replaces the confirmation test that follows the defect fix by the team",
      "B": "It shows that the tester has executed the planned test cases in the cycle",
      "C": "It informs developers so they can analyze and fix the problem",
      "D": "It lowers the severity of the defect that was observed by the tester"
    },
    "answer": "C",
    "explanation": "Defect reports communicate the failure so it can be reproduced, analyzed and fixed. They also help track quality and improve the process.",
    "id": 38
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A tester reproduces a failure, narrows it to one module, and reads the code to find the faulty line. Which activity is the tester performing?",
    "options": {
      "A": "Static testing, which reviews work products without code execution",
      "B": "Quality assurance, which prevents defects by improving the process",
      "C": "Debugging support, which is normally the developers' task",
      "D": "Confirmation testing, which checks that a defect has been fixed"
    },
    "answer": "C",
    "explanation": "Diagnosing the cause in the code is debugging. Testers may help by supplying precise reproduction steps, but the fix is a development task.",
    "id": 39
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "Which of the following describes validation?",
    "options": {
      "A": "Checking whether the code follows the coding standard of the company and the team",
      "B": "Checking whether the test object is complete and works as the stakeholders expect it to",
      "C": "Checking whether the defect reports contain the required fields",
      "D": "Checking whether the test cases are traceable to the requirements"
    },
    "answer": "B",
    "explanation": "Validation asks whether the right product was built, meaning it meets stakeholder needs in its intended use.",
    "id": 40
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A system test passes all 120 test cases, and the team reports that the software is defect free. Why is this conclusion not justified?",
    "options": {
      "A": "A defect-free statement needs the approval of the quality manager",
      "B": "Testing can show defects but cannot prove that none remain",
      "C": "The number of test cases was too low to count as a system test",
      "D": "Passing tests show a defect in the tests, not in the software"
    },
    "answer": "B",
    "explanation": "Even many passed tests do not prove the absence of defects. Testing reduces the risk but cannot reach certainty.",
    "id": 41
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "Which statement about the relationship between defects and failures is true?",
    "options": {
      "A": "A failure occurs when a developer made an error in the code",
      "B": "A defect shows up as a failure on the first run of the program in the test environment",
      "C": "A defect is a symptom seen by the user, and a failure is its cause",
      "D": "A defect may stay unnoticed until specific inputs execute the faulty code"
    },
    "answer": "D",
    "explanation": "Failures depend on the executed paths, data and conditions. Some defects stay hidden for a long time.",
    "id": 42
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "In which situation is a failure NOT caused by a defect in the software under test?",
    "options": {
      "A": "A loop counter is initialized with the wrong value in the interest routine",
      "B": "A test environment with an outdated database driver makes the test fail",
      "C": "A calculation in the shipped release uses the wrong operator for the discount",
      "D": "A required validation check is missing from the input screen of the form"
    },
    "answer": "B",
    "explanation": "Environmental problems can cause failed tests without any defect in the test object. This also produces false positive test results.",
    "id": 43
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "Test analysis is part of the test process. Which statement shows that testing is more than test execution?",
    "options": {
      "A": "Test execution takes place before the test basis is available",
      "B": "Test execution decides which requirements will be implemented in the next release",
      "C": "Analysis and design activities happen before any test case is executed",
      "D": "Test design begins after the final release has been delivered"
    },
    "answer": "C",
    "explanation": "Testing includes planning, analysis, design and implementation before execution, and completion afterwards.",
    "id": 44
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "Which of the following is a typical objective of evaluating work products by testing?",
    "options": {
      "A": "Counting the number of executed statements in the code",
      "B": "Measuring the response time of the production system under peak load",
      "C": "Finding ambiguities and defects in requirements, designs or stories",
      "D": "Checking that the installed software can be removed correctly by the user"
    },
    "answer": "C",
    "explanation": "Evaluating work products through reviews and static analysis helps find defects early, before code exists.",
    "id": 45
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A tester says: 'My job ends when I log the failure; the root cause is none of my business.' Which view does the syllabus support?",
    "options": {
      "A": "Root cause analysis starts after the product is withdrawn from the market",
      "B": "Root cause work is the task of the test manager and not of the team",
      "C": "Root cause analysis replaces confirmation testing after the fix",
      "D": "Root cause information from testing helps prevent similar defects"
    },
    "answer": "D",
    "explanation": "Learning from root causes lets teams improve processes and reduce later defects. Testers contribute information to this.",
    "id": 46
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "An agile team asks why the tester should join the planning of a sprint. Which answer fits the contribution of testing to success?",
    "options": {
      "A": "Testers bring a view of quality risks and testability to the planning work",
      "B": "Testers can fix defects directly in the code, so planning is faster",
      "C": "Testers have the authority to approve or reject the sprint backlog",
      "D": "Testers decide the priority of each story on behalf of the owner"
    },
    "answer": "A",
    "explanation": "Early tester involvement reduces the risk of unclear or untestable items and supports planning with testing in view.",
    "id": 47
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "Which statement about test objectives is correct?",
    "options": {
      "A": "Test objectives are fixed by the tool that is used for test execution",
      "B": "Test objectives change when the number of testers changes",
      "C": "Test objectives differ with the context, such as test level, project and product type",
      "D": "Test objectives are the same for each project, product and test level in the company"
    },
    "answer": "C",
    "explanation": "The syllabus stresses that objectives depend on the test level, the life cycle, the product and the organization.",
    "id": 48
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A software failure causes a hospital's scheduling system to double-book a surgeon. Which statement fits the idea of quality assurance and testing here?",
    "options": {
      "A": "Testing could have exposed the failure, and process quality could have prevented the defect",
      "B": "A better process alone could have changed the outcome, and testing was irrelevant to it",
      "C": "Testing would have prevented the defect, and a process change was irrelevant here",
      "D": "Debugging before release would have replaced both testing and process work"
    },
    "answer": "A",
    "explanation": "Testing detects failures, while QA improves the process to prevent defects. They complement each other.",
    "id": 49
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "Which of these is the best example of a defect found in a test work product?",
    "options": {
      "A": "A test case that was skipped due to missing time in the cycle",
      "B": "A test case that failed because the test environment was unavailable that day",
      "C": "A test case that passed although the feature contained a real defect",
      "D": "A test case whose expected result contradicts the requirement it covers"
    },
    "answer": "D",
    "explanation": "A wrong expected result is a defect in the test case, a work product. The other items describe environment problems, false negatives and scheduling.",
    "id": 50
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A manager asks whether more testing will always make the software perfect. Which reply is correct?",
    "options": {
      "A": "More testing lowers the risk of remaining defects but cannot prove them gone",
      "B": "More testing leads to defect free software if the tests are automated",
      "C": "More testing raises the risk of remaining defects in the later releases of the product",
      "D": "More testing removes the need for reviews and for quality assurance"
    },
    "answer": "A",
    "explanation": "Testing reduces risk and builds confidence, but it cannot demonstrate the absence of defects.",
    "id": 51
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "Which description best fits the term 'test object'?",
    "options": {
      "A": "The condition or aspect that a test case covers",
      "B": "The component or system to be tested",
      "C": "The document that defines the passing criteria",
      "D": "The set of tests executed in one test cycle"
    },
    "answer": "B",
    "explanation": "The test object is what is being tested, such as a component, a system or a work product.",
    "id": 52
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "Which of the following is NOT a typical way in which testing contributes to the success of a project?",
    "options": {
      "A": "Replacing the need for developers to follow coding standards",
      "B": "Reducing the risk of incorrect functionality through early involvement",
      "C": "Helping testers understand the design when they work with designers",
      "D": "Detecting failures that would otherwise reach the users"
    },
    "answer": "A",
    "explanation": "Testing supports quality in several ways, but it does not replace good development practices.",
    "id": 53
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A developer fixes a defect and runs the unit test again, which now passes. A tester then repeats the original failed scenario in the system test and it also passes. Which statement is correct?",
    "options": {
      "A": "The tester performed validation, and the developer's unit test was root cause analysis",
      "B": "The tester performed quality assurance, and the unit test was a false positive",
      "C": "The tester performed debugging, and the developer's unit test was a regression test",
      "D": "The tester did confirmation testing, and the developer's own check belonged to debugging"
    },
    "answer": "D",
    "explanation": "Repeating the failed scenario after the fix is confirmation testing. The developer's own check belongs to debugging work.",
    "id": 54
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A test manager says that 'quality control activities detect, quality assurance activities prevent'. How accurate is this statement?",
    "options": {
      "A": "Not accurate, since both detect defects and differ mainly in tooling",
      "B": "Fairly accurate, since quality control is corrective and QA is preventive",
      "C": "Not accurate, since both are unrelated to testing in the syllabus",
      "D": "Not accurate, since quality control is preventive and QA is corrective in nature"
    },
    "answer": "B",
    "explanation": "Quality control, which includes testing, finds problems in products. Quality assurance works on processes so that fewer problems are created.",
    "id": 55
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "Which statement describes why defects found early are cheaper to fix than defects found late?",
    "options": {
      "A": "Early defects are smaller in size than late defects",
      "B": "Less work is built on top of the defect, so less rework is needed",
      "C": "Late defects are not fixable by developers after delivery",
      "D": "Early defects are reported by users who know the system better"
    },
    "answer": "B",
    "explanation": "Defects in early work products cause more rework when found late because later work products depend on them.",
    "id": 56
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A tester notes that a login test failed twice with the same error message after a database restart. Which first step is appropriate before logging a defect?",
    "options": {
      "A": "Close the test cycle until the database vendor has confirmed the issue",
      "B": "Change the source code to hide the error message from the end users",
      "C": "Check that the failure is reproducible and not caused by the test environment",
      "D": "Mark the test case as passed since the restart was not planned by the team"
    },
    "answer": "C",
    "explanation": "A reliable defect report starts with a reproducible failure and a check that the environment is not the cause.",
    "id": 57
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "Which statement about the typical objectives of testing and the project phase is correct?",
    "options": {
      "A": "Early in the life cycle, testing focuses on confirming regulatory compliance",
      "B": "Early in the life cycle, testing concentrates on providing release information to management",
      "C": "Early in the life cycle, testing is not allowed to evaluate work products",
      "D": "Early on, objectives such as evaluating work products and finding defects are emphasized most"
    },
    "answer": "D",
    "explanation": "Objectives shift with the context. Early on, evaluation of requirements and design and early defect finding dominate.",
    "id": 58
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "What is the difference between a test case that fails and a defect?",
    "options": {
      "A": "A failed test case and a defect are the same thing under two names",
      "B": "A failed test case is an error by the tester, and a defect is a late failure",
      "C": "A failed test case is the fault in the code, and a defect is its visible effect on screen",
      "D": "A failed test case shows a failure, and a defect is the fault that may have caused that failure"
    },
    "answer": "D",
    "explanation": "A failed test indicates a failure, which may point to a defect, an environment problem or a test defect. Investigation is needed.",
    "id": 59
  },
  {
    "domain": "ch1_testbegriffe_ziele",
    "question": "A project owner worries that the payment module could fail badly in production. Which test objective answers this concern most directly?",
    "options": {
      "A": "Reducing the level of risk of inadequate software quality",
      "B": "Providing documentation for the next process audit",
      "C": "Evaluating work products such as requirements and user stories",
      "D": "Verifying that the test object meets the contract terms"
    },
    "answer": "A",
    "explanation": "Testing lowers the risk of inadequate quality by finding failures before release so they can be fixed. The other items are different objectives.",
    "id": 60
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A team executed 500 test cases against a release candidate and found no failures. The project sponsor concludes that the software is free of defects. Which testing principle does this conclusion ignore?",
    "options": {
      "A": "Exhaustive testing of all input combinations is not possible",
      "B": "Defects tend to cluster together in a few components",
      "C": "Testing shows the presence of defects, not their absence",
      "D": "Repeated tests become less effective at finding new defects"
    },
    "answer": "C",
    "explanation": "Testing can show that defects are present but cannot prove that none remain. Passing tests reduce the probability of undiscovered defects but are not a proof of correctness.",
    "id": 61
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "Which statement best expresses the principle that testing shows the presence of defects?",
    "options": {
      "A": "Testing finds every defect once enough test cases have been executed",
      "B": "Testing proves the software correct when the planned tests have passed",
      "C": "Testing finds defects mainly in the components written by new staff",
      "D": "Testing lowers the chance of hidden defects but cannot prove correctness at all"
    },
    "answer": "D",
    "explanation": "Testing lowers the chance that defects remain hidden, yet even when none are found it is not proof that the software is correct. The other statements overstate what testing can achieve.",
    "id": 62
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A release manager asks the test lead, \"Can you guarantee there are no bugs left?\" Which answer is consistent with the testing principles?",
    "options": {
      "A": "Yes, because the test cases passed and the agreed coverage target was reached",
      "B": "Yes, as long as the test cases were written by independent testers",
      "C": "No, because the developers have not yet reviewed the code changes",
      "D": "No, testing lowers the risk of remaining defects but cannot prove none exist"
    },
    "answer": "D",
    "explanation": "Even full coverage targets and independent testers do not show that defects are absent. The first principle states that testing shows presence, not absence, of defects.",
    "id": 63
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "After a test cycle with zero failures, a tester writes in the report: \"No defects were found, therefore the product is correct.\" What is wrong with this statement?",
    "options": {
      "A": "Reports should list just the defects that were fixed in the cycle",
      "B": "Finding no defects does not prove that none exist",
      "C": "Test reports should leave out conclusions about product quality",
      "D": "A test cycle with zero failures indicates the tests were too easy"
    },
    "answer": "B",
    "explanation": "Testing cannot demonstrate the absence of defects, so the conclusion is unjustified. A report can state the evidence and the remaining risk, but not correctness.",
    "id": 64
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A function takes three integer inputs, each ranging from 0 to 99. A manager asks to test every combination to be sure. How many combinations would that require, and which principle applies?",
    "options": {
      "A": "300 combinations; early testing saves time and money",
      "B": "1,000,000 combinations; exhaustive testing is impossible in practice",
      "C": "10,000 combinations; defects cluster together in few components",
      "D": "1,000,000 combinations; testing is context dependent in cases of software testing"
    },
    "answer": "B",
    "explanation": "Each input has 100 values, so 100 x 100 x 100 = 1,000,000 combinations, and real systems have far more. Because exhaustive testing is impossible, test techniques, prioritization and risk-based testing are used to choose tests.",
    "id": 65
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "Because exhaustive testing is not possible, which approach does the syllabus recommend instead?",
    "options": {
      "A": "Running the tests in the order in which they were written",
      "B": "Testing just the components that have changed since the last release in the code base",
      "C": "Asking the developers to select the tests that look most important",
      "D": "Using test techniques, test case prioritization and risk-based testing"
    },
    "answer": "D",
    "explanation": "Rather than attempting to test everything, the effort is focused using test techniques, prioritization and risk-based testing. Fixed order or purely developer choice gives no reasoning about risk or coverage.",
    "id": 66
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A mobile app supports 40 device models, 6 operating system versions and 8 languages. The team cannot test all combinations. Which principle explains why, and what follows from it?",
    "options": {
      "A": "Tests wear out, so the team retires the existing combinations",
      "B": "Exhaustive testing is impossible, so the team selects combinations based on risk",
      "C": "Testing shows presence of defects, so the team stops after the first failure is found",
      "D": "Defects cluster, so the team tests a single device model deeply"
    },
    "answer": "B",
    "explanation": "There are 40 x 6 x 8 = 1,920 combinations before considering any other variable, so a complete test is not practical. The team applies risk-based selection of the combinations to cover.",
    "id": 67
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A project manager demands that every possible input to a text field be tested before release. Which response is most consistent with the testing principles?",
    "options": {
      "A": "Agree to the request and add more testers until the test effort is complete",
      "B": "Explain that exhaustive testing is not feasible and suggest risk-based selection",
      "C": "Refuse the testing of the field because no result could be complete",
      "D": "Test just the first ten inputs and report that the field is correct"
    },
    "answer": "B",
    "explanation": "Exhaustive testing of all inputs is impossible except in trivial cases. The tester explains this and offers an approach based on techniques and risk, not an unrealistic goal or a refusal of all testing.",
    "id": 68
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "In a requirements review, a tester finds that two requirements contradict each other. The fix takes ten minutes. Had the contradiction reached the delivered product, fixing it would have taken weeks. Which principle does this illustrate?",
    "options": {
      "A": "Early testing saves time and money",
      "B": "Defects cluster together in a small number of components",
      "C": "Testing is context dependent and varies between projects",
      "D": "The absence-of-defects fallacy leads to rejected systems"
    },
    "answer": "A",
    "explanation": "Defects removed early do not cause follow-on defects in derived work products, and the cost of fixing grows later in the life cycle. This is the idea behind early testing, also called shift left.",
    "id": 69
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A team invites testers to the first backlog refinement session so they can question the user stories before development starts. Which principle motivates this practice?",
    "options": {
      "A": "Early testing saves time and money",
      "B": "Exhaustive testing is impossible for a real project",
      "C": "Tests wear out when they are repeated too",
      "D": "Testing shows the presence of defects, not their absence"
    },
    "answer": "A",
    "explanation": "Involving testers in static work such as reviewing stories finds defects before code exists. That is early testing, which lowers the cost of quality.",
    "id": 70
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "Which of the following is a direct consequence of defects being removed early in the life cycle?",
    "options": {
      "A": "They reduce the number of test levels needed for the later stages",
      "B": "They do not cause subsequent defects in the work products derived from them",
      "C": "They show that the later test activities can safely be skipped for the release",
      "D": "They prove that components built later contain no further defects"
    },
    "answer": "B",
    "explanation": "A defect removed from a requirement cannot spread into the design, code and test cases derived from it. This does not remove the need for later test levels.",
    "id": 71
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A team starts writing test cases only after the code is complete. Which principle is the team neglecting?",
    "options": {
      "A": "Defects cluster together in a small number of modules",
      "B": "Exhaustive testing is not possible with a technique",
      "C": "Early testing saves time and money",
      "D": "Testing shows the presence of defects, not their absence"
    },
    "answer": "C",
    "explanation": "Test analysis and design can start while requirements and design are being created, which exposes problems sooner. Waiting for finished code gives up the savings of early testing.",
    "id": 72
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "In a banking application, 70 percent of all defects found during system testing are located in the interest calculation module, which makes up about 10 percent of the code. Which principle does this illustrate?",
    "options": {
      "A": "Early testing saves time and money",
      "B": "Tests wear out when they are repeated",
      "C": "Testing is context dependent",
      "D": "Defects cluster together"
    },
    "answer": "D",
    "explanation": "A small number of components usually contain most of the defects or cause most operational failures. This is the defect clustering principle.",
    "id": 73
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A test lead sees that most defects reported over the past three releases came from the same two components. How should the lead use this information?",
    "options": {
      "A": "Remove the tests for the other components to save time",
      "B": "Focus extra test effort and review on those components next time",
      "C": "Stop testing those components because they have been fixed repeatedly",
      "D": "Assign the less experienced testers to the two components"
    },
    "answer": "B",
    "explanation": "Predicted and observed defect clusters are an important input to risk-based testing, so the high-defect components receive more attention. Dropping other tests would remove coverage, and dropping these would ignore the risk.",
    "id": 74
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "Which statement correctly describes how defect clusters help a test team?",
    "options": {
      "A": "Observed clusters are input for risk-based testing and prioritization",
      "B": "Clusters prove that the remaining components have no defects",
      "C": "Clusters mean that the test suites should be repeated again without change",
      "D": "Clusters make it unnecessary to estimate risk for new features"
    },
    "answer": "A",
    "explanation": "Predicted and actual clusters feed risk-based testing, helping the team decide where to test more deeply. They say nothing certain about components outside the cluster.",
    "id": 75
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "An operations report shows that 80 percent of production incidents trace back to the order-routing service. Which testing principle does this support?",
    "options": {
      "A": "Defects cluster together",
      "B": "Testing shows the presence of defects, not their absence",
      "C": "Exhaustive testing is impossible for large services",
      "D": "Absence of defects is a fallacy for released systems"
    },
    "answer": "A",
    "explanation": "Most operational failures often arise from a small number of components, which is the principle of defect clustering. The data suggests this service deserves extra testing.",
    "id": 76
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A regression suite has been run unchanged for two years and recently found no new defects, although users keep reporting problems in production. Which principle explains this?",
    "options": {
      "A": "Defects cluster in a small part of the system",
      "B": "Tests wear out when the same tests are repeated many times",
      "C": "Early testing saves time and money in later stages",
      "D": "Testing shows the presence of defects, not their absence, in the product"
    },
    "answer": "B",
    "explanation": "Repeating the same tests becomes increasingly ineffective at finding new defects, known as the pesticide paradox. Tests and test data need to be modified and new tests written.",
    "id": 77
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "What is the recommended response when a test suite has stopped finding new defects through repetition?",
    "options": {
      "A": "Run the same suite more often to confirm the result",
      "B": "Delete the suite and rely on the developers' unit tests",
      "C": "Raise the passing criteria so that more tests will fail",
      "D": "Modify the tests and test data and add new tests"
    },
    "answer": "D",
    "explanation": "To overcome tests wearing out, tests and test data need to be modified and new tests written. Simply running the same tests again does not help find new defects.",
    "id": 78
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "The pesticide paradox is another name for which testing principle?",
    "options": {
      "A": "Tests wear out",
      "B": "Defects cluster together",
      "C": "Early testing saves time and money",
      "D": "Testing is context dependent"
    },
    "answer": "A",
    "explanation": "Just as pests develop resistance to a pesticide used repeatedly, software defects escape tests that are repeated without change. The principle is stated as tests wear out.",
    "id": 79
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A team runs an automated regression suite on every build to make sure that earlier fixes still work. A colleague says this violates the principle that tests wear out. Which reply is most accurate?",
    "options": {
      "A": "The colleague is right and the regression suite should be stopped at once as outdated",
      "B": "The principle applies to manual tests and not to automation",
      "C": "Repeating the same tests can help, for example in automated regression testing of builds",
      "D": "The principle applies to tests written by external testers"
    },
    "answer": "C",
    "explanation": "The principle notes that repeating the same tests has a beneficial outcome in some cases, such as automated regression testing, where the aim is to detect unwanted side effects, not new defect types.",
    "id": 80
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A tester notices that the same input values are used in every test cycle and no new failures have appeared lately. Which action best applies the principle that tests wear out?",
    "options": {
      "A": "Increase the number of repetitions of the existing test cases each cycle",
      "B": "Reduce the frequency of testing until the next major change",
      "C": "Introduce new test data and review the test cases for added coverage",
      "D": "Reorder the test cases so that the passing ones are run first"
    },
    "answer": "C",
    "explanation": "Varying test data and refreshing the test cases counters the decline in effectiveness. Reordering or repeating the same tests leaves the underlying problem unchanged.",
    "id": 81
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "One company tests software for pacemakers, while another tests a casual mobile game. The two use very different test approaches. Which principle explains this?",
    "options": {
      "A": "Testing shows the presence of defects, not their absence",
      "B": "Exhaustive testing is impossible in the situations",
      "C": "Defects cluster together in a small number of components",
      "D": "Testing is context dependent"
    },
    "answer": "D",
    "explanation": "No single approach to testing is universally applicable. The risk, rigor and techniques differ between a safety-critical device and an entertainment app.",
    "id": 82
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "Which of the following best demonstrates the principle that testing is context dependent?",
    "options": {
      "A": "Testing the same login page twice yields different results each time it is run",
      "B": "An e-commerce site is tested differently from safety-critical software",
      "C": "Testing is the same in agile projects and in sequential projects",
      "D": "Testing of a product is complete as soon as the budget is spent"
    },
    "answer": "B",
    "explanation": "The principle says that testing is done differently in different contexts, such as safety-critical systems versus e-commerce sites or agile versus sequential projects.",
    "id": 83
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A start-up with weekly releases and an aerospace supplier with certification requirements use very different documentation for tests. A trainee asks which one is correct. What is the best answer?",
    "options": {
      "A": "Both can be correct because the appropriate approach depends on the context",
      "B": "The aerospace approach is correct because it has the most detail",
      "C": "The start-up approach is correct because it needs fewer documents",
      "D": "Neither is correct because documentation should follow a single common standard"
    },
    "answer": "A",
    "explanation": "There is no single best approach: factors such as risk, regulation and delivery model shape what is appropriate. Both organizations may be right for their context.",
    "id": 84
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A team applies the same test approach it used for an internal tool to a new medical device without adaptation. Which principle does this contradict?",
    "options": {
      "A": "Tests wear out when they are reused several times",
      "B": "Early testing saves time and money in the projects",
      "C": "Defects cluster together in a small number of areas",
      "D": "Testing is context dependent"
    },
    "answer": "D",
    "explanation": "Different contexts, especially where safety and regulation are involved, need different test approaches. Copying one approach across contexts ignores this principle.",
    "id": 85
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A team verified every requirement, fixed all defects and delivered on time, but customers say the system does not help them do their work. Which principle does this illustrate?",
    "options": {
      "A": "Pesticide paradox",
      "B": "Defect clustering",
      "C": "Absence-of-defects fallacy",
      "D": "Early testing saves time and money"
    },
    "answer": "C",
    "explanation": "Thoroughly testing all specified requirements and fixing all defects can still give a system that does not meet users' needs or business goals. Expecting verification alone to ensure success is the absence-of-defects fallacy.",
    "id": 86
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "Which activity helps to avoid the absence-of-defects fallacy?",
    "options": {
      "A": "Repeating the same system tests several times before release",
      "B": "Validation with real users in addition to verification",
      "C": "Writing more test cases for the modules with the most defects",
      "D": "Testing earlier in the life cycle than the design phase"
    },
    "answer": "B",
    "explanation": "Validation checks that the system fulfills users' needs and business goals, which complements verification against the specification. More of the same verification does not address a mismatch between the requirements and real needs.",
    "id": 87
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A stakeholder says, \"Our test report shows 100 percent of requirements covered and all defects closed, so the product will be a success.\" Which principle warns against this belief?",
    "options": {
      "A": "Testing shows the presence of defects",
      "B": "The absence-of-defects fallacy",
      "C": "Exhaustive testing is impossible",
      "D": "Tests wear out through repetition"
    },
    "answer": "B",
    "explanation": "Even a clean report does not guarantee the product meets users' needs or beats competing systems. That is the absence-of-defects fallacy, and the stakeholder confuses verification results with fitness for purpose.",
    "id": 88
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A navigation app passes every test against its specification, yet users reject it because the specified route rules do not match how people drive. What went wrong?",
    "options": {
      "A": "The testers failed to execute enough test cases in the system test",
      "B": "The specification missed real user needs, even though the product matched it",
      "C": "The developers wrote too many defects into the routing code",
      "D": "The test environment differed from the production environment"
    },
    "answer": "B",
    "explanation": "A system can conform to its specification and still fail users when the specification itself is wrong. This is the absence-of-defects fallacy: a defect-free system is not necessarily a useful one.",
    "id": 89
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "How many testing principles does the ISTQB CTFL v4.0 syllabus list?",
    "options": {
      "A": "Seven",
      "B": "Five",
      "C": "Nine",
      "D": "Twelve"
    },
    "answer": "A",
    "explanation": "The syllabus lists seven testing principles, from testing shows the presence of defects to the absence-of-defects fallacy.",
    "id": 90
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A test manager decides to put more experienced testers on the modules with a history of failures and to reuse the plan from last year for the rest. Which pair of principles is she applying and neglecting?",
    "options": {
      "A": "Applying early testing; neglecting defect clustering",
      "B": "Applying context dependence; neglecting early testing",
      "C": "Applying exhaustive testing everywhere; neglecting defect clustering",
      "D": "Applying defect clustering; neglecting that tests wear out"
    },
    "answer": "D",
    "explanation": "Focusing on known failure-prone modules uses defect clustering. Reusing last year's plan unchanged for the rest risks the pesticide paradox, since unchanged tests lose their ability to find new defects.",
    "id": 91
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "Which principle is directly related to the decision to test the most critical features more intensely than the rest?",
    "options": {
      "A": "Tests wear out",
      "B": "Exhaustive testing is impossible",
      "C": "Testing shows presence of defects",
      "D": "Absence-of-defects fallacy"
    },
    "answer": "B",
    "explanation": "Since not everything can be tested, effort is prioritized by risk, so critical features receive more testing. The principle that exhaustive testing is impossible motivates this choice.",
    "id": 92
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A developer says, \"If we write enough unit tests, the module will be proven bug-free.\" Which testing principle does this statement contradict?",
    "options": {
      "A": "Defects cluster together in a small number of modules",
      "B": "Early testing saves time and money in later stages",
      "C": "Testing is context dependent in small teams",
      "D": "Testing shows the presence of defects, not their absence"
    },
    "answer": "D",
    "explanation": "No quantity of tests can prove a module free of bugs, because testing only shows that defects are present when failures occur.",
    "id": 93
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A project team found a requirement defect in the review stage and one similar defect in production. The first fix cost 1 hour, the second 40 hours. Which principle do the figures illustrate?",
    "options": {
      "A": "Early testing saves time and money",
      "B": "Defects cluster together in a small number of modules",
      "C": "Testing is context dependent on the type of project",
      "D": "Tests wear out when they are repeated many times"
    },
    "answer": "A",
    "explanation": "Defects found and fixed early cost far less than the same defects found late in the life cycle, which is the idea of early testing and shift left.",
    "id": 94
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "For a high-traffic website, the team uses performance and security testing early, while for an internal wiki it mainly runs functional checks. Which principle explains the difference?",
    "options": {
      "A": "Testing is context dependent",
      "B": "Exhaustive testing is impossible",
      "C": "Defects cluster together",
      "D": "Tests wear out"
    },
    "answer": "A",
    "explanation": "The risks and quality needs differ between a public website and an internal wiki, so the test approach differs. This is the context dependence of testing.",
    "id": 95
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A tester wants to refresh a suite that no longer finds defects. Which change best follows the principle that tests wear out?",
    "options": {
      "A": "Add more reviewers and shorten the meeting time of the team",
      "B": "Add more environments and run the same cases in each one",
      "C": "Add more steps to the existing cases and keep the data unchanged",
      "D": "Add new test cases and vary the test data used by the existing ones"
    },
    "answer": "D",
    "explanation": "The principle calls for modifying tests and test data and writing new tests. Running the same cases in more environments or lengthening them without new data does not create new checks.",
    "id": 96
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A stakeholder asks why testers still look for defects after the requirements were reviewed and approved. Which answer fits the principle of early testing?",
    "options": {
      "A": "Early reviews find some defects, but dynamic testing is still needed later",
      "B": "Early reviews find the defects so that later testing becomes a formality",
      "C": "Early reviews replace test execution once approval is given",
      "D": "Early reviews find defects in code but not in documents"
    },
    "answer": "A",
    "explanation": "Early testing, including static testing of requirements, removes some defects at low cost, but the later test activities still find defects that reviews cannot. It does not replace them.",
    "id": 97
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A customer receives a product that meets every item in the contract but is slower and clumsier than competing products. Which principle best explains why the customer is unhappy?",
    "options": {
      "A": "Absence-of-defects fallacy",
      "B": "Defect clustering",
      "C": "Exhaustive testing is impossible",
      "D": "Tests wear out"
    },
    "answer": "A",
    "explanation": "Meeting the specification does not guarantee that the system helps the customer achieve business goals compared to competing systems. That gap is the absence-of-defects fallacy.",
    "id": 98
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "After a code change, the team finds several defects in the same class and decides to extend testing there. Which principle motivates the decision?",
    "options": {
      "A": "Exhaustive testing is impossible",
      "B": "Absence-of-defects fallacy",
      "C": "Defects cluster together",
      "D": "Testing shows presence of defects"
    },
    "answer": "C",
    "explanation": "Finding several defects in one place suggests further defects nearby, which is the defect clustering principle, and justifies extra testing in that class.",
    "id": 99
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "Which of the following statements about the principle \"exhaustive testing is impossible\" is correct?",
    "options": {
      "A": "It holds for manual testing, but automation makes exhaustive testing possible at scale",
      "B": "It holds for system testing, but not for component testing of a size",
      "C": "It holds except in trivial cases, so effort is focused using risk and priorities",
      "D": "It holds for safety-critical systems with very large input domains"
    },
    "answer": "C",
    "explanation": "Testing everything is not feasible except in trivial cases, whatever the level or the degree of automation. The syllabus advises techniques, prioritization and risk-based testing instead.",
    "id": 100
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A team lead says: \"We have tested thoroughly, so any remaining risk is zero.\" Which principle is most directly contradicted?",
    "options": {
      "A": "Testing is context dependent on the type of product",
      "B": "Defects cluster together in a small part of the system",
      "C": "Testing shows the presence of defects, not their absence",
      "D": "Early testing saves time and money in later phases"
    },
    "answer": "C",
    "explanation": "Even thorough testing only reduces the probability of undiscovered defects. It cannot bring the remaining risk to zero.",
    "id": 101
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A test analyst wants to justify why test design should start while the requirements are still being written. Which principle supports this argument?",
    "options": {
      "A": "Exhaustive testing is impossible",
      "B": "Testing is context dependent",
      "C": "Early testing saves time and money",
      "D": "Tests wear out"
    },
    "answer": "C",
    "explanation": "Starting test analysis and design early lets testers expose ambiguities and gaps in the requirements before they spread to design and code, which lowers costs.",
    "id": 102
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "Which of the following is an example of the pesticide paradox in practice?",
    "options": {
      "A": "A suite that finds fewer new defects each release because it never changes",
      "B": "A module that contains most of the defects found in testing",
      "C": "A system that passes the tests but is rejected by users",
      "D": "A project where tests are written long after the code is finished by the developers"
    },
    "answer": "A",
    "explanation": "The pesticide paradox describes repeated, unchanged tests losing effectiveness. The other situations describe defect clustering, the absence-of-defects fallacy and a failure of early testing.",
    "id": 103
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "The syllabus says there is no single universally applicable approach to testing. Which factor can differ between contexts and change the chosen approach?",
    "options": {
      "A": "The alphabetical order of the test case names in the suite",
      "B": "The number of testers who are present in the daily meeting",
      "C": "The color scheme used in the defect tracking tool",
      "D": "The risk level of the product and the life cycle model used"
    },
    "answer": "D",
    "explanation": "Risk and the life cycle model are typical context factors that influence how testing is done. The other items have no bearing on the approach.",
    "id": 104
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A hospital system passes system testing with no open defects, but doctors cannot use it during emergencies because the workflow is too slow. Which pair of principles is most relevant?",
    "options": {
      "A": "Defect clustering and tests wear out",
      "B": "Early testing and exhaustive testing is impossible",
      "C": "Absence-of-defects fallacy and testing is context dependent",
      "D": "Tests wear out and testing shows presence of defects"
    },
    "answer": "C",
    "explanation": "A defect-free system can still fail users, which is the absence-of-defects fallacy, and the emergency setting shows how the context shapes what quality requires.",
    "id": 105
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A tester measures that a small group of components accounts for most failures, and also finds that the oldest tests find no new defects. Which two principles do these observations show?",
    "options": {
      "A": "Early testing and exhaustive testing is impossible",
      "B": "Testing is context dependent and absence-of-defects fallacy",
      "C": "Testing shows presence of defects and early testing",
      "D": "Defects cluster together and tests wear out"
    },
    "answer": "D",
    "explanation": "Most failures concentrated in few components is defect clustering. Old tests finding no new defects is the pesticide paradox, expressed as tests wear out.",
    "id": 106
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A manager proposes to reduce test effort for a module because no defects were found there in the first test cycle. What risk does this decision carry?",
    "options": {
      "A": "The module will contain more defects because it was tested earlier than others",
      "B": "The module is certain to contain several defects in unusual places",
      "C": "Defects may remain undetected, because passing tests do not prove absence",
      "D": "The module has to be retested unchanged until defects are found"
    },
    "answer": "C",
    "explanation": "No failures in one cycle only lowers the probability of remaining defects. Cutting effort entirely on that basis ignores that testing cannot show absence of defects.",
    "id": 107
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "Which statement about the relation between risk-based testing and the testing principles is correct?",
    "options": {
      "A": "Risk-based testing responds to the impossibility of exhaustive testing",
      "B": "Risk-based testing is a way to prove that no defects remain",
      "C": "Risk-based testing is a method for refreshing worn-out tests and test data",
      "D": "Risk-based testing is the same as validating user needs"
    },
    "answer": "A",
    "explanation": "Because everything cannot be tested, testers prioritize by risk. Observed defect clusters also inform risk. It does not prove absence of defects.",
    "id": 108
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A team finds that a defect was hiding in one module for years because the same tests were rerun at each release. Which action addresses the root of the problem?",
    "options": {
      "A": "Rerun the full suite twice at each release to double the chances of detection",
      "B": "Review and update the tests and the data so they check new situations",
      "C": "Cut the time spent on the module to avoid repeated work",
      "D": "Ask users to report failures in the module after release"
    },
    "answer": "B",
    "explanation": "Unchanged tests wear out. Reviewing and refreshing them with new data and cases fixes the cause, whereas repeating them or waiting for user reports does not.",
    "id": 109
  },
  {
    "domain": "ch1_sieben_prinzipien",
    "question": "A product owner argues that because all acceptance criteria passed, validation is no longer needed. Which principle does this view overlook?",
    "options": {
      "A": "Early testing saves time and money",
      "B": "Defects cluster together",
      "C": "Absence-of-defects fallacy",
      "D": "Exhaustive testing is impossible"
    },
    "answer": "C",
    "explanation": "Passing acceptance criteria shows conformance to what was written, but users' real needs may differ. Validation closes this gap, and the fallacy is believing verification alone ensures success.",
    "id": 110
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A team reads the requirements for a loyalty-points feature and lists what should be tested, such as points expiry and points transfer, together with the risk level of each item. Which test activity is this?",
    "options": {
      "A": "Test analysis, because the test basis is examined to identify testable features and prioritized test conditions",
      "B": "Test design, because test conditions are elaborated into concrete test cases with expected results",
      "C": "Test planning, because the approach and objectives are defined within the constraints of the project",
      "D": "Test implementation, because test procedures and the execution schedule are put together and ordered"
    },
    "answer": "A",
    "explanation": "The work answers the question of what to test: analysis identifies testable features and conditions from the test basis and weighs their risk. Designing cases, planning the approach and building procedures are later or earlier activities with different outputs.",
    "id": 111
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "During test design, a tester takes the test condition 'discount applies to orders over 100 euros' and writes cases with input values and expected results. What is a typical additional output of this activity?",
    "options": {
      "A": "Coverage items derived from the test conditions, plus test data requirements",
      "B": "A test completion report summarizing the metrics collected during the project",
      "C": "Test logs that record which cases passed or failed on the test environment",
      "D": "Defect reports describing failures found while running the new test cases"
    },
    "answer": "A",
    "explanation": "Design elaborates conditions into cases, and it also identifies coverage items and the data the cases need. Logs and defect reports come from execution, and the completion report comes at the end of the process.",
    "id": 112
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A tester creates automated test scripts, groups them into suites, arranges them in an execution schedule and sets up the test environment. Which activity is being performed?",
    "options": {
      "A": "Test implementation, since the testware needed for execution is created and the environment is prepared",
      "B": "Test execution, since the suites are run and the actual results are compared with expected ones",
      "C": "Test monitoring and control, since progress is compared with the plan and corrective actions are issued",
      "D": "Test design, since the high-level test cases are defined together with their expected results"
    },
    "answer": "A",
    "explanation": "Implementation answers whether everything is ready to run: scripts, suites, schedule and environment are produced here. Running the suites is execution, and comparing progress with the plan is monitoring and control.",
    "id": 113
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which of the following is an activity that belongs to test execution?",
    "options": {
      "A": "Defining the exit criteria and the overall approach in the test plan",
      "B": "Comparing actual results with expected results and reporting the failures as defects",
      "C": "Archiving the testware and collecting lessons learned for later projects",
      "D": "Elaborating test conditions into test cases and identifying the required test data"
    },
    "answer": "B",
    "explanation": "Execution runs the tests, compares results, analyzes anomalies and logs defects. Elaborating conditions is design, defining exit criteria is planning, and archiving with lessons learned belongs to completion.",
    "id": 114
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "At the end of a release, the test lead checks that all defect reports are closed, archives the testware and holds a lessons-learned meeting. Which activity is this?",
    "options": {
      "A": "Test implementation",
      "B": "Test monitoring and control",
      "C": "Test completion",
      "D": "Test analysis"
    },
    "answer": "C",
    "explanation": "Completion happens at milestones such as release or iteration end and covers closing out defects, archiving testware, handover and improvement. Monitoring and control tracks progress during the work, not the wrap-up.",
    "id": 115
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which statement about test monitoring and control is correct?",
    "options": {
      "A": "Monitoring compares actual progress with the plan using metrics, and control takes actions to meet the objectives",
      "B": "Monitoring designs the test cases and test data, and control executes them against the prepared test environment daily",
      "C": "Monitoring is a part of test completion, and control is a part of test analysis",
      "D": "Monitoring happens once at project end, and control is done by the customer after release"
    },
    "answer": "A",
    "explanation": "Monitoring is the ongoing comparison of planned and actual progress, supported by metrics from the plan. Control is the set of actions taken when results deviate from the plan.",
    "id": 116
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A test manager sees that only 40 percent of the planned cases have been run although 70 percent of the schedule has passed, and asks for extra testers. Which activity does this decision belong to?",
    "options": {
      "A": "Test completion, as the last step before the project is formally closed",
      "B": "Test analysis, as the test basis is reviewed for testable features",
      "C": "Test control, as a corrective action following the comparison of actual and planned progress",
      "D": "Test design, as the cases are reworked to cover the missing conditions"
    },
    "answer": "C",
    "explanation": "Adding capacity in response to a gap against the plan is a control action. Control directives follow monitoring and aim to bring the work back toward the planned objectives.",
    "id": 117
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which output is most typical of test planning?",
    "options": {
      "A": "A test plan describing the objectives, the approach and the resources for testing",
      "B": "A set of prioritized test conditions taken from the requirements",
      "C": "A finalized archive of testware handed to the maintenance team",
      "D": "A test log listing each executed case with its result"
    },
    "answer": "A",
    "explanation": "Planning defines objectives and the approach to meet them within the constraints, and the result is the test plan. Conditions come from analysis, logs from execution and archives from completion.",
    "id": 118
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A team lead says: 'Test design answers how to test, test analysis answers what to test.' Which description of test analysis fits this statement best?",
    "options": {
      "A": "Building the test environment, loading the test data into the database and checking that the interfaces respond to calls",
      "B": "Writing detailed steps with exact input values and expected results for each case",
      "C": "Analyzing the test basis to find testable features, define test conditions and assess associated risks",
      "D": "Collecting the results of most runs into a summary report for stakeholders"
    },
    "answer": "C",
    "explanation": "Analysis works at the level of conditions and risk, deciding what is worth testing. Detailed steps and values belong to design, and the environment and summary belong to implementation and completion.",
    "id": 119
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "While analyzing a requirement, a tester finds that two statements contradict each other. Which statement about this situation is correct?",
    "options": {
      "A": "Test analysis can reveal defects in the test basis, and these are reported as defect reports",
      "B": "The tester should silently choose the more plausible statement and continue designing cases",
      "C": "Defects can be found after the code runs, so the finding is postponed until execution",
      "D": "The contradiction is outside testing scope and belongs to the business analyst's work"
    },
    "answer": "A",
    "explanation": "Evaluating the test basis during analysis can uncover ambiguities and contradictions, and these defects are reported like any other. Waiting until execution would lose the benefit of early detection.",
    "id": 120
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which pair correctly matches a test activity with a typical work product it produces?",
    "options": {
      "A": "Test completion produces prioritized test conditions",
      "B": "Test planning produces test scripts and test suites",
      "C": "Test implementation produces the test completion report",
      "D": "Test execution produces test logs and defect reports"
    },
    "answer": "D",
    "explanation": "Running tests yields logs and defect reports. Scripts and suites come from implementation, conditions from analysis and the completion report from completion, so the other pairs are mismatched.",
    "id": 121
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A team uses a Kanban board and releases small changes several times a day. A colleague says the seven test activities cannot apply there. What is the best response?",
    "options": {
      "A": "The activities are replaced by exploratory testing that needs no planning or reporting",
      "B": "The activities apply to sequential models, so teams with continuous delivery drop them",
      "C": "The activities should run in strict order and one release should be finished before the next starts",
      "D": "The activities still occur but may overlap, be combined or run in small repeated loops"
    },
    "answer": "D",
    "explanation": "The test process is adapted to the context: activities can be tailored, combined, overlapped or repeated, but they remain logically present. Strict order is not required, and dropping them would remove needed control.",
    "id": 122
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which of the following is NOT a typical context factor that influences the test process of an organization?",
    "options": {
      "A": "The software development lifecycle model and project methodologies in use",
      "B": "Contractual and regulatory requirements, budgets and timescales",
      "C": "Product and project risks as well as the business domain",
      "D": "The personal preferences of the individual tester regarding tools and desk position"
    },
    "answer": "D",
    "explanation": "Context factors include the SDLC model, risks, business domain, operational constraints and organizational standards. Personal desk or tool preferences of one tester are not a factor shaping the organization's test process.",
    "id": 123
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A medical device project must follow a safety standard that requires proof of coverage for every requirement. How does this context factor affect testing?",
    "options": {
      "A": "It allows testers to skip static testing since the standard already covers the quality of the work products",
      "B": "It removes the need for test planning because the standard prescribes each case",
      "C": "It requires documented traceability and more formal test documentation than in a typical web project",
      "D": "It means exploratory testing becomes the main technique for finding defects"
    },
    "answer": "C",
    "explanation": "Regulatory constraints raise the level of documentation and traceability needed to show compliance. They do not remove planning or static testing, and exploratory testing alone would not give the required evidence.",
    "id": 124
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Test conditions and coverage items are related as follows in the CTFL syllabus. Which statement is correct?",
    "options": {
      "A": "A coverage item is a feature of the requirements, and a test condition is a result of test execution",
      "B": "A test condition is a testable aspect identified as a basis for testing, and coverage items are derived from it",
      "C": "Test conditions are produced during test completion to document the final coverage achieved",
      "D": "A test condition and a coverage item are two names for the same executable test script"
    },
    "answer": "B",
    "explanation": "Test conditions come from analysis, and coverage items are attributes derived from conditions during design and used to measure coverage. They are not scripts and not completion outputs.",
    "id": 125
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which statement describes a test procedure?",
    "options": {
      "A": "A single test condition derived from a user story during analysis",
      "B": "A document describing objectives for a time-boxed exploratory session",
      "C": "A report that lists most open defects and their severity at the end of an iteration",
      "D": "A sequence of test cases in execution order, including actions to set preconditions and any wrap-up"
    },
    "answer": "D",
    "explanation": "A procedure orders cases for execution and includes setup and cleanup steps. A time-boxed session objective is a test charter, and a defect list is a report.",
    "id": 126
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "What is a test charter used for?",
    "options": {
      "A": "Defining the entry and exit criteria for the whole test level",
      "B": "Documenting the objectives to achieve during a time-boxed test session in exploratory testing",
      "C": "Describing the configuration of the test environment for automated runs",
      "D": "Tracing each requirement to the code that implements it"
    },
    "answer": "B",
    "explanation": "A charter states what a session should explore and achieve within its time box. Entry and exit criteria belong to the plan, and tracing and environment details are separate testware.",
    "id": 127
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which of the following is testware produced mainly during test planning?",
    "options": {
      "A": "The test charter",
      "B": "The test plan",
      "C": "The test log",
      "D": "The test suite"
    },
    "answer": "B",
    "explanation": "The test plan is the planning work product. Suites come from implementation, logs from execution, and charters are written for exploratory sessions in design.",
    "id": 128
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which pairing of testware with the activity that typically produces it is correct?",
    "options": {
      "A": "Defect reports and the completion report come from test analysis",
      "B": "Test data and test execution schedule come from test implementation",
      "C": "Test conditions and test logs come from test design",
      "D": "Progress reports and test scripts come from test planning"
    },
    "answer": "B",
    "explanation": "Implementation creates data, scripts, suites and the execution schedule. Logs belong to execution, progress reports to monitoring, and the completion report to completion.",
    "id": 129
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A tester finishes a long session and writes down which cases ran, on which build, with which results, in chronological order. What is this document?",
    "options": {
      "A": "A test plan",
      "B": "A test completion report",
      "C": "A test log",
      "D": "A test charter"
    },
    "answer": "C",
    "explanation": "A log records the relevant details of test execution in order. The plan describes intent, the charter states session objectives and the completion report summarizes the whole effort.",
    "id": 130
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which statement about the test process is correct?",
    "options": {
      "A": "Test execution is the first activity and the remaining ones follow after release",
      "B": "Test activities are logically sequential but can overlap and iterate, so planning is revisited when needed",
      "C": "Each activity should be finished and signed off before the next may start in some context",
      "D": "Test planning happens once and may not be changed after the project kickoff"
    },
    "answer": "B",
    "explanation": "The syllabus stresses that the activities often overlap or run in iterations, and that the plan is adjusted as information arrives. A rigid one-way order is not required.",
    "id": 131
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A tester is asked: 'Which items should we evaluate to find out what to test?' Which of these is a typical test basis?",
    "options": {
      "A": "The test completion report of a similar project",
      "B": "Defect reports from the last release",
      "C": "User stories and requirements specifications",
      "D": "The test execution schedule"
    },
    "answer": "C",
    "explanation": "The test basis is the body of knowledge used as the foundation for analysis and design, such as requirements, user stories, design information, code and risk analysis. A schedule is an output, not a basis.",
    "id": 132
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "During test execution, a tester sees a result that differs from the expected one. Which action fits the syllabus best?",
    "options": {
      "A": "Close the case as passed because the system is already in production",
      "B": "Stop most execution until the developers confirm the root cause in writing",
      "C": "Change the expected result in the test case so that it matches the actual result",
      "D": "Analyze the anomaly to find its probable cause and, if it is a real defect, report it"
    },
    "answer": "D",
    "explanation": "Execution includes analyzing anomalies to determine causes, which may be defects, test faults or environment issues, and reporting defects. Editing the expected result to fit would hide failures.",
    "id": 133
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "After a defect is fixed, a tester runs the failed case again. Which part of the test process does this belong to?",
    "options": {
      "A": "Test completion, as defects should be closed before execution is done",
      "B": "Test execution, as confirmation of the fix",
      "C": "Test analysis, as the test basis changes after each fix",
      "D": "Test planning, as a new plan is required for the re-run"
    },
    "answer": "B",
    "explanation": "Running tests again to confirm fixes is part of execution, along with regression runs. It does not require a new plan or a return to analysis.",
    "id": 134
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which of the following is a typical outcome of test completion?",
    "options": {
      "A": "Control directives that adjust the schedule during the current iteration",
      "B": "Test conditions ranked by risk level for the next iteration",
      "C": "Action items for improving the test process and change requests for unresolved defects",
      "D": "Detailed test data requirements for the cases that were just designed"
    },
    "answer": "C",
    "explanation": "Completion produces a report, improvement actions, change requests or backlog items for unresolved defects, and finalized testware. Ranked conditions, data requirements and control directives belong to earlier activities.",
    "id": 135
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A project manager asks the test lead for the status after one iteration. Which testware is the best fit to communicate it?",
    "options": {
      "A": "A manual test procedure",
      "B": "A test script",
      "C": "A test progress report",
      "D": "A test data set"
    },
    "answer": "C",
    "explanation": "Progress reports communicate status and metrics during the work. Scripts, data and procedures are used to run tests, not to inform stakeholders.",
    "id": 136
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which statement about test design is correct?",
    "options": {
      "A": "It includes designing the test environment and identifying any needed infrastructure and tools",
      "B": "It is complete once the project plan has been signed by the sponsor",
      "C": "It consists of running the cases and analyzing the first anomalies",
      "D": "It produces the final summary used to decide on a release"
    },
    "answer": "A",
    "explanation": "Design also covers the test environment, infrastructure and tools needed, alongside cases and data. Running tests is execution and the final summary comes from completion.",
    "id": 137
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which is an example of a defect report produced as a result of test analysis?",
    "options": {
      "A": "A report about an ambiguity found in a requirement while deriving test conditions",
      "B": "A report about an environment outage during a night run",
      "C": "A report about a crash found while running an automated suite",
      "D": "A report about a regression found after a hotfix was deployed"
    },
    "answer": "A",
    "explanation": "Analysis evaluates the test basis and may find defects in it, which are reported. The other examples all arise while running the software, which belongs to execution.",
    "id": 138
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A tester asks why a test log is needed if defects are already recorded. What is the best answer?",
    "options": {
      "A": "The log replaces defect reports for most failures that occur in the same session",
      "B": "The log documents what was run and the outcomes, which supports traceability and status reporting",
      "C": "The log is needed mainly to record the version of the user manual that was used",
      "D": "The log is a legal document that the developer signs before a fix is applied"
    },
    "answer": "B",
    "explanation": "Logs record the relevant details of execution, such as cases run, versions, and results, and they support reporting and reproduction. They do not replace defect reports.",
    "id": 139
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which of the following activities is performed during test planning?",
    "options": {
      "A": "Reporting defects found during an acceptance session",
      "B": "Archiving the test environment after delivery",
      "C": "Writing automated scripts for regression runs",
      "D": "Defining the test approach and the entry and exit criteria"
    },
    "answer": "D",
    "explanation": "Planning establishes objectives, the approach, resources and criteria. Scripts, defect reporting and archiving are tasks of implementation, execution and completion.",
    "id": 140
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A requirement R-17 is linked to two test conditions, each condition to several test cases, and each case to its results and to the defects found. What does this linkage provide?",
    "options": {
      "A": "Estimation, which lets the manager predict the effort of testing R-17 from past projects",
      "B": "Confirmation, which lets the team re-run the cases after a defect against R-17 is fixed",
      "C": "Traceability, which lets the team evaluate coverage and assess the impact of a change to R-17",
      "D": "Independence, which lets testers work separately from the developers who wrote R-17"
    },
    "answer": "C",
    "explanation": "Linking test basis, conditions, cases, results and defects is traceability. It supports coverage evaluation and impact analysis. Independence, confirmation and estimation are different concepts.",
    "id": 141
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which of the following is a benefit of good traceability between test basis and testware?",
    "options": {
      "A": "It guarantees that no defects remain in the traced requirements",
      "B": "It removes the need to execute test cases that cover the traced requirement",
      "C": "It replaces the review of work products by the author's colleagues",
      "D": "It makes it easier to judge which requirements are covered and which are not"
    },
    "answer": "D",
    "explanation": "Traceability shows which requirements have associated tests and results, so coverage gaps become visible. It does not replace execution, review or guarantee defect freedom.",
    "id": 142
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A change request modifies requirement R-42. How does traceability help the test team?",
    "options": {
      "A": "It shows which developer wrote the code for R-42 and who should be blamed for errors",
      "B": "It lets the team skip regression testing for the rest of the system",
      "C": "It converts the requirement into executable test scripts without further work",
      "D": "It identifies the test cases linked to R-42 that may need to be updated or rerun"
    },
    "answer": "D",
    "explanation": "Tracing from the changed element to its tests supports impact analysis, so affected cases can be reviewed or repeated. It does not remove the need for regression testing.",
    "id": 143
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which statement about traceability and test reports is correct?",
    "options": {
      "A": "Traceability is limited to the link between defects and the developers who fixed them",
      "B": "Traceability is required mainly in agile projects that do not use written requirements",
      "C": "Traceability replaces the metrics collected during monitoring and control",
      "D": "Traceability helps stakeholders understand test progress and results in terms of the requirements"
    },
    "answer": "D",
    "explanation": "Linking results to the test basis makes reports meaningful for stakeholders, who think in requirements and features. It is not limited to defects, nor does it replace metrics.",
    "id": 144
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A tester wants a quick answer to: 'Which user stories have no test cases yet?' Which practice makes this answer easiest to obtain?",
    "options": {
      "A": "Maintaining a traceability matrix between user stories and test cases",
      "B": "Running most existing test cases in one long session",
      "C": "Counting the defects found in the previous iteration",
      "D": "Asking each developer to list the stories they implemented"
    },
    "answer": "A",
    "explanation": "A matrix linking stories to cases exposes stories with no tests. Running cases, asking developers and counting defects do not show missing coverage directly.",
    "id": 145
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "In which direction does traceability usually run in the CTFL view of testware?",
    "options": {
      "A": "From defect reports to the personnel who created the test environment",
      "B": "From test basis elements to test conditions, test cases, test results and defect reports",
      "C": "From test scripts to the language used by the test automation tool",
      "D": "From the test completion report to the original project contract"
    },
    "answer": "B",
    "explanation": "Traceability connects test basis to conditions, cases, results and defects. The other chains are not what the syllabus describes.",
    "id": 146
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which statement describes the test management role?",
    "options": {
      "A": "It focuses on the engineering aspects of analysis, design and implementation",
      "B": "It is held by the customer who accepts the product at the end of the project",
      "C": "It takes overall responsibility for the test process, the test team and the leadership of test activities",
      "D": "It is responsible mainly for writing, maintaining and executing the automated test scripts of the team every sprint"
    },
    "answer": "C",
    "explanation": "The test management role is concerned with the process and team, mainly planning, monitoring, control and completion. The testing role covers the technical activities.",
    "id": 147
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which activities are most associated with the testing role rather than the test management role?",
    "options": {
      "A": "Test planning, monitoring and control, and test completion",
      "B": "Test analysis, test design, test implementation and test execution",
      "C": "Negotiating the test budget with the department head",
      "D": "Reporting project progress to the steering committee"
    },
    "answer": "B",
    "explanation": "The testing role takes responsibility for the engineering side of the process: analysis, design, implementation and execution. Planning and completion are management work.",
    "id": 148
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "In a small team of three, one person plans the testing, executes the cases and writes the final report. Which statement is correct?",
    "options": {
      "A": "The roles are incompatible, so a second tester should be added before work continues",
      "B": "The person is acting as an auditor and not as a tester",
      "C": "Mainly the test manager may execute cases and the report would be invalid",
      "D": "One person can hold both the test management role and the testing role"
    },
    "answer": "D",
    "explanation": "Roles describe sets of responsibilities, and one person may take both, depending on context. The syllabus does not forbid combining them.",
    "id": 149
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which of the following is a generic skill listed in the syllabus as helpful for testers?",
    "options": {
      "A": "Detailed knowledge of the organization's payroll rules in most departments",
      "B": "A legal qualification for contract review",
      "C": "Good communication, including active listening and being a team player",
      "D": "The ability to write production code in each language the team uses"
    },
    "answer": "C",
    "explanation": "Testers benefit from testing knowledge, thoroughness, curiosity, analytical thinking and communication skills. Broad coding mastery or legal qualification is not listed as generic.",
    "id": 150
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A tester notices that a login form allows spaces as the whole password and asks the product owner whether this is intended. Which skills are shown?",
    "options": {
      "A": "Hardware repair and network cabling",
      "B": "Programming and database tuning",
      "C": "Contract negotiation and accounting",
      "D": "Curiosity and critical thinking"
    },
    "answer": "D",
    "explanation": "Questioning behavior that looks odd, and seeking clarification, reflects curiosity and critical thinking. The other skills are unrelated to this action.",
    "id": 151
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which communication practice is advised for testers when reporting a defect to the developer?",
    "options": {
      "A": "Report mainly the defects that the tester believes the developer will agree with",
      "B": "State that the developer has made an avoidable error and should review the basics",
      "C": "Present the facts about the failure objectively and avoid criticizing the person who made the mistake",
      "D": "Delay reporting until the end of the iteration to prevent conflict in the team"
    },
    "answer": "C",
    "explanation": "Testers should be constructive and objective, focusing on the product rather than on the author. Delaying or filtering reports reduces the value of the information.",
    "id": 152
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "What is the main idea of the whole-team approach in testing?",
    "options": {
      "A": "Testers are moved into the development team and stop doing test activities",
      "B": "Any team member with the necessary skills can perform a task, and everyone shares responsibility for quality",
      "C": "Mainly the product owner is responsible for quality, and the others deliver code",
      "D": "A separate quality department takes over testing for the whole organization"
    },
    "answer": "B",
    "explanation": "The whole-team approach treats quality as a shared responsibility and lets members with the right skills do the work. It does not eliminate testing activities or concentrate quality in one person.",
    "id": 153
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which of the following is a benefit of the whole-team approach?",
    "options": {
      "A": "Stronger independence of testing, since testers report to a separate department",
      "B": "Improved communication and team synergy, because testers, developers and business representatives work together",
      "C": "Lower need for test automation, since the team can test by hand in each sprint and then release to customers",
      "D": "Removal of the need for test planning, since the team usually agrees on the status"
    },
    "answer": "B",
    "explanation": "Close collaboration improves communication and brings different skills together. It does not remove planning, and it tends to reduce rather than increase independence.",
    "id": 154
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which statement about the whole-team approach is correct?",
    "options": {
      "A": "It may be unsuitable in some contexts, for example safety-critical projects that require a high level of independence",
      "B": "It applies mainly to teams that are located in a single room",
      "C": "It forbids using testers who specialize in test techniques or tooling",
      "D": "It is a requirement for compliance with each international quality standard"
    },
    "answer": "A",
    "explanation": "The syllabus notes that the approach is not appropriate everywhere, for instance where high independence of testing is required. It does not forbid specialists or depend on co-location.",
    "id": 155
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A team practices the whole-team approach. Which situation is most typical?",
    "options": {
      "A": "The test team works from a separate building and receives builds on request",
      "B": "Developers refuse to run tests because that is not part of their job",
      "C": "The tester receives the finished product two weeks after development is closed",
      "D": "A developer and a tester agree on acceptance criteria together before the story is implemented"
    },
    "answer": "D",
    "explanation": "Early joint work on criteria is typical, because everyone contributes to quality from the start. Late handoffs and refusal to test contradict the approach.",
    "id": 156
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A bank wants test results that are as free as possible from the developers' own biases. Which setup gives the highest level of independence?",
    "options": {
      "A": "A colleague from the same team who sits next to the author",
      "B": "The developer who wrote the code also writes and runs the cases",
      "C": "Testers from an external company who report outside the project's management line",
      "D": "Testers from the same team who share the author's line manager"
    },
    "answer": "C",
    "explanation": "Independence increases from the author, through colleagues, through other organizational units, to an external organization. External testers outside the line provide the most.",
    "id": 157
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which is a potential benefit of independent testing?",
    "options": {
      "A": "Independent testers know the code better than the developers do",
      "B": "Independent testers can start testing before some requirements exist",
      "C": "Independent testers remove the responsibility of developers for the quality of their own code, designs and unit tests",
      "D": "Independent testers may recognize different kinds of failures because of their different backgrounds and perspectives"
    },
    "answer": "D",
    "explanation": "Different viewpoints and biases let independent testers spot failures the author misses. They do not know the code better, and developers still share responsibility.",
    "id": 158
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which of the following is a potential drawback of independent testing?",
    "options": {
      "A": "Lower ability to challenge the assumptions made by stakeholders",
      "B": "Higher chance that testers share the developers' assumptions about the design",
      "C": "Isolation from the development team, which can cause communication problems and delayed feedback",
      "D": "Reduced ability to find defects, since independent testers use fewer techniques"
    },
    "answer": "C",
    "explanation": "Independence can lead to isolation, delays and an adversarial relationship. Sharing assumptions is a drawback of low independence, not high.",
    "id": 159
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A developer says: 'The independent test team will find my bugs, so I do not need to test my code.' What problem does this illustrate?",
    "options": {
      "A": "Independent testers cannot find some defects in code that the developer has not tested",
      "B": "Unit testing is forbidden whenever an independent test team exists",
      "C": "The developer has correctly applied the principle of early testing",
      "D": "Developers may lose their sense of responsibility for quality when testing is done by independent testers"
    },
    "answer": "D",
    "explanation": "A known drawback of independence is that developers may rely on testers and neglect their own quality work. Early testing means everyone tests as soon as possible.",
    "id": 160
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A developer tests her own code and misses a flaw in her own assumption. Which concept explains why a colleague would find it more easily?",
    "options": {
      "A": "Authors are subject to cognitive biases, so testing by others can reveal defects the author overlooks",
      "B": "Software written by a single person cannot contain defects of design",
      "C": "Testing is a task that is, by definition, unsuitable for developers",
      "D": "Developers lack the technical knowledge to execute test cases"
    },
    "answer": "A",
    "explanation": "People tend to confirm their own assumptions, and others bring different perspectives. Developers can and should test, so claiming they lack the knowledge is wrong.",
    "id": 161
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which situation shows a tester using analytical thinking?",
    "options": {
      "A": "Choosing a release date after talking with the marketing department",
      "B": "Writing the user manual for the final product in three languages",
      "C": "Breaking a complex requirement into smaller testable parts and finding the conditions to check each",
      "D": "Assigning developers to tasks based on their annual reviews"
    },
    "answer": "C",
    "explanation": "Decomposing a requirement into testable conditions uses analytical and critical thinking. The other tasks are management, marketing or documentation activities.",
    "id": 162
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A tester follows a checklist step by step and also checks results carefully against the specification. Which tester trait is demonstrated?",
    "options": {
      "A": "Having strong leadership skills in negotiations",
      "B": "Being methodical and paying attention to detail",
      "C": "Possessing domain knowledge of finance",
      "D": "Showing creativity when designing the user interface"
    },
    "answer": "B",
    "explanation": "Working carefully through steps and checking exact results are methodical, detail-oriented behaviors. The others concern different skills.",
    "id": 163
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Why does the syllabus mention domain knowledge as useful for testers?",
    "options": {
      "A": "It is required for passing the CTFL exam in the respective country",
      "B": "It allows testers to approve the business case on behalf of the sponsor",
      "C": "It replaces the need for a specification because the tester already knows the answers",
      "D": "It helps testers understand the users' needs and notice when behavior does not fit the business purpose"
    },
    "answer": "D",
    "explanation": "Domain knowledge supports understanding of the context and spotting inappropriate behavior. It does not replace specifications or the sponsor's decisions.",
    "id": 164
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which of the following test objectives is mentioned in the syllabus for a typical test process?",
    "options": {
      "A": "Replacing code review and static analysis with dynamic tests",
      "B": "Reducing the number of requirements by removing difficult ones",
      "C": "Proving that the software contains no defects after most tests pass",
      "D": "Providing stakeholders with the information they need to make decisions about release"
    },
    "answer": "D",
    "explanation": "Testing provides information about quality and risk so stakeholders can decide. It cannot prove the absence of defects, and it does not replace reviews or alter requirements.",
    "id": 165
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A team documents in the test plan how test cases will be traced to requirements, which defects will be classified and which metrics will be collected. What kind of context factor does this reflect?",
    "options": {
      "A": "Organizational policies and practices, as well as the required internal and external standards",
      "B": "The color scheme of the product's user interface",
      "C": "The programming language chosen for the production code",
      "D": "The personal skills of an individual tester"
    },
    "answer": "A",
    "explanation": "Rules about documentation, classification and metrics usually come from organizational policies and standards. Skills, language or UI colors do not define these practices.",
    "id": 166
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which statement distinguishes the test process in a sequential project from one in an agile project?",
    "options": {
      "A": "In agile projects the activities are performed in short iterations and are often overlapped, while sequential models run them in larger phases",
      "B": "In agile projects test completion is skipped, while sequential projects have a complete archive",
      "C": "In agile projects the test activities are most executed after the last iteration is finished",
      "D": "In sequential projects there is no test planning, while agile projects require extensive planning"
    },
    "answer": "A",
    "explanation": "The same logical activities are present, but their timing, size and overlap differ. Agile work repeats them within each iteration rather than after development.",
    "id": 167
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A tester proposes to create a traceability matrix for a throwaway prototype with one user and a two-week life. What is a reasonable assessment?",
    "options": {
      "A": "The matrix is a mandatory deliverable, so the tester should build it in full detail",
      "B": "The matrix will prove the prototype is free from defects and should be created first",
      "C": "The effort should match the context, and a light-weight approach may be enough for such a prototype",
      "D": "Traceability is prohibited in prototypes because it slows development under typical project conditions"
    },
    "answer": "C",
    "explanation": "The depth of documentation and traceability depends on context such as risk, size and regulations. A short-lived prototype needs far less than a safety-critical product.",
    "id": 168
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "What is the relation between testing and quality assurance (QA) according to the syllabus?",
    "options": {
      "A": "QA is limited to the execution of test cases after the build is complete",
      "B": "Testing is a form of quality control that supports QA, which focuses on correct process application to prevent defects",
      "C": "Testing and QA are two different names for the same set of activities",
      "D": "Testing is irrelevant for QA because QA concerns the finished product"
    },
    "answer": "B",
    "explanation": "Quality management includes both QA (process-oriented, prevention) and quality control, which includes testing (product-oriented, detection). They are related but not identical.",
    "id": 169
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Match the activities to the work products: (1) test analysis, (2) test design, (3) test implementation, (4) test execution. Work products: P) test suites, Q) prioritized test conditions, R) test logs, S) test cases. Which mapping is correct?",
    "options": {
      "A": "1-S, 2-Q, 3-R, 4-P",
      "B": "1-Q, 2-S, 3-P, 4-R",
      "C": "1-P, 2-S, 3-Q, 4-R",
      "D": "1-Q, 2-P, 3-S, 4-R"
    },
    "answer": "B",
    "explanation": "Analysis yields prioritized conditions, design yields test cases, implementation yields suites and execution yields logs. The other mappings swap neighbouring activities.",
    "id": 170
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A team puts the following activities in order for one test cycle: (a) execute tests, (b) design tests, (c) analyze the test basis, (d) implement testware. Which order is the logical one?",
    "options": {
      "A": "c, d, b, a",
      "B": "d, c, b, a",
      "C": "c, b, d, a",
      "D": "b, c, a, d"
    },
    "answer": "C",
    "explanation": "The logical sequence is analysis, design, implementation, execution. In practice these overlap, but a case cannot be run before it is designed and its testware is ready.",
    "id": 171
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A tester prepares a test data set and a script that loads it before each run, then checks the environment with a smoke test. Which activity is this?",
    "options": {
      "A": "Test implementation",
      "B": "Test completion",
      "C": "Test analysis",
      "D": "Test planning"
    },
    "answer": "A",
    "explanation": "Preparing data, setup scripts and the environment is implementation work. Analysis identifies what to test and completion closes out the cycle.",
    "id": 172
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which of the following is an example of a test completion activity?",
    "options": {
      "A": "Deriving boundary values from a specification",
      "B": "Setting the exit criteria for the next test level",
      "C": "Handing over the testware to the maintenance team",
      "D": "Creating the test execution schedule for the sprint"
    },
    "answer": "C",
    "explanation": "Handover of testware is a completion task. Exit criteria are planned in advance, boundaries are derived in design, and schedules are made in implementation.",
    "id": 173
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "The test manager writes in the test plan that 'testing ends when 95 percent of cases have passed and no critical defect is open'. What does this statement define?",
    "options": {
      "A": "Entry criteria",
      "B": "A coverage item",
      "C": "A test charter",
      "D": "Exit criteria"
    },
    "answer": "D",
    "explanation": "Conditions that must be met to declare a test activity complete are exit criteria. Entry criteria define when an activity may start.",
    "id": 174
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A sprint review shows that the team ran 120 of 150 planned cases, with 6 failed. The tester compares this with the plan and warns the team. Which activity is this?",
    "options": {
      "A": "Test implementation",
      "B": "Test monitoring",
      "C": "Test analysis",
      "D": "Test design"
    },
    "answer": "B",
    "explanation": "Comparing actual figures with the plan, using metrics such as executed cases and failures, is monitoring. Control would follow with a corrective action.",
    "id": 175
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which statement about test completion data is correct?",
    "options": {
      "A": "Data collection starts when the first release has been in production for a year",
      "B": "Information is collected from finished activities, for example testware, test results and experience, and consolidated",
      "C": "Data is deleted after each cycle to keep the project repository small",
      "D": "Mainly the defect counts and the test results are kept, since the other testware has no value for later projects or releases"
    },
    "answer": "B",
    "explanation": "Completion consolidates experience and testware for later reuse, for instance in maintenance or similar projects. Deleting data discards lessons.",
    "id": 176
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "An exploratory session ends and the tester wants to document what was explored and found. Which testware is most suitable?",
    "options": {
      "A": "A session report relating to the charter, with the defects found",
      "B": "A finalized test completion report covering the whole release and its residual risks",
      "C": "A test plan for the entire project",
      "D": "A traceability matrix for the full release"
    },
    "answer": "A",
    "explanation": "Exploratory sessions are documented against their charter, with findings and defects. The plan, matrix and completion report have a different scope.",
    "id": 177
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which is an example of a test condition for an online shop?",
    "options": {
      "A": "Report to the sponsor that testing covered 80 percent of the requirements",
      "B": "Install the application on a staging server with 16 GB of memory",
      "C": "Verify that the discount code is rejected after its expiry date",
      "D": "Open the page, enter the code SALE10 and click Apply, then compare the displayed total with 90.00"
    },
    "answer": "C",
    "explanation": "A condition is a testable aspect, stated at a general level. The step-by-step description is a test case, while installation and reporting are other tasks.",
    "id": 178
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which of the following best describes the difference between a test case and a test script?",
    "options": {
      "A": "A test case is produced in test completion, while a test script is produced in planning",
      "B": "A test case holds preconditions, inputs and expected results, while a test script is a set of instructions, often automated, to run tests",
      "C": "A test case is automated code, while a test script is a manual document",
      "D": "A test case documents defects, while a test script documents the project schedule"
    },
    "answer": "B",
    "explanation": "A case specifies what to run and expect, and a script gives executable instructions, usually for automation. Neither is a defect or schedule document.",
    "id": 179
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A project sets up a continuous integration pipeline that runs the automated suite on each commit. Which test activity is mainly supported by this pipeline?",
    "options": {
      "A": "Test execution",
      "B": "Test completion",
      "C": "Test planning",
      "D": "Test analysis"
    },
    "answer": "A",
    "explanation": "Running suites automatically on each commit is execution. Planning, analysis and completion remain largely human activities.",
    "id": 180
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Why is it useful for a tester to write down the test basis version used in a test log?",
    "options": {
      "A": "It shows the manager how fast the tester can type in the tool",
      "B": "It allows the results to be related to the exact version of the requirements and supports traceability",
      "C": "It replaces the need to record the version of the test object",
      "D": "It lets the developers skip fixing defects found against older versions"
    },
    "answer": "B",
    "explanation": "Recording versions ties results to what was tested and what it was based on. Both versions are useful, and fixes still depend on the defect.",
    "id": 181
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "In a project, a tester performs analysis and design, and a colleague builds the environment and runs the suites. Which statement is correct?",
    "options": {
      "A": "The split is invalid because one person should perform each test activity of a level",
      "B": "The work is divided among testers, and this is common because activities can be shared",
      "C": "The tester is acting as a project sponsor since analysis is a management activity",
      "D": "The colleague is a test manager because running suites is a management task"
    },
    "answer": "B",
    "explanation": "Activities can be distributed among team members, and no rule requires one person to do everything. Running suites is a testing-role activity.",
    "id": 182
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A tester says 'I am done with test design'. Which output do you expect to see?",
    "options": {
      "A": "A list of the risks accepted by the sponsor for the release",
      "B": "A signed test completion report with lessons learned",
      "C": "Test cases with inputs and expected results, and any test data requirements",
      "D": "An automated suite running on the pipeline with a green result"
    },
    "answer": "C",
    "explanation": "Design yields cases, coverage items and data requirements. A running pipeline is implementation or execution, and the report and risk acceptance come later.",
    "id": 183
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which of the following is NOT a typical benefit of a test log?",
    "options": {
      "A": "It provides evidence of what was executed and with which outcome",
      "B": "It supports reproduction of failures",
      "C": "It helps in compiling status and completion reports",
      "D": "It prevents defects from being introduced into the code base"
    },
    "answer": "D",
    "explanation": "A log records execution facts. It supports evidence, reproduction and reporting, but a log by itself cannot prevent defects from being introduced.",
    "id": 184
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which statement about test environments is consistent with the syllabus?",
    "options": {
      "A": "Designing and building the environment are part of design and implementation activities",
      "B": "An environment is not testware, so it is rarely planned or tracked",
      "C": "The environment is chosen by the end users after release, so testers do not deal with it",
      "D": "The environment is mainly needed for acceptance testing at the end"
    },
    "answer": "A",
    "explanation": "Environment requirements are identified in design and the environment is set up in implementation. It is needed at several levels and is tracked alongside other testware.",
    "id": 185
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A tester finds that a test case from last year no longer matches the new requirement. What should be done under good testware practice?",
    "options": {
      "A": "Delete the case without a record so the suite stays small",
      "B": "Leave the case unchanged and note it in the final report",
      "C": "Run the case anyway and report the failure as a product defect",
      "D": "Update or retire the case and keep the link to the changed requirement in the traceability"
    },
    "answer": "D",
    "explanation": "Testware must be maintained along with the test basis, and traceability helps to find outdated items. Reporting a failure caused by outdated testware as a defect would be misleading.",
    "id": 186
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which of the following is a potential disadvantage of high independence of testing?",
    "options": {
      "A": "Testers hold the same biases as the author of the work product",
      "B": "Testers may become isolated and developers may feel less responsible for quality",
      "C": "Testers become too familiar with the design and no longer question assumptions",
      "D": "Testers receive information faster than in a whole-team setting"
    },
    "answer": "B",
    "explanation": "Isolation and reduced developer ownership are the known drawbacks of high independence. The other options describe low independence or advantages.",
    "id": 187
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which of the following is the best example of a tester showing a team-player attitude?",
    "options": {
      "A": "Refusing to discuss a defect before it has been formally logged in the tool",
      "B": "Working alone in order to avoid influencing the developers' decisions",
      "C": "Telling the developers that their code is of poor quality in the daily meeting",
      "D": "Offering to pair with a developer to understand a failure before submitting the defect"
    },
    "answer": "D",
    "explanation": "Collaboration, such as pairing to clarify a failure, shows team-player behavior. Refusing discussion or criticizing people harms communication.",
    "id": 188
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A tester receives a requirement that says 'The system should respond quickly'. Which skill is most useful?",
    "options": {
      "A": "Graphic design, to improve the screen layout for faster perception",
      "B": "Project accounting, to estimate the cost of faster hardware",
      "C": "Critical thinking, to question the vague wording and ask for a measurable response time",
      "D": "Creative writing, to rewrite the sentence in more attractive language for the requirements document"
    },
    "answer": "C",
    "explanation": "Vague wording should be challenged, and critical thinking leads to requesting a measurable criterion. The other skills do not help clarify the requirement.",
    "id": 189
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "According to the whole-team approach, who can be involved in defining acceptance criteria?",
    "options": {
      "A": "Testers, developers and business representatives together",
      "B": "Developers working alone after development ends",
      "C": "Testers working alone before development starts",
      "D": "The test manager working with an external auditor"
    },
    "answer": "A",
    "explanation": "Collaboration among business, development and testing is central to the approach, so everyone helps define the criteria. Working alone loses perspectives.",
    "id": 190
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A project has a dedicated, separate test team at another site, reporting to a different manager. Which result is more likely than in a co-located whole team?",
    "options": {
      "A": "Lower independence and quicker feedback to developers",
      "B": "Higher synergy among team members due to daily contact",
      "C": "Higher independence but a greater risk of communication delays",
      "D": "No difference in independence, since the test activities are the same"
    },
    "answer": "C",
    "explanation": "Separation raises independence while making communication harder and feedback slower. Co-located whole teams usually have the opposite profile.",
    "id": 191
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which statement reflects the syllabus view on testers' communication with stakeholders?",
    "options": {
      "A": "Information should be given in a way that is clear, constructive and fits the audience",
      "B": "Technical details should be given in the same way to managers and developers",
      "C": "Bad news should be held back until the end of the project to maintain morale",
      "D": "Communication can be left to the project manager so testers focus on execution"
    },
    "answer": "A",
    "explanation": "Good communication adapts to the audience and stays constructive. Delaying bad news or avoiding communication reduces the value of testing information.",
    "id": 192
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A test lead wants to emphasize that quality is not the sole job of testers. Which sentence best fits the syllabus?",
    "options": {
      "A": "Everyone on the team is responsible for quality, and testers contribute their testing expertise",
      "B": "Quality is the responsibility of the customer who accepts the release and signs the acceptance protocol",
      "C": "Testers are responsible for quality, and the others deliver features",
      "D": "Quality is assured by the tools, so people mainly maintain them"
    },
    "answer": "A",
    "explanation": "The whole-team approach spreads responsibility for quality over all members, while testers provide specialist skills. The other statements place quality on one party.",
    "id": 193
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A project uses a test management tool where every requirement is linked to its cases, and execution results update automatically. What is a direct benefit?",
    "options": {
      "A": "The tester no longer needs analytical skills for test design",
      "B": "Coverage and status per requirement can be reported without manual collection",
      "C": "The product is released without some further stakeholder discussion",
      "D": "Defects no longer need analysis since the tool decides their causes"
    },
    "answer": "B",
    "explanation": "Linked records support automatic coverage and status reports. Tools support the process but do not replace analysis, judgement or stakeholder decisions.",
    "id": 194
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which of the following belongs to the 'test monitoring and control' activity rather than to 'test completion'?",
    "options": {
      "A": "Creating change requests for defects left unresolved at release",
      "B": "Holding a retrospective for lessons learned after delivery",
      "C": "Archiving the testware at the end of the project",
      "D": "Issuing a control directive when the execution rate falls below the plan"
    },
    "answer": "D",
    "explanation": "Reacting to deviations during the work is control. Archiving, change requests and retrospectives are completion tasks at the end of a milestone.",
    "id": 195
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "What is the main purpose of test planning in the test process?",
    "options": {
      "A": "To archive the previous release's testware in a repository",
      "B": "To report to stakeholders on the final defect density of the release",
      "C": "To execute the first test cases before the requirements are final",
      "D": "To define the test objectives and the approach to reach them within project constraints"
    },
    "answer": "D",
    "explanation": "Planning sets objectives and the approach under constraints, and it is revisited as new information arrives. Execution, archiving and final reporting are separate tasks.",
    "id": 196
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A new tester asks what a test suite is. Which is the best answer?",
    "options": {
      "A": "A set of test scripts or procedures to be executed in a specific test run",
      "B": "A report summarizing the risk level of each feature",
      "C": "A list of the defects found in one test level",
      "D": "A rule that decides when testing may begin"
    },
    "answer": "A",
    "explanation": "A suite groups scripts or procedures for a particular run. Defect lists, risk summaries and start rules are different artifacts.",
    "id": 197
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which of the following is a typical example of a skill gap that could harm a testing team?",
    "options": {
      "A": "No team member has knowledge of the business domain of the product being tested",
      "B": "No team member has a favorite color for the test report headings",
      "C": "No team member has met the product's end users in person",
      "D": "No team member is available on public holidays in other countries"
    },
    "answer": "A",
    "explanation": "Lack of domain knowledge makes it hard to judge whether behavior is right. The other items are not skills that influence test quality in a meaningful way.",
    "id": 198
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "A tester must be sure that the report of last month's test run refers to the exact version of the software and the test cases used. Which area of work supports this?",
    "options": {
      "A": "Configuration management of test items and testware",
      "B": "Estimation of testing effort with three-point values",
      "C": "Risk analysis of the product features",
      "D": "Static analysis of the source code"
    },
    "answer": "A",
    "explanation": "Configuration management identifies and versions items so results can be related to what was tested. The other areas address effort, risk and code quality.",
    "id": 199
  },
  {
    "domain": "ch1_testaktivitaeten_rollen",
    "question": "Which of the following is a typical monitoring metric rather than a testware item?",
    "options": {
      "A": "The test suite for the nightly regression run",
      "B": "The percentage of planned test cases executed so far",
      "C": "The test procedure for the login feature",
      "D": "The test data file for the invoice module"
    },
    "answer": "B",
    "explanation": "Execution percentage is a metric derived from results, used for monitoring. Suites, data files and procedures are testware.",
    "id": 200
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "In a project that follows a sequential model such as Waterfall, when do the dynamic test activities usually take place?",
    "options": {
      "A": "Within each short iteration, directly after the team has written the related user story and the stories are not changed afterwards.",
      "B": "After the development phase has produced a working implementation, in the later phases of the life cycle.",
      "C": "Before the requirements are available, so that the tests can serve as the specification.",
      "D": "During the requirements phase, when the first prototypes are shown to the users."
    },
    "answer": "B",
    "explanation": "In sequential models dynamic testing mostly follows implementation, so it takes place late. Iterative work, tests before requirements and prototype demonstrations describe other life cycle shapes.",
    "id": 201
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "A project follows the V-model. Which statement describes the relation between development and testing?",
    "options": {
      "A": "Test levels start together on the same day after the last development phase has been closed.",
      "B": "Test levels are chosen after the release by the operations team according to the observed failures.",
      "C": "Each development phase has a corresponding test level, and test design for a level can begin while that phase is running.",
      "D": "Development phases are skipped for those components that the testers have designated as low risk."
    },
    "answer": "C",
    "explanation": "The V-model pairs development phases with test levels, and test analysis and design for a level can start early. Testing is not postponed to one day, assigned after release, or used to skip development phases.",
    "id": 202
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "A team delivers a working product in small usable pieces, each built on the previous ones. Which life cycle model is this?",
    "options": {
      "A": "A sequential model, in which each phase is finished and signed off before the next one begins.",
      "B": "A maintenance model, in which a released product is modified and then retested after changes.",
      "C": "A prototyping model, in which a throwaway version is built and discarded after user feedback.",
      "D": "An incremental model, in which the system is built and delivered piece by piece."
    },
    "answer": "D",
    "explanation": "Delivering the system in successive pieces is the incremental model. Sequential models finish phases one by one, and prototypes and maintenance are different concepts.",
    "id": 203
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "Why is regression testing particularly important in iterative and incremental development?",
    "options": {
      "A": "Each iteration adds or changes functionality, so earlier features may be broken by the new work.",
      "B": "Incremental delivery removes the need for confirmation testing because defects do not occur.",
      "C": "Testers are not involved until the last increment is delivered, so regression is the first test they do.",
      "D": "The requirements are fixed at the start, so the number of tests no longer changes during the project."
    },
    "answer": "A",
    "explanation": "Frequent changes in iterations create a constant risk of side effects, so regression testing gains weight. Requirements are not fixed in such models and testers are involved throughout.",
    "id": 204
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "A Scrum team has three roles. Which list names them correctly?",
    "options": {
      "A": "Project manager, test manager and software architect with the testers reporting to the architect.",
      "B": "Product owner, release manager and test lead with the developers forming a separate department.",
      "C": "Customer, Scrum master and quality auditor where testers belong to the audit function.",
      "D": "Product owner, Scrum master and developers (including testers)."
    },
    "answer": "D",
    "explanation": "Scrum defines the product owner, the Scrum master and developers, and testers are part of the developer group. The other lists use roles that are not part of the Scrum framework.",
    "id": 205
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "A team visualizes work on a board, limits the number of items in progress and delivers continuously without fixed iterations. Which approach is this?",
    "options": {
      "A": "Waterfall, which uses a sequence of phases with sign-off between the phases.",
      "B": "Kanban, which uses a flow of work with limits on work in progress.",
      "C": "Scrum, which uses fixed iterations and a sprint review at the end of every sprint.",
      "D": "V-model, which pairs each development phase with a corresponding test level."
    },
    "answer": "B",
    "explanation": "Boards, work-in-progress limits and continuous delivery describe Kanban. Scrum has fixed sprints, and Waterfall and the V-model are sequential.",
    "id": 206
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "Which factor related to the chosen software development life cycle most directly influences how test activities are organised?",
    "options": {
      "A": "The scope and duration of the project and how often working increments are delivered for testing.",
      "B": "The colour scheme of the user interface chosen by the design team for the final product and the layout of the product manual pages.",
      "C": "The preferred text editor used by the developer who implemented the first component.",
      "D": "The number of characters in the product name that appears on the marketing materials."
    },
    "answer": "A",
    "explanation": "The life cycle model shapes test levels, documentation and timing, based on scope, duration and delivery frequency. Cosmetic or personal tool preferences have no such influence.",
    "id": 207
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "Which of the following is a good testing practice that applies in any software development life cycle?",
    "options": {
      "A": "Testing starts after the whole product has been coded, so testers see a stable system.",
      "B": "Test analysis and design begin when the last line of code has been written by the developers.",
      "C": "For every development activity there is a corresponding test activity, so that quality is addressed in every stage.",
      "D": "A single test level, usually system testing, covers the objectives and replaces the other levels and so removes a need for other test plans."
    },
    "answer": "C",
    "explanation": "A corresponding test activity for every development activity is a stated good practice. Late testing, a single level and delayed test design contradict it.",
    "id": 208
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "A project plan says component testing and acceptance testing share the same objectives and the same test environment. Which good practice is violated?",
    "options": {
      "A": "Testers take part in reviews of requirements, so the plan should name at least two of them.",
      "B": "Each test level has its own specific test objectives, so levels should not simply duplicate one another.",
      "C": "Test design should begin during development, so the plan should postpone the design of tests.",
      "D": "Test automation is necessary for each level, so the plan should include a tool for each of them and its own configuration documents."
    },
    "answer": "B",
    "explanation": "Each level has specific objectives, such as checking components at component level and checking business needs at acceptance level. Duplicating objectives wastes effort and leaves gaps.",
    "id": 209
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "Test analysis and design for system testing start while the architects are still writing the design specification. Which good practice does this illustrate?",
    "options": {
      "A": "Test analysis and design for a given test level begin during the corresponding development phase.",
      "B": "Testers act as designers and replace the architects in the creation of the design specification.",
      "C": "Developers write the system tests in order to verify their own design without an independent view.",
      "D": "Test execution occurs before the design is available to confirm that the requirements are met."
    },
    "answer": "A",
    "explanation": "Starting test analysis and design in the matching development phase is a good practice that gives early feedback. It does not make testers designers or let execution precede design.",
    "id": 210
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "A tester reads the first draft of a requirements document and reports ambiguities before development starts. Which good practice applies?",
    "options": {
      "A": "Testers review the final release version, since earlier drafts contain unstable content.",
      "B": "Testers write the requirements document in place of the business analysts to ensure testability and to shorten the project schedule.",
      "C": "Testers delay the review work until the first system test has found at least one failure.",
      "D": "Testers are involved in reviewing work products as soon as drafts are available in the life cycle."
    },
    "answer": "D",
    "explanation": "Early involvement in reviewing drafts is a good practice because defects found early are cheaper to correct. Waiting for final versions or for failures loses that benefit.",
    "id": 211
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "A developer writes a failing unit test, then writes just enough code to make it pass, and finally refactors the code. Which approach is this?",
    "options": {
      "A": "Continuous delivery (CD), in which every successful build is released to production.",
      "B": "Acceptance test-driven development (ATDD), in which acceptance criteria drive the system tests.",
      "C": "Test-driven development (TDD), in which tests drive the implementation of the code.",
      "D": "Behavior-driven development (BDD), in which natural language examples drive the specification."
    },
    "answer": "C",
    "explanation": "Writing unit tests first and then the code is TDD. ATDD works from acceptance criteria and BDD from examples in business language, while continuous delivery is about releasing builds.",
    "id": 212
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "Before implementation starts, business representatives, developers and testers agree on acceptance criteria and derive acceptance tests from them. Which approach is this?",
    "options": {
      "A": "Regression testing, where unchanged functions are tested again after a modification.",
      "B": "Acceptance test-driven development (ATDD), where tests come from acceptance criteria before coding.",
      "C": "Test-driven development (TDD), where developers write unit tests before they write the code.",
      "D": "Exploratory testing, where learning, design and execution of tests take place simultaneously and without a prepared test script or charter."
    },
    "answer": "B",
    "explanation": "Deriving acceptance tests from acceptance criteria before implementation is ATDD. TDD works at unit level, exploratory testing has no up-front test derivation, and regression testing checks for side effects.",
    "id": 213
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "A team writes test cases as 'Given a registered customer, When she enters a wrong password three times, Then her account is locked' and tools turn them into automated tests. Which approach is this?",
    "options": {
      "A": "Test-driven development (TDD), which uses a unit testing framework to specify the internal logic and describe the internal logic of the code.",
      "B": "State transition testing, which uses a table of states and events to derive the tests.",
      "C": "Error guessing, which uses the experience of the tester to anticipate typical defects.",
      "D": "Behavior-driven development (BDD), which uses a simple natural-language format to define expected behavior."
    },
    "answer": "D",
    "explanation": "The Given/When/Then format is typical of BDD. TDD works with unit tests, state transition testing is a technique with tables of states, and error guessing relies on experience.",
    "id": 214
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "Which statement correctly compares TDD, ATDD and BDD?",
    "options": {
      "A": "The three are test-last approaches, and they differ in the tools used to run the finished tests.",
      "B": "The three are static testing techniques, and they differ in the review roles that take part.",
      "C": "All three are test-first approaches, and they differ in the level and language in which the tests are defined.",
      "D": "TDD is a test-first approach, while ATDD and BDD start testing after the product has been released and BDD is applied without automation tools."
    },
    "answer": "C",
    "explanation": "TDD, ATDD and BDD are test-first approaches that differ in level and notation. They are not test-last, post-release or static techniques.",
    "id": 215
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "Which of the following is a typical benefit of DevOps for testing?",
    "options": {
      "A": "Fast feedback on code quality from automated tests executed in a continuous integration pipeline.",
      "B": "Removal of the need for manual testing since the pipeline checks the product thoroughly and the product needs no review step.",
      "C": "Elimination of regression risk since changes are deployed in small steps to the customers.",
      "D": "Transfer of the test responsibility to the operations team after the release in production."
    },
    "answer": "A",
    "explanation": "A pipeline with automated tests gives fast feedback on quality. Manual testing remains useful, responsibility is shared rather than handed over, and regression risk is reduced, not eliminated.",
    "id": 216
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "Which of the following is a risk or challenge of DevOps for testing?",
    "options": {
      "A": "The CI/CD pipeline and the test automation require extra effort to set up and to maintain.",
      "B": "Automated tests cannot be used since the code changes several times a day.",
      "C": "Developers and operators no longer communicate, so test environments are hard to get and test teams have to maintain more tools.",
      "D": "Releases become less frequent, which gives testers too much time for each release."
    },
    "answer": "A",
    "explanation": "Building and maintaining the pipeline and test automation takes effort, which is a recognized challenge. DevOps increases collaboration and frequency, and automation is exactly what suits frequent change.",
    "id": 217
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "What does continuous integration (CI) mean in a DevOps context?",
    "options": {
      "A": "Testers collect the code changes during the iteration and test them together in the last week of the iteration, before the release.",
      "B": "Developers merge their code changes into a shared repository frequently, and each merge triggers a build and automated tests.",
      "C": "Business users collect feedback on a prototype and send it to the developers once a quarter.",
      "D": "Operations staff install each release on the production system in one step at night."
    },
    "answer": "B",
    "explanation": "CI means frequent merging with an automated build and tests on each change. The other options describe late integration, operations deployment and feedback cycles.",
    "id": 218
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "A team has a deployment pipeline in which every build that passes the automated tests is released into a staging environment ready for production. Which practice is this?",
    "options": {
      "A": "Retrospective, in which the team inspects its own process after the end of an iteration.",
      "B": "Waterfall, in which a sign-off for each phase is needed before the pipeline can start.",
      "C": "Continuous delivery, in which every successful build is made ready for release.",
      "D": "Maintenance testing, in which the product is retested after modification or migration."
    },
    "answer": "C",
    "explanation": "A pipeline that keeps every passing build ready for release is continuous delivery. The other options refer to a sequential model, a team meeting and a post-release activity.",
    "id": 219
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "Which statement describes the shift-left approach in testing?",
    "options": {
      "A": "Test activities are limited to the left half of the test suite to save time during execution.",
      "B": "Test activities are moved to the end of the life cycle, after delivery, in order to test with real customer data and production workloads.",
      "C": "Test activities are shifted from testers to developers and testers leave the project.",
      "D": "Test activities are carried out earlier in the life cycle, for example by reviewing specifications and writing tests before the code."
    },
    "answer": "D",
    "explanation": "Shift-left means testing earlier, using reviews, early test design and automation in CI. It does not delay testing, remove testers or cut a suite in half.",
    "id": 220
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "Which of the following is an example of a shift-left practice?",
    "options": {
      "A": "Reviewing the requirements specification and defining acceptance tests before development begins.",
      "B": "Running the performance tests on the production system after the final release.",
      "C": "Collecting customer complaints and analyzing them in the next release cycle.",
      "D": "Waiting for the system test results before starting to write the test plan."
    },
    "answer": "A",
    "explanation": "Reviewing requirements and defining acceptance tests early moves quality activities forward. Waiting for results, testing in production and analyzing complaints are late activities.",
    "id": 221
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "A manager objects that shift-left will cost more at the start of the project. What does the syllabus say?",
    "options": {
      "A": "Shift-left raises the total cost in every project because it increases the number of defects.",
      "B": "Shift-left may bring extra training, effort or cost early on, but it is expected to save effort and cost later.",
      "C": "Shift-left is useful in Waterfall projects where later phases have no testing.",
      "D": "Shift-left brings no extra cost, but it also does not influence the later defect costs and the cost levels remain the same later."
    },
    "answer": "B",
    "explanation": "Early activities can require additional effort, which is expected to be repaid by savings later. The claims of zero cost, higher total cost in each case or limits to Waterfall are not supported.",
    "id": 222
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "An Agile team meets at the end of an iteration to discuss what went well, what did not and what to change next time. What is this meeting called?",
    "options": {
      "A": "A walkthrough, which lets the author explain a work product to the participants.",
      "B": "A sprint planning meeting, which defines the contents of the next iteration backlog.",
      "C": "A test completion meeting, which presents the defect metrics to the steering committee.",
      "D": "A retrospective, which helps the team to improve its process and its way of working."
    },
    "answer": "D",
    "explanation": "A retrospective looks back at what worked and what to improve. Planning looks forward, a completion meeting reports metrics, and a walkthrough is a review type.",
    "id": 223
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "Which benefit of retrospectives is relevant to testing?",
    "options": {
      "A": "They provide the required test data for the next test cycle based on discussions with users and a record of the interviews that were made.",
      "B": "They replace the test completion report because they list the defects found during testing.",
      "C": "They can improve the test process, for example by finding the causes of late defects and agreeing on actions.",
      "D": "They reduce the number of testers because the team learns to work without a test process."
    },
    "answer": "C",
    "explanation": "Retrospectives help to improve test effectiveness and efficiency and to find causes of problems. They are not a replacement for reports, a data source or a staffing tool.",
    "id": 224
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "Which of the following is an expected outcome of a good retrospective?",
    "options": {
      "A": "A full list of defects with their severity that replaces the defect tracking tool of the team.",
      "B": "A short list of agreed actions that are tracked and checked at later retrospectives.",
      "C": "A final decision about the release date that overrules the product owner and the stakeholders.",
      "D": "A signed certificate that the iteration meets the requirements of the test standard."
    },
    "answer": "B",
    "explanation": "A retrospective produces concrete improvement actions that are followed up. It neither sets release dates nor replaces defect tools nor certifies standards.",
    "id": 225
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "A team has a regression suite of 1,600 manual tests that takes 40 hours, and it now releases every two weeks. Which approach best supports this life cycle?",
    "options": {
      "A": "Moving the regression tests to the acceptance level so that the users run them.",
      "B": "Executing the full manual regression suite once at the end of the year to save effort and test it after the yearly audit has ended.",
      "C": "Skipping regression testing since each release contains small changes.",
      "D": "Automating the regression tests and running them in a CI/CD pipeline for fast feedback on each change."
    },
    "answer": "D",
    "explanation": "Frequent releases demand fast repeatable regression checks, which automation in a pipeline offers. Annual testing, skipping regression and handing it to users do not manage the risk.",
    "id": 226
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "What is a typical impact of choosing an Agile life cycle on test documentation?",
    "options": {
      "A": "Lightweight documentation is common, and shared understanding and conversation replace some written details.",
      "B": "No tests are specified because testing is replaced by code reviews of the developers.",
      "C": "Test documentation is written by external auditors who join the project after the release and the testers only create a summary report.",
      "D": "Complete test documentation is created before the first iteration and is not changed later."
    },
    "answer": "A",
    "explanation": "Agile teams keep documentation lean and use conversation and working software. They still test, and they do not rely on one-off complete documents or external auditors.",
    "id": 227
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "In a Scrum project, how long is a typical iteration (sprint)?",
    "options": {
      "A": "A single day, since each day produces a release candidate for the customer.",
      "B": "A variable period, ending when every defect of the product has been corrected.",
      "C": "A fixed period, commonly one to four weeks, after which a potentially releasable increment exists.",
      "D": "A period of six to twelve months, matching the length of a typical Waterfall phase and has no regard for a potentially releasable increment."
    },
    "answer": "C",
    "explanation": "Sprints are time-boxed, usually one to four weeks, and deliver an increment. They are not open-ended or as long as a Waterfall phase, and a single day would be unusually short.",
    "id": 228
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "In a Scrum sprint, which testing-related activity is a team member typically expected to perform every day?",
    "options": {
      "A": "Collaborating with the developers, testing completed work items and attending the daily Scrum.",
      "B": "Auditing the sprint backlog to approve or reject stories for the product owner and the Scrum master decides which are accepted.",
      "C": "Writing the complete test plan for the next release before the sprint ends.",
      "D": "Waiting until the end of the sprint to test the stories in a block."
    },
    "answer": "A",
    "explanation": "In Agile, testing is continuous and collaborative within the sprint. Delaying all testing, writing a full plan or auditing the backlog are not daily tester activities.",
    "id": 229
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "A project is organized with a fixed sequence of requirements, design, implementation, testing and maintenance phases, each completed before the next starts. What is a typical problem for testing?",
    "options": {
      "A": "Changes of the requirements are handled continuously, so the test cases are often out of date.",
      "B": "Testers are involved too early and slow down the analysts during the requirements phase.",
      "C": "Working software exists in the first week, which leaves no time for test design.",
      "D": "Defects from the early phases are found late, when they are expensive to correct."
    },
    "answer": "D",
    "explanation": "In sequential models dynamic testing comes late, so early defects stay hidden and correcting them costs more. The other issues describe early involvement and continuous change, which are not features of this model.",
    "id": 230
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "What is a typical objective of component integration testing in the life cycle?",
    "options": {
      "A": "To verify that every statement inside a single component is executed by a test.",
      "B": "To find defects in the interfaces and the interaction between integrated components.",
      "C": "To demonstrate that the environment can be recovered after a data center failure and restored from a backup copy.",
      "D": "To confirm that the business users accept the product for operational use."
    },
    "answer": "B",
    "explanation": "Component integration testing focuses on interfaces and interactions between components. Business acceptance, statement-level checks of one component and disaster recovery belong to other test levels or types.",
    "id": 231
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "A tester joins a Kanban team. What is a typical consequence for testing compared with a Scrum team?",
    "options": {
      "A": "Testing is replaced by a sprint review in which stakeholders test each increment.",
      "B": "Testing is the same as in Waterfall, with a test phase of fixed length before delivery.",
      "C": "Testing is continuous with items flowing through the board, and there is no fixed iteration end to plan against.",
      "D": "Testing takes place after the product has been released since Kanban has no development phase."
    },
    "answer": "C",
    "explanation": "In Kanban work items flow continuously and work in progress is limited, so testing is part of the flow. It is neither post-release nor replaced by a review, nor like a Waterfall test phase.",
    "id": 232
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "Which statement about the relation between the test process and the chosen software development life cycle is correct?",
    "options": {
      "A": "The life cycle has no influence, so the test process is identical in each project and model.",
      "B": "The life cycle decides that testing is performed by a separate team after the final delivery of the product to the customers in each release.",
      "C": "The test activities and their timing are adapted to the life cycle, but the fundamental test activities are still needed.",
      "D": "The fundamental test activities are removed in Agile and are replaced by user feedback."
    },
    "answer": "C",
    "explanation": "The life cycle influences how and when test activities occur, but analysis, design, execution and the like are still needed. They are not dropped in Agile, and the process is not identical in every model.",
    "id": 233
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "A developer practicing TDD says, 'I watch the test fail first.' What is the purpose of this step?",
    "options": {
      "A": "To confirm that the test can detect missing behavior, so that a later pass is meaningful.",
      "B": "To measure the execution time of the code that has not yet been written.",
      "C": "To satisfy the reviewers, who require at least one failed test for each work item and to demonstrate that tests exist.",
      "D": "To prove that the compiler is defective and needs to be replaced by the vendor."
    },
    "answer": "A",
    "explanation": "A test that fails before the code exists shows the test can detect the missing behavior, so its later pass has meaning. It says nothing about compilers or timing, and no review rule demands failures.",
    "id": 234
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "Which role takes part in the 'three amigos' conversation used in ATDD and BDD?",
    "options": {
      "A": "A project sponsor, an auditor and a lawyer who approve the story budget.",
      "B": "A business representative, a developer and a tester who clarify a story before implementation.",
      "C": "A tester, a tester and a tester who write the test cases of the story alone.",
      "D": "A manager, a release engineer and a support agent who review the production incidents and a lawyer who review the incidents."
    },
    "answer": "B",
    "explanation": "Three amigos brings the business, development and testing perspectives together for a story. The other groups do not match the collaborative role of the three perspectives.",
    "id": 235
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "In a DevOps environment, a defect is found after release through production monitoring. How does DevOps normally support the response?",
    "options": {
      "A": "The fix skips the regression testing in the pipeline so that customers receive it as soon as the developer has finished it.",
      "B": "The fix is documented in the retrospective and not developed until a customer calls.",
      "C": "The fix is held until the next annual major release and handled by a separate team.",
      "D": "Small changes can be fixed and redeployed quickly through the automated pipeline, with regression tests running again."
    },
    "answer": "D",
    "explanation": "DevOps pipelines allow quick, tested fixes and redeployment. Delaying for a year, skipping tests or waiting for a customer call is not how the approach responds.",
    "id": 236
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "How does the whole-team approach in Agile affect quality responsibility?",
    "options": {
      "A": "Quality is the responsibility of the product owner, who tests every story before the sprint review and the Scrum master approves the result.",
      "B": "Quality is the responsibility of the testers, who are the members authorized to find defects.",
      "C": "Quality is the responsibility of the Scrum master, who checks the code for each commit.",
      "D": "Quality is a shared responsibility of everybody on the team, and testers help others to improve their testing."
    },
    "answer": "D",
    "explanation": "In Agile, the team collectively owns quality and testers act as coaches and specialists. Assigning it to one role, such as testers, owner or Scrum master, contradicts that.",
    "id": 237
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "A team lead wants to reduce the cost of defects. Which life cycle practice contributes most directly?",
    "options": {
      "A": "Reducing the number of test levels so that fewer defects are reported in total.",
      "B": "Postponing test design until the code is stable, so that fewer test changes are needed when the requirements are corrected.",
      "C": "Finding defects early through reviews of requirements and early test design, so that they are corrected before coding.",
      "D": "Stopping retrospectives so that the team spends more time on test execution."
    },
    "answer": "C",
    "explanation": "Early defect detection lowers correction cost, which is what reviews and early test design do. Postponing design, removing levels and dropping retrospectives do the opposite or hide defects.",
    "id": 238
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "What is the main goal of testing in a continuous integration build?",
    "options": {
      "A": "To give the developers quick feedback on whether a recent change broke existing behavior.",
      "B": "To verify the legal compliance of the product in the target market.",
      "C": "To replace the acceptance test with a short check that the business users approve and to reduce the time for releases.",
      "D": "To measure how many users the production system can serve at the same time."
    },
    "answer": "A",
    "explanation": "Fast feedback after every change is the purpose of the CI build tests. Acceptance sign-off, large-scale load measurement and legal compliance are separate activities.",
    "id": 239
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "A project uses a spiral model with several rounds of risk analysis and prototyping. How do typical test activities fit?",
    "options": {
      "A": "Testing is not needed in early rounds, since a prototype is by definition a throwaway sketch.",
      "B": "Testing is repeated in each round, with early rounds checking prototypes and later ones the more complete product.",
      "C": "Testing is limited to the first round, because later rounds repeat earlier work.",
      "D": "Testing happens once after the final round, when the product is complete and the risk is gone."
    },
    "answer": "B",
    "explanation": "Iterative models like the spiral model test in each round. A single final test, skipping early rounds or stopping after the first round miss the risk feedback the model is built for.",
    "id": 240
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "What does 'testers adapt to the life cycle' mean for a team switching from Waterfall to Scrum?",
    "options": {
      "A": "Testers hand every defect to the Scrum master, who decides which of them to correct.",
      "B": "Testers stop designing tests and run the exploratory sessions they are asked to run.",
      "C": "Testers work in short cycles with the developers, test increments continuously and rely on automation for regression.",
      "D": "Testers keep a separate test phase after the sprint and refuse to join the daily meetings and the planning sessions of the team."
    },
    "answer": "C",
    "explanation": "Scrum calls for short cycles, close collaboration and automated regression. A separate phase, escalation to the Scrum master and dropping test design do not fit.",
    "id": 241
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "A product owner asks why testers attend the story refinement sessions. What is the best reply?",
    "options": {
      "A": "They decide which stories are removed from the backlog if the stories contain defects or lack acceptance criteria.",
      "B": "They help to make stories testable and to detect ambiguities in acceptance criteria before development starts.",
      "C": "They approve the budget of each story because they know the cost of the testing work.",
      "D": "They write the code of the stories to speed up development during the sprint."
    },
    "answer": "B",
    "explanation": "Testers add value in refinement by improving testability and clarifying acceptance criteria early. Budget approval, coding and backlog removal are not their role there.",
    "id": 242
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "A team measures how long it takes from a code commit to receiving test results. Which DevOps benefit is the team tracking?",
    "options": {
      "A": "Large documentation, since longer times produce more complete test reports for auditors.",
      "B": "Higher manual effort, since delayed results give testers more manual test time.",
      "C": "Lower deployment frequency, since delayed results reduce the number of releases.",
      "D": "Fast feedback, since shorter times let developers correct problems while the change is still fresh in mind."
    },
    "answer": "D",
    "explanation": "Short feedback loops are a core DevOps benefit. Documentation volume, fewer deployments and more manual effort are not goals of the practice.",
    "id": 243
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "Which of the following test levels is most relevant to a developer in a TDD cycle?",
    "options": {
      "A": "Component (unit) testing, since TDD works with automated tests on small pieces of code.",
      "B": "Operational testing, since TDD checks that the production system can be backed up.",
      "C": "Acceptance testing, since TDD works with tests defined by the end users in the field and tested by external users.",
      "D": "System integration testing, since TDD focuses on interfaces to external systems."
    },
    "answer": "A",
    "explanation": "TDD works at component or unit level, with small automated tests that drive the code. The other levels do not apply to the TDD cycle.",
    "id": 244
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "A company moves from yearly releases to weekly releases. What does this change mean for test planning?",
    "options": {
      "A": "Test planning becomes unnecessary because each release contains a few changes.",
      "B": "Test planning moves to the operations team, which tests the changes on the live system.",
      "C": "Test planning has to be done within shorter cycles and rely on automation, risk-based selection and early feedback.",
      "D": "Test planning stays the same, as test cases from the yearly release can be reused without change."
    },
    "answer": "C",
    "explanation": "Weekly releases need compact plans, automation and risk-based focus. Planning remains necessary, cannot be unchanged, and should not become testing on the live system.",
    "id": 245
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "A Scrum team finishes a sprint and the product owner and stakeholders inspect the working increment. Which test-related benefit does this give?",
    "options": {
      "A": "A replacement for component testing, since the stakeholders have now exercised the product themselves and a way to cut the integration effort.",
      "B": "Proof that the product contains no remaining defects, so later sprints can drop regression testing.",
      "C": "A final count of defects that the team uses as the exit criterion for the whole project.",
      "D": "Early feedback on whether the delivered functionality meets the business need, so the next sprint can be adjusted."
    },
    "answer": "D",
    "explanation": "Inspecting each increment gives feedback that steers later work. It proves nothing about the absence of defects, does not replace lower-level testing and is not a project exit criterion.",
    "id": 246
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "A Kanban board shows that the 'In test' column has reached its work-in-progress limit of four items. What should the team do?",
    "options": {
      "A": "Finish testing items in progress, or help in testing, before pulling new items into the column.",
      "B": "Raise the limit to eight items so that developers can keep delivering without waiting and ignore the queue of waiting items.",
      "C": "Stop development for the rest of the month until a test manager approves the board.",
      "D": "Mark the oldest items as passed so that the column is below its limit again."
    },
    "answer": "A",
    "explanation": "A work-in-progress limit signals a bottleneck, and the team swarms on testing before pulling new work. Raising the limit or marking items as passed hides the problem, and stopping for a month is excessive.",
    "id": 247
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "In an Agile team, which statement about the independence of testing is realistic?",
    "options": {
      "A": "Testers have the same independence as external auditors because they attend the daily Scrum.",
      "B": "Testers work inside the team and collaborate with developers, so independence is lower than in a separate test team.",
      "C": "Testers work in a separate organization with little contact to developers during the iteration.",
      "D": "Testers are replaced by the product owner who has the highest independence of the whole team."
    },
    "answer": "B",
    "explanation": "Agile testers are embedded in the team, which lowers independence but improves collaboration. A separate organization or an auditor-level independence does not describe that setup.",
    "id": 248
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "A team adds an automated security scan and unit tests to its pipeline so that each commit is checked within ten minutes. Which approach is it applying?",
    "options": {
      "A": "Shift-left supported by continuous integration, since checks occur early and at every change.",
      "B": "Exploratory testing, since the checks have no predefined expected results.",
      "C": "Maintenance testing, since the checks occur after the product was retired from use and then updated with fixes to the code.",
      "D": "Acceptance testing, since the checks are performed by the end users in the field."
    },
    "answer": "A",
    "explanation": "Early automated checks on each commit are shift-left combined with CI. Maintenance testing, user acceptance and exploratory testing are different practices.",
    "id": 249
  },
  {
    "domain": "ch2_sdlc_ansaetze",
    "question": "A tester in a project that uses the V-model prepares system test cases while the requirements specification is being finalized. What is the benefit?",
    "options": {
      "A": "The developers can skip component testing, since system tests will cover the same objectives and the same test environments are shared.",
      "B": "The requirements can be dropped, since the test cases now act as the only specification.",
      "C": "Ambiguities and gaps in the requirements are found early because designing tests forces a careful reading.",
      "D": "The system tests can be executed immediately, since no software is needed to run them."
    },
    "answer": "C",
    "explanation": "Designing tests early exposes problems in the test basis before they spread into code. Execution still needs software, the requirements remain, and test levels have different objectives.",
    "id": 250
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "A developer tests a currency-rounding class on her laptop. The database layer is replaced by a stub, and no other module is started. Which test level is this?",
    "options": {
      "A": "System testing, because the rounding function belongs to the finished product",
      "B": "Component integration testing, because a stub stands in for the database layer",
      "C": "Component testing, because the class is checked in isolation with simulated dependencies",
      "D": "Acceptance testing, because the developer confirms the class does what she intended"
    },
    "answer": "C",
    "explanation": "Checking one class in isolation with a stub is component testing. Integration testing needs real interaction between components, and system or acceptance testing look at the whole product.",
    "id": 251
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "An order service and a payment service were each tested alone. The team now sends orders through the real REST interface to see whether data arrives correctly. Which level fits?",
    "options": {
      "A": "User acceptance testing, which targets fitness for the business processes of users",
      "B": "Component testing, which targets each service on its own with simulated partners",
      "C": "Component integration testing, because it targets interfaces between components",
      "D": "System integration testing, which targets interfaces to external third-party systems"
    },
    "answer": "C",
    "explanation": "Both services belong to the same system, so checking the interface between them is component integration testing. System integration would involve outside systems, and component testing isolates a single part.",
    "id": 252
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "A tester runs a complete purchase from product search to confirmation email on an environment that mirrors production. Which test level is being performed?",
    "options": {
      "A": "System testing, because end-to-end behavior of the whole product is evaluated",
      "B": "Component integration testing, because several modules cooperate during the purchase",
      "C": "Acceptance testing, because a purchase is a typical business process",
      "D": "System integration testing, because an email server is involved in the flow"
    },
    "answer": "A",
    "explanation": "An end-to-end task across the complete product in a production-like environment is system testing. Acceptance testing asks whether users accept it, which is a different objective.",
    "id": 253
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "A banking app calls an external credit-scoring service run by another company. The team now checks requests, responses and timeouts of that connection. Which level is this?",
    "options": {
      "A": "Operational acceptance testing, because the service is run in production",
      "B": "Component integration testing, because requests and responses are exchanged between parts",
      "C": "System testing, because the complete banking app is exercised from the user view",
      "D": "System integration testing, because the system interacts with an external service"
    },
    "answer": "D",
    "explanation": "Interfaces between the system under test and other systems or external services belong to system integration testing. Component integration covers parts inside the same system.",
    "id": 254
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Clerks at a company run the month-end payroll workflow in a staging environment to decide whether the new software supports their daily work. This is an example of:",
    "options": {
      "A": "User acceptance testing, which checks suitability for real business use",
      "B": "Operational acceptance testing, which checks backup and restore procedures",
      "C": "Beta testing, which collects feedback at the sites of external customers",
      "D": "Contractual acceptance testing, which checks criteria written into the contract"
    },
    "answer": "A",
    "explanation": "Business users validating that the workflow fits their needs is user acceptance testing. Operational acceptance concerns administrators and operations, and beta testing takes place at customer sites.",
    "id": 255
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Before go-live, administrators practice restoring the database from backup and verify the disaster recovery runbook. Which type of acceptance testing is this?",
    "options": {
      "A": "Alpha testing, which covers feedback from internal staff outside the project",
      "B": "Operational acceptance testing, which covers backup and maintenance tasks",
      "C": "Regulatory acceptance testing, which covers compliance with laws and standards",
      "D": "User acceptance testing, which covers the business workflows of end users"
    },
    "answer": "B",
    "explanation": "Backup, restore and disaster recovery are classic operational acceptance topics. User acceptance deals with business workflows.",
    "id": 256
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "A supplier delivers a custom billing system. The contract lists 25 criteria the customer will check before paying the final invoice. Which test is described?",
    "options": {
      "A": "Alpha testing, performed by staff of the supplier outside the project team",
      "B": "Regulatory acceptance testing, performed against criteria set by an authority",
      "C": "Contractual acceptance testing, run against criteria agreed in the contract",
      "D": "System testing, performed by the supplier before the delivery to the customer"
    },
    "answer": "C",
    "explanation": "Criteria negotiated in a contract define contractual acceptance testing. Regulatory acceptance relates to laws and standards instead of contract clauses.",
    "id": 257
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Software for an insulin pump must demonstrate compliance with a national medical device standard before release. Which acceptance form applies?",
    "options": {
      "A": "Beta testing, because patients report problems from their own homes",
      "B": "Operational acceptance testing, because the pump is used in a care setting",
      "C": "Regulatory acceptance testing, because compliance with a standard must be shown",
      "D": "Contractual acceptance testing, because the standard is part of a purchase deal"
    },
    "answer": "C",
    "explanation": "Demonstrating compliance with laws, regulations or standards is regulatory acceptance testing.",
    "id": 258
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "A game studio releases a preview to several hundred volunteer players, who run it on their own computers and report crashes. This is:",
    "options": {
      "A": "Alpha testing, because volunteers test before the official release",
      "B": "Component integration testing, because many machines interact with a server",
      "C": "Beta testing, because it happens at the users' own sites",
      "D": "Contractual acceptance testing, because volunteers agreed to the terms of use"
    },
    "answer": "C",
    "explanation": "Beta testing is carried out by potential or existing customers at their own locations. Alpha testing takes place at the developing organization's site.",
    "id": 259
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Employees of the vendor who are not on the development team try a new product in the vendor's own lab before outside customers see it. Which term fits?",
    "options": {
      "A": "Operational acceptance testing, because the lab resembles the production setup",
      "B": "Beta testing, because the employees are potential users of the product",
      "C": "Regulatory acceptance testing, because the vendor audits its own release",
      "D": "Alpha testing, because it is done at the developing organization's site"
    },
    "answer": "D",
    "explanation": "Alpha testing is done at the developer's site by people outside the development team, before beta testing at customer locations.",
    "id": 260
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Which work product is a typical test basis for component testing?",
    "options": {
      "A": "Detailed design documents and the code of the component",
      "B": "Installation procedures prepared for the operations department",
      "C": "Business processes and user requirements of the organization",
      "D": "Risk analysis reports covering the entire delivered product"
    },
    "answer": "A",
    "explanation": "Component testing relies on detailed design, code and data models. Business processes and installation procedures are more typical for acceptance testing.",
    "id": 261
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "During component integration testing, one component sends a distance in miles while the receiving component expects kilometers. This is an example of a typical defect of which kind?",
    "options": {
      "A": "Incorrect calculation inside one method of a single component",
      "B": "A workflow that does not match what the business users requested",
      "C": "Failure of the system to run in the intended production environment",
      "D": "Wrong assumptions about the meaning or units of data on an interface"
    },
    "answer": "D",
    "explanation": "Mismatched units across an interface are typical component integration defects. A calculation error inside one method would show up in component testing.",
    "id": 262
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "A team integrates all components at once and runs the first test. Many failures occur and nobody can tell which component is responsible. Which drawback of the approach is shown?",
    "options": {
      "A": "Big-bang integration makes it hard to isolate the cause of a failure",
      "B": "Bottom-up integration delays the first end-to-end test for the user",
      "C": "Top-down integration needs drivers that the team has not yet written",
      "D": "Incremental integration raises the number of defects present in components"
    },
    "answer": "A",
    "explanation": "With big-bang integration all parts are combined at once, so failures are difficult to attribute. Incremental approaches add parts step by step to localize problems.",
    "id": 263
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Which statement about test levels is correct?",
    "options": {
      "A": "Test levels are performed in a fixed sequence in every software lifecycle model",
      "B": "A level is defined by the person who runs it and not by its objectives",
      "C": "Each level has its own test basis, objectives, test objects and defects",
      "D": "The test levels share the same test basis and differ in the tools used"
    },
    "answer": "C",
    "explanation": "Levels are groups of test activities with specific objectives, test basis, test objects and typical defects. They need not occur in a fixed order, for example in iterative development.",
    "id": 264
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Which of the following is an example of functional testing?",
    "options": {
      "A": "Checking that the discount page is readable on a small phone screen",
      "B": "Checking that a 10 percent discount applies to orders above 100 euros",
      "C": "Scanning the discount page for vulnerabilities to script injection",
      "D": "Measuring how long the discount page takes to load with 500 visitors"
    },
    "answer": "B",
    "explanation": "Functional testing evaluates what the system should do, such as correct discount calculation. The other examples concern performance, compatibility or usability, and security.",
    "id": 265
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "A tester measures response times of a search page while 800 simulated users are online. Which type of testing is this?",
    "options": {
      "A": "Non-functional testing of performance efficiency",
      "B": "Confirmation testing of a recently repaired defect",
      "C": "Functional testing of the search algorithm",
      "D": "White-box testing of the search page code structure"
    },
    "answer": "A",
    "explanation": "Response time under load is a performance efficiency characteristic, which belongs to non-functional testing.",
    "id": 266
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "A team invites ten people to complete typical tasks in a prototype while observers note where they hesitate. Which test type is this?",
    "options": {
      "A": "Functional testing, specifically decision table testing",
      "B": "Non-functional testing, specifically usability testing",
      "C": "White-box testing, specifically branch coverage measurement",
      "D": "Regression testing, specifically a selection of previously passed tests"
    },
    "answer": "B",
    "explanation": "Observing how easily users complete tasks evaluates usability, a non-functional characteristic.",
    "id": 267
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Which description best fits black-box testing?",
    "options": {
      "A": "Tests are derived from the code structure, such as branches and statements",
      "B": "Tests are derived from the defects found during earlier test cycles",
      "C": "Tests are derived from the skills and past experiences of the tester",
      "D": "Tests are derived from specified behavior without the internal structure"
    },
    "answer": "D",
    "explanation": "Black-box, or specification-based, testing derives tests from requirements, models or user stories. Using code structure describes white-box testing.",
    "id": 268
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "A tester designs tests to exercise every branch of a pricing method after reading its source code. Which test type is used?",
    "options": {
      "A": "White-box testing, because tests are based on the internal structure",
      "B": "Black-box testing, because the pricing method is checked through its inputs",
      "C": "Non-functional testing, because the method is checked for efficiency",
      "D": "Confirmation testing, because the branches are exercised for the second time"
    },
    "answer": "A",
    "explanation": "Deriving tests from code structure such as branches is white-box testing.",
    "id": 269
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "A defect in the shipping fee calculation was fixed. The tester repeats the exact steps that failed earlier and now sees the correct fee. Which activity was performed?",
    "options": {
      "A": "Smoke testing, which checks that the build is stable enough to continue",
      "B": "Regression testing, which checks that nothing else was broken by the fix",
      "C": "Exploratory testing, which checks unknown areas without prepared scripts",
      "D": "Confirmation testing, which checks that the original defect was removed"
    },
    "answer": "D",
    "explanation": "Repeating a failed test after a fix to confirm it now passes is confirmation testing. Regression testing looks at other, previously working behavior.",
    "id": 270
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "After the shipping fee fix, a tester runs 150 previously passing tests for checkout, invoicing and returns. Which activity is this?",
    "options": {
      "A": "Static testing, which verifies work products without executing code",
      "B": "Confirmation testing, which verifies the fix of one reported defect",
      "C": "Acceptance testing, which verifies readiness for operational use",
      "D": "Regression testing, which looks for side effects of a change"
    },
    "answer": "D",
    "explanation": "Re-running existing tests to detect unintended side effects of a change is regression testing.",
    "id": 271
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Which statement about test types and test levels is correct?",
    "options": {
      "A": "White-box tests belong to component testing and cannot be done at system level",
      "B": "Functional, non-functional, black-box and white-box tests can occur at every level",
      "C": "Non-functional tests belong to system testing and cannot be done at component level",
      "D": "Black-box tests belong to acceptance testing and cannot be done at component level"
    },
    "answer": "B",
    "explanation": "Test types are not tied to one level. For example, performance can be checked at component level and structural coverage can be measured at system level.",
    "id": 272
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Why are regression test suites good candidates for test automation?",
    "options": {
      "A": "They replace the need for confirmation testing after each defect fix",
      "B": "They contain tests that find new defects in untested functions at every run",
      "C": "They need little maintenance because they stay valid when the product changes",
      "D": "They are run repeatedly and their content changes slowly between runs"
    },
    "answer": "D",
    "explanation": "Regression tests are executed many times with a fairly stable content, so automation pays back. They still need maintenance, and confirmation testing remains separate.",
    "id": 273
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "In top-down component integration, the top-level component is available but lower-level components are missing. What helps the team test?",
    "options": {
      "A": "Drivers that call the missing lower-level components from above",
      "B": "Stubs that stand in for the missing lower-level components",
      "C": "Regression suites that replace the missing lower-level components",
      "D": "Beta testers who use the lower-level components in the field"
    },
    "answer": "B",
    "explanation": "Top-down integration starts with the top component and replaces missing called components by stubs. Bottom-up integration uses drivers to call lower components.",
    "id": 274
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "In bottom-up integration, low-level components are ready but the calling components are not. Which test aid is typically needed?",
    "options": {
      "A": "Alpha testers who replace the missing calling components",
      "B": "Drivers that call the available low-level components",
      "C": "Stubs that return fixed values for the missing calling components",
      "D": "Acceptance criteria that replace the missing calling components"
    },
    "answer": "B",
    "explanation": "Drivers invoke the component under test when its callers do not exist yet. Stubs replace called components.",
    "id": 275
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Which of these is a typical objective of acceptance testing?",
    "options": {
      "A": "Confidence that the system fits its intended use and is ready for deployment",
      "B": "Finding failures caused by incorrect branches in individual methods",
      "C": "Verifying that every pair of components communicates through its interface",
      "D": "Measuring statement coverage achieved by the developers' unit tests"
    },
    "answer": "A",
    "explanation": "Acceptance testing validates readiness for deployment and use. Method-level and interface-level checks belong to lower levels.",
    "id": 276
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Unit tests pass for all modules, but the invoice total is wrong when modules run together. What does this show?",
    "options": {
      "A": "The unit tests were written incorrectly and should be replaced by system tests",
      "B": "Acceptance testing is the first level at which interaction defects can occur",
      "C": "Component testing is unnecessary when integration testing is planned",
      "D": "Each level has its own objectives, and unit tests miss interaction defects"
    },
    "answer": "D",
    "explanation": "Interaction defects appear only when components cooperate, which is why integration and system levels are needed on top of component tests.",
    "id": 277
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "What is recommended for the test environment used in system testing?",
    "options": {
      "A": "It should be the developers' own machines to speed up the repair of defects",
      "B": "It should be shared with end users who work on real customer data",
      "C": "It should be reduced to one component to keep the results simple",
      "D": "It should match the final production environment as closely as feasible"
    },
    "answer": "D",
    "explanation": "Defects caused by environment differences are found when system testing uses an environment close to production.",
    "id": 278
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Who typically performs component testing?",
    "options": {
      "A": "External auditors, who check the component against legal contracts",
      "B": "Operations staff, who check the component for backup and restore",
      "C": "Developers, who usually have access to the code and development setup",
      "D": "Business users, who check the component against their daily procedures"
    },
    "answer": "C",
    "explanation": "Component testing is usually done by the developer or a person close to the code, because it needs access to the test object and environment.",
    "id": 279
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "A tester reports that 45 of 60 planned features have at least one executed test. Which kind of coverage is described?",
    "options": {
      "A": "Requirement stability, the extent to which requirements have not changed",
      "B": "Statement coverage, the extent to which code lines have been executed",
      "C": "Functional coverage, the extent to which functions have been exercised",
      "D": "Branch coverage, the extent to which decision outcomes have been executed"
    },
    "answer": "C",
    "explanation": "Functional coverage measures how much of the specified functionality has been exercised. 45 of 60 gives 75 percent.",
    "id": 280
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Which of the following is a non-functional test type?",
    "options": {
      "A": "Boundary testing, which evaluates correct output at range edges",
      "B": "Walkthrough testing, which evaluates a work product with colleagues",
      "C": "Maintainability testing, which evaluates how easily software is modified",
      "D": "Confirmation testing, which evaluates whether a defect fix works"
    },
    "answer": "C",
    "explanation": "Maintainability is a quality characteristic, so testing it is non-functional. Confirmation and boundary testing check functional behavior.",
    "id": 281
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "A tester tries to log in using the text ' OR '1'='1 as a password. Which kind of testing does this attempt belong to?",
    "options": {
      "A": "Confirmation testing, a change-related test type about fixed defects",
      "B": "Usability testing, a non-functional test type about ease of learning",
      "C": "Component testing, a test level about isolated code units",
      "D": "Security testing, a non-functional test type"
    },
    "answer": "D",
    "explanation": "Trying to exploit a database injection weakness evaluates security, which is a non-functional characteristic.",
    "id": 282
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "A web shop is opened in four browsers and on three phone models to see whether it renders and works everywhere. Which characteristic is evaluated?",
    "options": {
      "A": "Reliability, a characteristic of failure-free operation over time",
      "B": "Compatibility, a non-functional characteristic",
      "C": "Maintainability, a characteristic of how easily code can be changed",
      "D": "Functional correctness, a characteristic of the specified behavior"
    },
    "answer": "B",
    "explanation": "Working across browsers and devices is compatibility testing, which is non-functional.",
    "id": 283
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Which defect is most typical for system testing?",
    "options": {
      "A": "A button color differs slightly from the design sketch",
      "B": "A developer misunderstood a naming rule for variables",
      "C": "A single loop in one method runs one time too",
      "D": "An end-to-end task fails because data flow between parts is wrong"
    },
    "answer": "D",
    "explanation": "System testing looks at end-to-end behavior, so incorrect control or data flow across the whole system is typical. A loop error in one method is more typical for component testing.",
    "id": 284
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Installation, uninstallation and upgrade procedures of a new release are tested by the operations team. Which test is this?",
    "options": {
      "A": "Component integration testing",
      "B": "Beta testing",
      "C": "User acceptance testing",
      "D": "Operational acceptance testing"
    },
    "answer": "D",
    "explanation": "Installing, uninstalling and upgrading are operational acceptance concerns carried out for the people who will run the system.",
    "id": 285
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "What is the difference between confirmation testing and regression testing?",
    "options": {
      "A": "Confirmation uses white-box techniques, while regression uses black-box techniques",
      "B": "Confirmation looks for side effects in other areas, while regression tests one fix",
      "C": "Confirmation is done by users, while regression is done by developers",
      "D": "Confirmation checks one fix, while regression checks other areas for side effects"
    },
    "answer": "D",
    "explanation": "Confirmation testing checks that the reported defect is gone. Regression testing checks that the change has not damaged unchanged parts.",
    "id": 286
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "A regression suite has 120 tests. Run by hand, each takes 6 minutes. An automated run of the whole suite takes 40 minutes. How many minutes are saved per run by automation?",
    "options": {
      "A": "680 hours, because the manual run takes 720 hours and the automated run takes 40",
      "B": "720 minutes, because the manual run time equals the saving",
      "C": "680 minutes, because the manual run takes 720 and the automated run takes 40",
      "D": "600 minutes, because the automated run replaces the manual run"
    },
    "answer": "C",
    "explanation": "Manual effort is 120 times 6, which equals 720 minutes. Subtracting 40 minutes for the automated run leaves a saving of 680 minutes per run.",
    "id": 287
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "In a Scrum project, which statement about testing and test levels is accurate?",
    "options": {
      "A": "Component testing is replaced by the sprint review in every iteration",
      "B": "Several test levels can run within one iteration for the same increment",
      "C": "Test levels are postponed until a final release phase after the last iteration",
      "D": "Just acceptance testing is possible because iterations are short"
    },
    "answer": "B",
    "explanation": "Iterative models do not need a sequential order of levels. Component, integration, system and acceptance activities can all take place inside an iteration.",
    "id": 288
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "What distinguishes system integration testing from component integration testing?",
    "options": {
      "A": "It concerns the behavior of one component when its neighbors are stubbed",
      "B": "It concerns interfaces between classes inside one single component",
      "C": "It concerns interfaces with other systems or external services",
      "D": "It concerns the suitability of the system for business users"
    },
    "answer": "C",
    "explanation": "System integration testing deals with interactions with other systems and external services, while component integration looks at interfaces between parts of the same system.",
    "id": 289
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Which test level typically makes use of mock objects, stubs and test harnesses most heavily?",
    "options": {
      "A": "Component testing, where components are isolated from their environment",
      "B": "Contractual acceptance testing, where a delivered product is checked by customers",
      "C": "Operational acceptance testing, where the full production setup is rehearsed",
      "D": "Beta testing, where the product is used at customer sites"
    },
    "answer": "A",
    "explanation": "Isolating a component requires replacing its collaborators, which is why stubs, mocks and harnesses are most common at component level.",
    "id": 290
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "A product owner asks the tester to prepare checks against the agreed business processes and user requirements. Which test level has these as its test basis?",
    "options": {
      "A": "Component integration testing",
      "B": "White-box testing",
      "C": "Acceptance testing",
      "D": "Component testing"
    },
    "answer": "C",
    "explanation": "Business processes and user requirements are typical test basis items for acceptance testing.",
    "id": 291
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Which item is a typical test basis for system testing?",
    "options": {
      "A": "Use cases, user stories and system requirements",
      "B": "Installation checklists for the production servers",
      "C": "Interface specifications between two neighboring modules",
      "D": "Source code and detailed class designs of a single module"
    },
    "answer": "A",
    "explanation": "System tests derive from requirements, use cases and stories describing the overall system behavior.",
    "id": 292
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Sequence diagrams and interface specifications are most typical as test basis for which level?",
    "options": {
      "A": "Component integration testing",
      "B": "Contractual acceptance testing",
      "C": "Component testing",
      "D": "Beta testing"
    },
    "answer": "A",
    "explanation": "Interaction between components is documented in sequence diagrams and interface specifications, which drive component integration tests.",
    "id": 293
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Which statement about functional testing is correct?",
    "options": {
      "A": "Functional tests can be derived using black-box techniques but not white-box techniques",
      "B": "Functional tests are derived from the code and not from the specification",
      "C": "Functional tests can be derived using both black-box and white-box techniques",
      "D": "Functional tests are limited to the acceptance level of testing"
    },
    "answer": "C",
    "explanation": "Functional testing concerns what the system does. Its tests may be designed from the specification or from the structure of the code.",
    "id": 294
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Why is beta testing useful for a mobile app in addition to internal testing?",
    "options": {
      "A": "It replaces the lower test levels and so shortens the schedule",
      "B": "Real users on varied devices expose problems the team cannot recreate",
      "C": "It proves the absence of defects after enough users have tried the app",
      "D": "It lets developers skip regression testing for later releases"
    },
    "answer": "B",
    "explanation": "Beta testing gives feedback from real environments. It does not replace other levels or prove absence of defects.",
    "id": 295
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Which quality characteristic is evaluated when testers kill a server process and check whether the system recovers and keeps working?",
    "options": {
      "A": "Usability, which includes learnability and error protection",
      "B": "Compatibility, which includes interoperability with other systems",
      "C": "Reliability, which includes recoverability and fault tolerance",
      "D": "Portability, which includes installability and adaptability"
    },
    "answer": "C",
    "explanation": "Recovery after a failure and continued operation are reliability aspects, so this is non-functional testing.",
    "id": 296
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "A company moves its application from one operating system to another and tests whether installation and operation work on the new platform. Which characteristic is evaluated?",
    "options": {
      "A": "Functional suitability, a characteristic of specified behavior",
      "B": "Portability, a non-functional characteristic",
      "C": "Performance efficiency, a characteristic of resource use and speed",
      "D": "Security, a characteristic of protection against attackers"
    },
    "answer": "B",
    "explanation": "Moving software between platforms relates to portability, such as installability and adaptability.",
    "id": 297
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Which of these actions is most likely a regression test?",
    "options": {
      "A": "Running the saved checkout tests after the tax library was upgraded",
      "B": "Exploring the new reporting screen for the first time without a script",
      "C": "Reviewing the requirements document together with the product owner",
      "D": "Repeating one failed login test after the login defect was repaired"
    },
    "answer": "A",
    "explanation": "Re-running existing tests after a change elsewhere checks for unintended side effects. Repeating the one failed test would be confirmation testing.",
    "id": 298
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "A defect cannot be reproduced by repeating the original failing steps because the screen layout changed. What may the tester do for confirmation testing?",
    "options": {
      "A": "Create new tests covering the corrected behavior in the new layout",
      "B": "Skip confirmation testing because the layout has changed",
      "C": "Ask the developer to confirm the fix by reading the code",
      "D": "Run the regression suite alone and consider the defect closed"
    },
    "answer": "A",
    "explanation": "Confirmation testing may use the original steps or new tests that check the fixed behavior, depending on what changed.",
    "id": 299
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "In which situation can acceptance testing occur before system testing?",
    "options": {
      "A": "When an off-the-shelf product is accepted at installation time",
      "B": "When the product has no requirements and testers rely on opinion",
      "C": "When the contract forbids another test level from being performed",
      "D": "When the project uses a sequential model without iterations"
    },
    "answer": "A",
    "explanation": "Acceptance does not have to be the final level. For example, off-the-shelf software may be accepted on installation, and a small enhancement may be accepted before system testing.",
    "id": 300
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "A test leader wants fast feedback on a change to a single rounding rule. Which level gives the quickest feedback with the least effort?",
    "options": {
      "A": "Beta testing, where outside users need to receive a new build",
      "B": "Component testing, where small units run quickly in isolation",
      "C": "Operational acceptance testing, where the full production setup is needed",
      "D": "System testing, where the whole product needs to be installed first"
    },
    "answer": "B",
    "explanation": "Small isolated tests are quick to run and cheap to repair, which is why component tests give the fastest feedback about a local change.",
    "id": 301
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Which list shows the test levels in the order in which they are named in the CTFL syllabus?",
    "options": {
      "A": "Component, component integration, system, system integration, acceptance",
      "B": "System, component, acceptance, component integration, system integration",
      "C": "Component integration, component, system, acceptance, system integration",
      "D": "Component, system, component integration, acceptance, system integration"
    },
    "answer": "A",
    "explanation": "The syllabus lists component, component integration, system, system integration and acceptance testing as test levels.",
    "id": 302
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Which defect type is typical for acceptance testing?",
    "options": {
      "A": "Two modules disagree about the encoding of an exchanged field",
      "B": "A variable is not initialized before use in a method",
      "C": "System workflows do not meet the business needs of the users",
      "D": "A stub returns a different value than the real component"
    },
    "answer": "C",
    "explanation": "Workflows that miss business or user requirements are typical acceptance defects. The other examples belong to component or integration levels.",
    "id": 303
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "A test manager reads: 'The system shall process 2,000 transactions per minute with an average response of under 2 seconds.' Which type of tests does this requirement call for?",
    "options": {
      "A": "Functional tests of transaction correctness at statement level",
      "B": "Confirmation tests of previously failed transactions",
      "C": "Static tests of the transaction source code",
      "D": "Non-functional tests of performance efficiency"
    },
    "answer": "D",
    "explanation": "A throughput and response time requirement is a performance efficiency attribute, evaluated by non-functional testing.",
    "id": 304
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Which statement about regression testing is correct?",
    "options": {
      "A": "It is performed to check that a reported defect was repaired successfully",
      "B": "It applies at all test levels and uses impact analysis to select tests",
      "C": "It is replaced by confirmation testing when the suite becomes large",
      "D": "It is performed at system level after the final defect has been fixed"
    },
    "answer": "B",
    "explanation": "Regression testing can take place at every level, and impact analysis helps decide which tests need re-running after a change.",
    "id": 305
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Which test type evaluates how well the software works for people with visual impairments?",
    "options": {
      "A": "Confirmation testing of the font selection defect fixed in the last release",
      "B": "Usability testing, which is non-functional, with accessibility included",
      "C": "White-box testing of the error handling routines",
      "D": "Functional testing of the database access layer"
    },
    "answer": "B",
    "explanation": "Accessibility is part of usability in the quality model, so it is evaluated through non-functional testing.",
    "id": 306
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "A tester wants to verify that the application calculates a mortgage payment correctly for given inputs. Which quality characteristic is addressed?",
    "options": {
      "A": "Maintainability, concerning how easily the code can be changed",
      "B": "Functional suitability, meaning correctness of the specified behavior",
      "C": "Portability, concerning installation on other platforms",
      "D": "Performance efficiency, concerning response time and resource use"
    },
    "answer": "B",
    "explanation": "Correct calculation of results is a functional characteristic, evaluated by functional testing.",
    "id": 307
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "A bank wants confidence that its payments system works with the central bank's clearing service. A tester sends sample transfers to the clearing service's test endpoint. Which level is this?",
    "options": {
      "A": "Beta testing",
      "B": "Component integration testing",
      "C": "Regression testing",
      "D": "System integration testing"
    },
    "answer": "D",
    "explanation": "Checking an interface with an external clearing service is system integration testing. Regression testing is a test type, not a level.",
    "id": 308
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Which pair correctly names a test level and a typical test object?",
    "options": {
      "A": "System testing and a single method with a stub",
      "B": "Acceptance testing and the code of one function",
      "C": "Component testing and classes or modules of the code",
      "D": "Component integration testing and the finished user manual"
    },
    "answer": "C",
    "explanation": "Classes, modules and units are typical test objects of component testing. System testing addresses the whole system.",
    "id": 309
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "The team builds a continuous integration pipeline that runs unit tests on every commit. Which test level benefits most directly from this setup?",
    "options": {
      "A": "Beta testing, because commits are released to the public",
      "B": "Component testing, because unit tests run fast and can be automated",
      "C": "Contractual acceptance testing, because commits are tied to contracts",
      "D": "Operational acceptance testing, because commits start the backup routine"
    },
    "answer": "B",
    "explanation": "Fast, automated unit-level checks fit continuous integration and give developers quick feedback.",
    "id": 310
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Which statement about alpha and beta testing is correct?",
    "options": {
      "A": "Both are performed by the development team to verify the structure of the code",
      "B": "Both replace the need for system testing before the final release",
      "C": "Both are often used for off-the-shelf software to collect feedback before release",
      "D": "Both are performed in the vendor's own lab by employees"
    },
    "answer": "C",
    "explanation": "Alpha and beta testing give early feedback from potential users before release. Alpha is at the developer's site and beta at the customers' sites.",
    "id": 311
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "A new tax rule is added to a legacy system. Impact analysis shows that three other modules use the changed function. What does this help the tester decide?",
    "options": {
      "A": "Which regression tests to run besides tests of the new rule",
      "B": "Which modules can be released without further testing",
      "C": "Which developer should be held responsible for the change",
      "D": "Which defects can be closed without confirmation testing"
    },
    "answer": "A",
    "explanation": "Impact analysis identifies parts potentially affected by a change, which guides the selection of regression tests.",
    "id": 312
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Which pair of terms describes the viewpoint of an operational acceptance test?",
    "options": {
      "A": "Customers and end users, who check the pleasant design of the interface",
      "B": "Administrators and operations staff, who check maintenance tasks",
      "C": "Regulators and auditors, who check the invoices of the supplier",
      "D": "Developers and architects, who check the structure of the code"
    },
    "answer": "B",
    "explanation": "Operational acceptance testing is run for the benefit of those who operate the system, covering backup, restore and maintenance.",
    "id": 313
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "A tester checks that the application keeps working when its disk is nearly full and when memory is limited. Which type of test is this?",
    "options": {
      "A": "Non-functional testing of efficiency and reliability",
      "B": "Functional testing of the file save function",
      "C": "Confirmation testing after a repaired disk defect",
      "D": "Static testing of the disk requirements"
    },
    "answer": "A",
    "explanation": "Behavior under constrained resources is evaluated by non-functional tests such as performance efficiency and reliability.",
    "id": 314
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Which sentence about the relationship between test types and test levels is wrong?",
    "options": {
      "A": "White-box testing can be applied at system level",
      "B": "Regression testing can be done only after system testing has finished",
      "C": "Non-functional testing can start at component level",
      "D": "Confirmation testing can be done at component level and at system level"
    },
    "answer": "B",
    "explanation": "Regression testing is not limited to the end of system testing. It can be carried out at every level whenever a change occurs.",
    "id": 315
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "A story states that the checkout must support credit cards, debit cards and vouchers. The tester designs one test per payment method on the finished system. Which statement describes this best?",
    "options": {
      "A": "Non-functional tests at acceptance level derived from a performance requirement",
      "B": "Regression tests at integration level derived from earlier defect reports",
      "C": "White-box tests at component level derived from the code of the payment class",
      "D": "Black-box functional tests at system level derived from a user story"
    },
    "answer": "D",
    "explanation": "Tests derived from a user story for finished functionality are specification-based functional tests at system level.",
    "id": 316
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "A tester runs the same ten failed tests after each of three fixes and records the results in a table. Which activity is repeated each time?",
    "options": {
      "A": "Static analysis, since the results are stored in a table",
      "B": "Acceptance testing, since the results are shown to the customer",
      "C": "Regression testing, since the unchanged parts of the product are re-run",
      "D": "Confirmation testing, since failed tests are re-run to check the fix"
    },
    "answer": "D",
    "explanation": "Re-running tests that failed before, to see whether a fix worked, is confirmation testing.",
    "id": 317
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "Which situation is best addressed by regulatory acceptance testing?",
    "options": {
      "A": "A supplier must prove to an authority that the software meets legal standards",
      "B": "A group of staff wants to try out workflows on a staging server",
      "C": "An administrator wants to rehearse the installation and upgrade steps",
      "D": "A customer wants to verify the 25 criteria listed in a signed supply agreement"
    },
    "answer": "A",
    "explanation": "Compliance with laws, regulations and mandatory standards is the focus of regulatory acceptance testing.",
    "id": 318
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "A tester at a software house is asked to run 'the same tests again' after a developer changed the discount module. The manager clarifies that the point is to detect damage in unchanged areas. Which term applies?",
    "options": {
      "A": "Regression testing, since it targets unintended effects of the change",
      "B": "Confirmation testing, since it targets the repair of one reported defect",
      "C": "Component testing, since it targets the code of the discount module",
      "D": "Alpha testing, since it targets feedback from staff of the software house"
    },
    "answer": "A",
    "explanation": "Looking for damage in areas that were not changed is the purpose of regression testing. Confirmation testing checks a specific repaired defect.",
    "id": 319
  },
  {
    "domain": "ch2_teststufen_testarten",
    "question": "A team measures how many of the 50 acceptance criteria in a signed contract are met. 46 are met. Which test form is this, and what is the share met?",
    "options": {
      "A": "Regulatory acceptance testing, with 92 percent of the criteria met",
      "B": "Contractual acceptance testing, with 92 percent of the criteria met",
      "C": "Contractual acceptance testing, with 46 percent of the criteria met",
      "D": "Operational acceptance testing, with 46 percent of the criteria met"
    },
    "answer": "B",
    "explanation": "Criteria written in a contract belong to contractual acceptance testing, and 46 divided by 50 gives 92 percent.",
    "id": 320
  },
  {
    "domain": "ch2_wartungstest",
    "question": "Which of the following is a trigger for maintenance testing?",
    "options": {
      "A": "The completion of coding for the first release of a new product",
      "B": "The planned retirement of an application that has reached its end of life",
      "C": "The signing of the contract for a new development project",
      "D": "The approval of the test plan for the first sprint"
    },
    "answer": "B",
    "explanation": "Maintenance testing is triggered by modification, migration or retirement of an operational system. The other events belong to new development.",
    "id": 321
  },
  {
    "domain": "ch2_wartungstest",
    "question": "A bank plans to upgrade its database server to a new major version. Which trigger of maintenance testing does this represent?",
    "options": {
      "A": "A migration, because the system will be moved to a different platform",
      "B": "A retirement, because the old database version stops being used",
      "C": "A new development, because the version number changes",
      "D": "A modification, because a planned change of the operational environment is made"
    },
    "answer": "D",
    "explanation": "Planned upgrades of operating systems or databases are listed as modifications of the operational environment. Migration refers to moving to another platform.",
    "id": 322
  },
  {
    "domain": "ch2_wartungstest",
    "question": "A company moves its application from servers in its own data centre to a cloud platform. What should maintenance testing include?",
    "options": {
      "A": "Retesting of the requirements that were changed in the last release of the application",
      "B": "Operational tests in the new environment as well as tests of the changed software",
      "C": "The archiving and deletion of the data kept on the old servers",
      "D": "A review of the contract with the previous hosting provider"
    },
    "answer": "B",
    "explanation": "A migration to another platform needs operational tests of the new environment and tests of any software that was changed for it.",
    "id": 323
  },
  {
    "domain": "ch2_wartungstest",
    "question": "A system will be retired, but invoices must remain retrievable for seven years. What should maintenance testing check?",
    "options": {
      "A": "That archived data can be restored and retrieved after the system is gone",
      "B": "That the retired system can still process new invoices after the shutdown date",
      "C": "That users can log in to the retired system after shutdown",
      "D": "That the hardware of the retired system can be resold"
    },
    "answer": "A",
    "explanation": "For a retirement, data migration or archiving may be needed, and retrieval procedures should be tested for the retention period.",
    "id": 324
  },
  {
    "domain": "ch2_wartungstest",
    "question": "An insurer replaces its old policy system with a new one and converts all policy records. Which test is specific to this migration?",
    "options": {
      "A": "A usability test of the old policy screens",
      "B": "A review of the user manual of the old system and the training material of the staff",
      "C": "A data conversion test comparing records in the new system with the old ones",
      "D": "A load test of the old system after shutdown"
    },
    "answer": "C",
    "explanation": "Migrations that move data from one application to another need data conversion tests to confirm that records arrive complete and correct.",
    "id": 325
  },
  {
    "domain": "ch2_wartungstest",
    "question": "A critical defect is found in production on Friday evening and a hot fix is released within hours. How is this change classified?",
    "options": {
      "A": "A modification of the operational system, which is a trigger for maintenance testing",
      "B": "A migration, because the fix moves the corrected code to the production platform within hours",
      "C": "A retirement, because the old code is replaced",
      "D": "A new development, because the code was written under pressure"
    },
    "answer": "A",
    "explanation": "Emergency changes and hot fixes are modifications. They still need confirmation and regression tests, scoped by risk because time is short.",
    "id": 326
  },
  {
    "domain": "ch2_wartungstest",
    "question": "What is impact analysis in maintenance testing?",
    "options": {
      "A": "Measuring the number of defects fixed in the last release",
      "B": "Estimating the effort of retesting the whole system after a change and planning the test team for the next two quarters",
      "C": "Evaluating a change to find its intended effects, expected and possible side effects and the affected parts and tests",
      "D": "Checking whether the customer has approved the change request"
    },
    "answer": "C",
    "explanation": "Impact analysis identifies what the change touches in the system and in the existing test suite, so the testing scope can be chosen on evidence.",
    "id": 327
  },
  {
    "domain": "ch2_wartungstest",
    "question": "Why may impact analysis be done before a change is made?",
    "options": {
      "A": "To avoid having to run regression tests after the change has been released to production",
      "B": "To confirm that the change request has been signed",
      "C": "To calculate the exact number of defects the change will cause",
      "D": "To help decide whether the change should be made at all, given its consequences"
    },
    "answer": "D",
    "explanation": "Impact analysis may be used before the change is implemented to weigh the possible consequences and decide whether to go ahead.",
    "id": 328
  },
  {
    "domain": "ch2_wartungstest",
    "question": "Which situation makes impact analysis harder?",
    "options": {
      "A": "The specifications are out of date and traceability between requirements and tests is missing",
      "B": "The team has current documents, traceable requirements and a suite of automated regression tests in place",
      "C": "The change touches one module with clear interfaces",
      "D": "The system was designed with maintainability in mind"
    },
    "answer": "A",
    "explanation": "Without current specifications or traceability it is hard to know which parts and tests are affected, so the analysis becomes slow and uncertain.",
    "id": 329
  },
  {
    "domain": "ch2_wartungstest",
    "question": "Which of the following factors influences the scope of maintenance testing?",
    "options": {
      "A": "The colour scheme and the layout chosen for the release notes and the web site of the product",
      "B": "The risk of the change, the size of the existing system and the size of the change",
      "C": "The number of testers sitting in the same office",
      "D": "The brand of the tool used to track defects"
    },
    "answer": "B",
    "explanation": "The scope depends on how risky the change is, how large the existing system is and how large the change is. Office or tool choices have no direct effect.",
    "id": 330
  },
  {
    "domain": "ch2_wartungstest",
    "question": "A patch changes one small function in a large legacy payment system. How should the tester decide on the extent of testing?",
    "options": {
      "A": "Run the complete test suite of the first release without analysis",
      "B": "Test just the changed function because the patch is small",
      "C": "Skip testing because the patch comes from the vendor",
      "D": "Use impact analysis and risk to choose the confirmation and regression tests"
    },
    "answer": "D",
    "explanation": "The size of a change does not reflect its risk. Impact analysis shows what may be affected and risk guides how much to run.",
    "id": 331
  },
  {
    "domain": "ch2_wartungstest",
    "question": "Which testing is an essential part of maintenance testing after a change to an operational system?",
    "options": {
      "A": "Regression testing, to check that unchanged areas still work",
      "B": "Exploratory testing of features that do not exist yet",
      "C": "Acceptance testing of the original requirements alone",
      "D": "Performance testing of unrelated third-party systems"
    },
    "answer": "A",
    "explanation": "A change can break working functions, so regression testing is central. Confirmation testing is added where a defect was fixed.",
    "id": 332
  },
  {
    "domain": "ch2_wartungstest",
    "question": "A defect fixed in a maintenance release is retested with the original failing steps, and then further tests are run on the surrounding functions. What are these two activities?",
    "options": {
      "A": "Regression testing, followed by confirmation testing",
      "B": "Confirmation testing, followed by regression testing",
      "C": "Exploratory testing, followed by static analysis",
      "D": "Acceptance testing, followed by usability testing"
    },
    "answer": "B",
    "explanation": "Repeating the failing steps confirms the fix, and testing the surroundings checks that the change caused no side effects.",
    "id": 333
  },
  {
    "domain": "ch2_wartungstest",
    "question": "What is one important difference between maintenance testing and testing during new development?",
    "options": {
      "A": "Maintenance testing is done on a system already in operation and relies strongly on impact analysis and regression tests",
      "B": "Maintenance testing starts before the requirements exist and finishes when the first release is delivered to the customers",
      "C": "Maintenance testing does not involve confirmation testing of the fixed defects",
      "D": "Maintenance testing is done by the customer on the delivered system"
    },
    "answer": "A",
    "explanation": "The system is live, a change must not break working behaviour, and the scope has to be derived from the effect of the change.",
    "id": 334
  },
  {
    "domain": "ch2_wartungstest",
    "question": "Which of the following is not a trigger for maintenance testing?",
    "options": {
      "A": "A security patch for a newly found vulnerability",
      "B": "A migration of the system to a new platform",
      "C": "The retirement of the system after many years",
      "D": "The first build of a new product under development"
    },
    "answer": "D",
    "explanation": "Maintenance testing concerns systems in operation. The first build of a new product is new development.",
    "id": 335
  },
  {
    "domain": "ch2_wartungstest",
    "question": "A vendor releases a new version of a commercial off-the-shelf component that your product uses, and you decide to upgrade. Which trigger is this?",
    "options": {
      "A": "A migration, because the component comes from another company",
      "B": "A modification, in the form of an upgrade of off-the-shelf software",
      "C": "A retirement, because the old version stops being supported",
      "D": "A new development, because the component is bought"
    },
    "answer": "B",
    "explanation": "Upgrades of commercial off-the-shelf software are listed among the modifications that trigger maintenance testing.",
    "id": 336
  },
  {
    "domain": "ch2_wartungstest",
    "question": "A patch is released to close a newly discovered security vulnerability in a live application. Which kind of maintenance trigger is this?",
    "options": {
      "A": "A migration, because the patch moves data between the servers of the application in the data centre",
      "B": "A retirement, because the vulnerable code is removed",
      "C": "A modification, because it corrects a vulnerability in the operational software",
      "D": "A change in project scope, because new features were added"
    },
    "answer": "C",
    "explanation": "Patches for newly exposed vulnerabilities are modifications. The patched system has to be tested before and after release.",
    "id": 337
  },
  {
    "domain": "ch2_wartungstest",
    "question": "A hospital archives the records of a retired system to cheaper storage. Which test belongs to this retirement?",
    "options": {
      "A": "A usability test of the screens of the retired system with the former users",
      "B": "A restore test showing that an archived record can be retrieved and read",
      "C": "A load test of the new storage during peak hours",
      "D": "A review of the requirements of the old system"
    },
    "answer": "B",
    "explanation": "After archiving, the ability to restore and retrieve data must be proven, because the data may be needed for years.",
    "id": 338
  },
  {
    "domain": "ch2_wartungstest",
    "question": "Which of the following are examples of modifications that trigger maintenance testing?",
    "options": {
      "A": "Initial coding, unit testing and the first release",
      "B": "Requirements workshops, estimation and planning",
      "C": "Planned enhancements, corrective changes and emergency changes",
      "D": "Review of the project plan and approval of the budget"
    },
    "answer": "C",
    "explanation": "Modifications cover planned enhancements, corrections of defects and emergency changes in a system already in use.",
    "id": 339
  },
  {
    "domain": "ch2_wartungstest",
    "question": "When can impact analysis be carried out?",
    "options": {
      "A": "After the change has been released to the users and the first failures were reported in production",
      "B": "When the regression tests have been executed",
      "C": "During the retirement of the system",
      "D": "Before a change is made, to decide whether to make it, and while planning its testing"
    },
    "answer": "D",
    "explanation": "The analysis may support the decision to change and to plan testing, so it is usually done before the change goes live.",
    "id": 340
  },
  {
    "domain": "ch2_wartungstest",
    "question": "A team wants to run an impact analysis for a change request, but the specifications are decades old and nobody knows the system well. Which consequence is most likely?",
    "options": {
      "A": "The analysis is easier because fewer documents need reading",
      "B": "The analysis becomes difficult, so the identified scope may be incomplete",
      "C": "The analysis is not needed because the old system is stable",
      "D": "The analysis points to every affected test by itself"
    },
    "answer": "B",
    "explanation": "Missing documentation and knowledge are known reasons why impact analysis is hard and why side effects may be missed.",
    "id": 341
  },
  {
    "domain": "ch2_wartungstest",
    "question": "Developers change module A. Impact analysis shows that modules B and C call module A. Which tests belong in the maintenance test plan?",
    "options": {
      "A": "Tests of module A alone, because modules B and C were not edited",
      "B": "Tests of modules B and C alone, because module A was already tested",
      "C": "Tests of the change in module A, plus regression tests of modules B and C",
      "D": "Tests of a new module D that is not related to the change"
    },
    "answer": "C",
    "explanation": "The callers of module A may be affected by the change, so they are included in the regression scope together with the change itself.",
    "id": 342
  },
  {
    "domain": "ch2_wartungstest",
    "question": "Which statement about maintenance testing after a migration is correct?",
    "options": {
      "A": "It includes operational tests of the new environment and, where data is moved, data conversion tests",
      "B": "It consists of acceptance testing of the original project requirements with the former project team and users",
      "C": "It is not required if the application code is unchanged",
      "D": "It is limited to confirmation tests of fixed defects"
    },
    "answer": "A",
    "explanation": "A new platform can behave differently even if the code stays the same, so operational tests are needed, and moved data requires conversion tests.",
    "id": 343
  },
  {
    "domain": "ch2_wartungstest",
    "question": "A company shuts down a legacy system after ten years and moves its data to a new application. Which tests are needed?",
    "options": {
      "A": "Tests of new features that the old system did not have, written for the next release cycle",
      "B": "Tests for the first release of the legacy system",
      "C": "Tests of the marketing website of the company",
      "D": "Tests of the data migration and of archiving and retrieval where retention is required"
    },
    "answer": "D",
    "explanation": "Retirement can involve data migration and archiving, both of which require tests so that data remains complete and retrievable.",
    "id": 344
  },
  {
    "domain": "ch2_wartungstest",
    "question": "Why do automated regression tests help in maintenance testing?",
    "options": {
      "A": "They remove the need for impact analysis before a change and for traceability between tests and requirements",
      "B": "They find new defects in features that have not been written",
      "C": "They can be repeated quickly after each change, which keeps the effort low across many releases",
      "D": "They make confirmation testing unnecessary after a fix"
    },
    "answer": "C",
    "explanation": "Maintenance releases come repeatedly, and automation makes repeated regression runs affordable. Impact analysis and confirmation tests are still needed.",
    "id": 345
  },
  {
    "domain": "ch2_wartungstest",
    "question": "A hot fix has to go live within two hours. How should the tester choose what to test?",
    "options": {
      "A": "Skip testing and test later in the next planned release, when more time is available for the team",
      "B": "Use risk and impact to select the confirmation test and the most important regression tests",
      "C": "Run the complete regression suite however long it takes",
      "D": "Test just the user interface texts because they are quick to check"
    },
    "answer": "B",
    "explanation": "When time is short, risk and impact guide a reduced but meaningful scope. Skipping testing or waiting for a full run are both poor choices.",
    "id": 346
  },
  {
    "domain": "ch2_wartungstest",
    "question": "How does traceability support impact analysis?",
    "options": {
      "A": "It links a changed item to the tests and requirements related to it, showing which tests are affected",
      "B": "It provides the exact number of defects that the changed item will cause in the following release cycle",
      "C": "It sets the priority of the change request in the backlog",
      "D": "It replaces regression testing with a document check"
    },
    "answer": "A",
    "explanation": "Links between requirements, code and tests let the analyst find the existing tests that touch the changed item.",
    "id": 347
  },
  {
    "domain": "ch2_wartungstest",
    "question": "Which statement about maintenance testing is true?",
    "options": {
      "A": "It is performed on a system before its first release",
      "B": "It is performed on a system that has not been used by customers and is still being developed by the project team",
      "C": "It is performed when the supplier of the system is changed",
      "D": "It is performed on a system already in operation after a modification, migration or retirement"
    },
    "answer": "D",
    "explanation": "Maintenance testing concerns existing operational systems that change, move or are taken out of use.",
    "id": 348
  },
  {
    "domain": "ch2_wartungstest",
    "question": "A hospital replaces the operating system on its servers with a newer version. The application code is unchanged. What should the test team do?",
    "options": {
      "A": "Skip testing since the application code has not changed and the vendor tested the new system version",
      "B": "Rewrite the unit tests for the whole application",
      "C": "Perform operational and regression tests in the new environment, scoped by impact analysis",
      "D": "Run usability tests with the staff of the hospital"
    },
    "answer": "C",
    "explanation": "A change in the operational environment can alter behaviour even without a code change, so tests are needed and scoped by analysis.",
    "id": 349
  },
  {
    "domain": "ch2_wartungstest",
    "question": "Which of the following sets of maintenance triggers is correct?",
    "options": {
      "A": "Modification, migration and retirement",
      "B": "Design, coding and release",
      "C": "Planning, execution and completion",
      "D": "Review, inspection and walkthrough"
    },
    "answer": "A",
    "explanation": "These are the three types of events that cause maintenance testing of an operational system.",
    "id": 350
  },
  {
    "domain": "ch3_statischer_test",
    "question": "A project team lists the items below as candidates for static testing. Which item is suitable?",
    "options": {
      "A": "The response time of the payment service during a load run",
      "B": "The memory consumption of the app during a long soak run",
      "C": "The way a screen renders on a physical phone during use",
      "D": "A user story together with its acceptance criteria"
    },
    "answer": "D",
    "explanation": "Static testing examines work products without executing the software, and a user story is such a work product. Response time, memory use and rendering on a device can only be observed while the software runs.",
    "id": 351
  },
  {
    "domain": "ch3_statischer_test",
    "question": "Which of the following work products is generally not appropriate for static testing?",
    "options": {
      "A": "Third-party executable code that may not be analysed for legal reasons",
      "B": "A software architecture description written by the team for the next release",
      "C": "A test plan prepared for the release",
      "D": "Source code written by the development team"
    },
    "answer": "A",
    "explanation": "Work products that are hard for people to read, or that should not be analysed by tools for legal reasons, such as third-party executable code, are poor candidates. Documents and own source code are good candidates.",
    "id": 352
  },
  {
    "domain": "ch3_statischer_test",
    "question": "Which sentence describes a difference between static testing and dynamic testing?",
    "options": {
      "A": "Static testing finds failures directly, while dynamic testing finds defects in documents",
      "B": "Static testing finds defects directly, while dynamic testing causes failures that are then traced to defects",
      "C": "Static testing needs the test object to run, while dynamic testing reads the code",
      "D": "Static testing finds defects in code alone, while dynamic testing finds defects in requirements"
    },
    "answer": "B",
    "explanation": "In static testing nothing is executed, so no failure occurs and defects are found by examining the work product. Dynamic testing runs the software, observes failures and then the defects behind them are located.",
    "id": 353
  },
  {
    "domain": "ch3_statischer_test",
    "question": "Which defect is typically easier to find with static testing than with dynamic testing?",
    "options": {
      "A": "A slow response time that appears when many users log in together",
      "B": "A wrong total shown after a particular sequence of screen entries",
      "C": "A variable that is declared in the code but never used anywhere",
      "D": "A memory leak that grows during several hours of operation"
    },
    "answer": "C",
    "explanation": "Unused variables and unreachable code can be spotted by reading the code or running a static analysis tool. The other defects only show during execution.",
    "id": 354
  },
  {
    "domain": "ch3_statischer_test",
    "question": "While reviewing a specification, a tester notices that one requirement says a basket holds at most 100 items and another says it holds up to 150 items. How should this finding be classified?",
    "options": {
      "A": "A coding defect, because the limits are values that the program stores",
      "B": "A failure, because the two requirements disagree when the system runs",
      "C": "A contradiction in the requirements, which is a typical defect found by static testing",
      "D": "A performance defect, because the basket size affects response time"
    },
    "answer": "C",
    "explanation": "Contradictions, ambiguities and omissions in requirements are classic findings of reviews. No code has run, so no failure exists, and the problem lies in the document and not in the program.",
    "id": 355
  },
  {
    "domain": "ch3_statischer_test",
    "question": "A review finds that one interface specification gives a weight in kilograms while the consuming component expects pounds. Which kind of defect is this?",
    "options": {
      "A": "A deviation from the naming standards in the shared library used by both components of the project",
      "B": "A security vulnerability caused by missing input checks",
      "C": "An incorrect interface specification, found by examining the documents without running anything",
      "D": "A gap in coverage of the acceptance criteria"
    },
    "answer": "C",
    "explanation": "Mismatched units of measure between interfaces are listed as typical defects found by static testing. They can be seen by comparing the two specifications.",
    "id": 356
  },
  {
    "domain": "ch3_statischer_test",
    "question": "Why can static testing reduce the total cost of quality on a project?",
    "options": {
      "A": "Static testing replaces the need for dynamic testing at every test level",
      "B": "Static testing produces failures that are easy to reproduce later on",
      "C": "Defects are found early in work products, where they are cheaper to correct than after the software runs",
      "D": "Static testing is carried out by the customer, so project effort goes down for the development team and testers"
    },
    "answer": "C",
    "explanation": "A requirement defect found in a review needs only a document correction. The same defect found in operation may need redesign, retesting and rollout. Static and dynamic testing still complement each other.",
    "id": 357
  },
  {
    "domain": "ch3_statischer_test",
    "question": "A reviewer checks the acceptance criteria of a user story against the test cases and finds one criterion with no test. Which value of static testing does this show?",
    "options": {
      "A": "It can measure the response time of the story",
      "B": "It can trigger failures in the finished code",
      "C": "It can reveal gaps in the coverage of the test basis",
      "D": "It can replace the acceptance test of the story"
    },
    "answer": "C",
    "explanation": "Comparing the test basis with the tests uncovers criteria that no test addresses. This is one of the typical benefits of static testing and needs no execution.",
    "id": 358
  },
  {
    "domain": "ch3_statischer_test",
    "question": "Which quality characteristic is most suitably evaluated by dynamic testing and not by static testing?",
    "options": {
      "A": "Maintainability of the source code",
      "B": "Performance efficiency, such as response time under load",
      "C": "Consistency of naming conventions in the code",
      "D": "Readability of the requirements text"
    },
    "answer": "B",
    "explanation": "Response time under load can only be measured when the software runs. Maintainability, naming and readability can be judged by reading or by analysis tools.",
    "id": 359
  },
  {
    "domain": "ch3_statischer_test",
    "question": "A team runs a static analysis tool on the source code before any test is executed. Which result can they reasonably expect?",
    "options": {
      "A": "Findings such as unreachable code, uninitialised variables and violations of coding standards",
      "B": "A list of failures that users would see in production after the release of the software to them",
      "C": "Measured response times for each transaction",
      "D": "A confirmation that the requirements are complete"
    },
    "answer": "A",
    "explanation": "Static analysis checks the code without running it, so it reports structural problems and standard violations. Failures and timing need execution, and requirement completeness needs a review.",
    "id": 360
  },
  {
    "domain": "ch3_statischer_test",
    "question": "Which of the following is a security-related defect that a static analysis tool can often find in source code?",
    "options": {
      "A": "A buffer that can be overwritten because its length is not checked",
      "B": "A password reset email that arrives after twenty minutes",
      "C": "A login page that loads slowly on a mobile network",
      "D": "A user who forgets the answer to a security question"
    },
    "answer": "A",
    "explanation": "Missing bounds checks leading to buffer overflows can be seen in the code. The other options describe timing, load speed and user behaviour, which do not appear in the code structure.",
    "id": 361
  },
  {
    "domain": "ch3_statischer_test",
    "question": "A product owner invites testers to review user stories before the iteration starts. Which advantage of static testing does this mainly support?",
    "options": {
      "A": "Faster execution of the regression suite in the iteration after the stories are done",
      "B": "Higher code coverage achieved by unit tests",
      "C": "Automatic generation of test data from the stories",
      "D": "Early feedback from different stakeholders, so defects are removed before coding"
    },
    "answer": "D",
    "explanation": "Reviews of work products bring several viewpoints together before development, so ambiguity is removed while it is cheap to do so.",
    "id": 362
  },
  {
    "domain": "ch3_statischer_test",
    "question": "A developer, a tester and a business analyst read the same design document together and reach a shared understanding of a rule. Which value of static testing is illustrated?",
    "options": {
      "A": "Reduced need for configuration management",
      "B": "Measurement of code coverage on the design",
      "C": "Automatic detection of performance bottlenecks in the design document",
      "D": "Better communication among the people involved in the project"
    },
    "answer": "D",
    "explanation": "Discussing a work product in a review aligns the understanding of team members. This is a benefit beyond defect detection.",
    "id": 363
  },
  {
    "domain": "ch3_statischer_test",
    "question": "Which statement about static testing and dynamic testing is correct?",
    "options": {
      "A": "They find different types of defects, so they complement each other",
      "B": "They find the same types of defects, so one of them can be dropped",
      "C": "Dynamic testing makes static testing unnecessary after the first release",
      "D": "Static testing is meant for documents and dynamic testing for source code"
    },
    "answer": "A",
    "explanation": "Static testing is good at inconsistencies, unreachable code and standard violations, while dynamic testing finds runtime behaviour. Using both gives better coverage of defect types.",
    "id": 364
  },
  {
    "domain": "ch3_statischer_test",
    "question": "Does static testing require the test object to be executed?",
    "options": {
      "A": "No, work products are examined by people or by tools without running them",
      "B": "Yes, because defects can be seen just in running software",
      "C": "Yes, but just in a test environment that is a copy of production",
      "D": "No, because static testing finds failures and not defects"
    },
    "answer": "A",
    "explanation": "Static testing includes reviews and static analysis, and neither runs the software. It finds defects and not failures.",
    "id": 365
  },
  {
    "domain": "ch3_statischer_test",
    "question": "A test lead asks a colleague to examine the test cases for an upcoming release against the requirements. What kind of activity is this?",
    "options": {
      "A": "Dynamic testing, because test cases are involved",
      "B": "Regression testing, because the release has changed since the last test cycle was done",
      "C": "Static testing, because a work product is examined without executing software",
      "D": "Confirmation testing, because defects were fixed earlier"
    },
    "answer": "C",
    "explanation": "Test cases are work products. Examining them is a review, which is static testing even though the test cases are meant for dynamic testing later.",
    "id": 366
  },
  {
    "domain": "ch3_statischer_test",
    "question": "A reviewer finds that a design document makes every module call a single central module, creating very high coupling. Into which category does this finding fall?",
    "options": {
      "A": "A design defect that static testing can find",
      "B": "A coding defect that static analysis alone can find",
      "C": "A requirements defect that affects the acceptance criteria",
      "D": "A failure that appears during system testing"
    },
    "answer": "A",
    "explanation": "High coupling and low cohesion are typical design defects. They can be found by reviewing the design documents before code is written.",
    "id": 367
  },
  {
    "domain": "ch3_statischer_test",
    "question": "A project has not produced any executable software yet. Which testing activity is still possible?",
    "options": {
      "A": "Execution of the system tests against the first build",
      "B": "Measurement of response time of the planned interface",
      "C": "A walkthrough of the architecture document by the team",
      "D": "Regression testing of the previous release"
    },
    "answer": "C",
    "explanation": "Static testing can start as soon as work products exist. Nothing can be executed before there is software, so the activities needing a running system are not yet possible.",
    "id": 368
  },
  {
    "domain": "ch3_statischer_test",
    "question": "Which of the following is a benefit of static testing?",
    "options": {
      "A": "Defects can be found in work products that cannot be executed",
      "B": "Failures are shown directly to users in the live environment",
      "C": "Test cases are executed faster on the test environment",
      "D": "Test data for performance tests is produced by the review meeting"
    },
    "answer": "A",
    "explanation": "Requirements, designs and contracts cannot be executed, so only static techniques can examine them. The other options describe dynamic testing or tooling.",
    "id": 369
  },
  {
    "domain": "ch3_statischer_test",
    "question": "A developer notices a null reference in the code while reading it in a review, without running the program. Which statement describes what was found?",
    "options": {
      "A": "A failure, because the code would stop at runtime",
      "B": "A defect, found directly in the code through static testing",
      "C": "An error, because the developer made a mistake in the program",
      "D": "A risk, because the null reference may occur in production"
    },
    "answer": "B",
    "explanation": "The reviewer sees the faulty code itself, which is the defect. A failure would be the visible misbehaviour when the code runs, and an error is the human mistake that created the defect.",
    "id": 370
  },
  {
    "domain": "ch3_statischer_test",
    "question": "Which of the following is a typical design defect found with static testing?",
    "options": {
      "A": "A message displayed with a spelling mistake after a failed login attempt on the start page",
      "B": "An algorithm or database structure that is inefficient for the expected data volume",
      "C": "A button that does not react when it is clicked twice quickly",
      "D": "A report that prints wrong totals after a month-end run"
    },
    "answer": "B",
    "explanation": "Inefficient structures can be recognised in the design documents. The other examples show up only when the software runs.",
    "id": 371
  },
  {
    "domain": "ch3_statischer_test",
    "question": "Which finding is typical for a static analysis tool that checks code against coding standards?",
    "options": {
      "A": "A transaction that takes longer than the agreed limit",
      "B": "A report that fails when more than 500 rows are loaded into the table at the same time",
      "C": "A user session that ends unexpectedly after login",
      "D": "A variable name that does not follow the naming convention of the project"
    },
    "answer": "D",
    "explanation": "Deviations from standards such as naming conventions are detected by reading the code, which tools do automatically. The other findings need execution.",
    "id": 372
  },
  {
    "domain": "ch3_statischer_test",
    "question": "A tester states that finding a defect by reading the code is a more efficient use of the debugging step than starting a test run. Which fact supports this?",
    "options": {
      "A": "Static testing finds the defect itself, so no failure analysis is needed to locate it",
      "B": "Static testing makes the failure repeatable on demand, so that the developer can debug the failure",
      "C": "Static testing needs no skilled people to read the work product",
      "D": "Static testing sets the severity of the defect when the report is written"
    },
    "answer": "A",
    "explanation": "A reviewer who spots the defective line already knows where the problem is. In dynamic testing a failure first has to be traced back to its cause.",
    "id": 373
  },
  {
    "domain": "ch3_statischer_test",
    "question": "What is an advantage of tool-based static analysis over executing the code with test data?",
    "options": {
      "A": "It needs no input data or runnable build, so it can be applied to code that is not finished",
      "B": "It shows the behaviour of the software under the real load of the production system and the users",
      "C": "It confirms that the user requirements have been met",
      "D": "It finds every defect in the code before the first test"
    },
    "answer": "A",
    "explanation": "Static analysis works on the source text, so unfinished code can be checked. It cannot show load behaviour or confirm requirements, and it does not find every defect.",
    "id": 374
  },
  {
    "domain": "ch3_statischer_test",
    "question": "A test manager asks the team to examine the test plan together before it is approved. Which statement is correct?",
    "options": {
      "A": "This is dynamic testing, because the plan describes the dynamic tests that will be run later",
      "B": "This is static testing, because the test plan is a work product examined without execution",
      "C": "This is configuration management, because the plan is versioned",
      "D": "This is test monitoring, because the plan is approved by managers"
    },
    "answer": "B",
    "explanation": "A test plan is a document, so reviewing it counts as static testing.",
    "id": 375
  },
  {
    "domain": "ch3_statischer_test",
    "question": "Which two techniques make up static testing?",
    "options": {
      "A": "Reviews of work products and tool-supported static analysis",
      "B": "Reviews of work products and acceptance testing by users",
      "C": "Static analysis and regression testing of the build",
      "D": "Code inspections and performance tests under load"
    },
    "answer": "A",
    "explanation": "Static testing covers manual reviews of any work product and static analysis tools applied mainly to code. The other combinations include techniques that need execution.",
    "id": 376
  },
  {
    "domain": "ch3_statischer_test",
    "question": "In a review a tester notices that a requirement says the system must respond quickly but gives no figure. What type of finding is this?",
    "options": {
      "A": "A contradiction, because it conflicts with another requirement of the same specification",
      "B": "A duplication, because the same statement appears twice",
      "C": "A failure, because the response was already too slow",
      "D": "An ambiguity, because the requirement cannot be tested without a measurable value"
    },
    "answer": "D",
    "explanation": "Vague wording such as quickly is ambiguous and is a typical review finding. No software ran, so there is no failure yet.",
    "id": 377
  },
  {
    "domain": "ch3_statischer_test",
    "question": "A reviewer examines a contract draft and finds that acceptance criteria for delivery are missing. Why is this a worthwhile result of static testing?",
    "options": {
      "A": "The omission can be found after the delivery during the acceptance testing by the customer",
      "B": "The omission is a failure that would crash the delivered system",
      "C": "The omission shows that dynamic testing is not required",
      "D": "The omission is found before the contract is signed and costs little to correct"
    },
    "answer": "D",
    "explanation": "Contracts are work products that can be reviewed, and omissions found at this stage are cheap to correct.",
    "id": 378
  },
  {
    "domain": "ch3_statischer_test",
    "question": "Which defect is most likely to be found only by dynamic testing?",
    "options": {
      "A": "A declared variable that is not used anywhere in the whole module",
      "B": "A naming convention that is not followed",
      "C": "A failure caused by the timing of two concurrent processes",
      "D": "An interface specification that mixes up units"
    },
    "answer": "C",
    "explanation": "Timing problems depend on the actual execution, so dynamic testing is the typical way to expose them. The other examples can be found by reading.",
    "id": 379
  },
  {
    "domain": "ch3_statischer_test",
    "question": "A static analysis tool reports a high cyclomatic complexity for a module. Which quality characteristic does this mainly concern?",
    "options": {
      "A": "Performance efficiency, because complex code is slower than simple code on the same hardware",
      "B": "Portability, because complex code needs another platform",
      "C": "Usability, because complex code confuses end users",
      "D": "Maintainability, because complex code is harder to understand and change"
    },
    "answer": "D",
    "explanation": "Complexity metrics from static analysis indicate how hard code is to understand and modify, which relates to maintainability.",
    "id": 380
  },
  {
    "domain": "ch3_statischer_test",
    "question": "A static analysis tool warns that a variable is read before it has been assigned a value. Without running the code, what can the team conclude?",
    "options": {
      "A": "A failure has already occurred in the production system and was reported by the users",
      "B": "The requirement for the variable is ambiguous",
      "C": "There is a defect in the code that may cause a failure when that line runs",
      "D": "The code needs more test cases for branch coverage"
    },
    "answer": "C",
    "explanation": "The tool points at a defect in the source. Whether and when a failure occurs depends on execution.",
    "id": 381
  },
  {
    "domain": "ch3_statischer_test",
    "question": "How can static testing improve the productivity of a development team?",
    "options": {
      "A": "The code compiles faster because reviews remove blank lines",
      "B": "Fewer defects reach later stages, so there is less rework",
      "C": "Fewer testers are needed because developers test their own code",
      "D": "The number of test cases drops to a few high-level scenarios"
    },
    "answer": "B",
    "explanation": "Removing defects early prevents costly rework later and improves the quality of the design and code.",
    "id": 382
  },
  {
    "domain": "ch3_statischer_test",
    "question": "Why is it helpful for testers to take part in reviews of user stories?",
    "options": {
      "A": "They take over the writing of the stories from the product owner and the business analyst",
      "B": "They can execute the stories on a prototype before the review ends",
      "C": "They can design tests earlier and raise questions about unclear acceptance criteria",
      "D": "They remove the need for acceptance criteria in the stories"
    },
    "answer": "C",
    "explanation": "Testers read requirements with testability in mind, which helps find ambiguity and allows test analysis to begin earlier.",
    "id": 383
  },
  {
    "domain": "ch3_statischer_test",
    "question": "Which of the following is true of static testing?",
    "options": {
      "A": "It can be performed just with the support of tools",
      "B": "It can be performed manually by people or with the support of tools",
      "C": "It can be performed just by developers who wrote the code",
      "D": "It can be performed just once the system is complete"
    },
    "answer": "B",
    "explanation": "Reviews are manual and static analysis uses tools, so both are static testing. It can begin early and involve many roles.",
    "id": 384
  },
  {
    "domain": "ch3_statischer_test",
    "question": "Why should the requirements be reviewed before development begins?",
    "options": {
      "A": "Reviews replace the need for tests of the finished system",
      "B": "A defect left in a requirement spreads into design, code and tests, which makes it costly to fix later",
      "C": "Requirements are not executable, so reviews are done instead of the later dynamic tests of the system levels",
      "D": "Developers need approval from reviewers before writing code"
    },
    "answer": "B",
    "explanation": "A wrong requirement is built into later work products. Finding it early avoids reworking all of them.",
    "id": 385
  },
  {
    "domain": "ch3_statischer_test",
    "question": "A reviewer reads the source code of a function and detects a section that can never be executed. What kind of finding is this?",
    "options": {
      "A": "A failure observed during the run of the function",
      "B": "A problem of response time in the function",
      "C": "A requirement that was missed by the developer",
      "D": "Unreachable code, a typical defect found with static testing"
    },
    "answer": "D",
    "explanation": "Code that no path can reach is detected by examining its structure, with or without a tool.",
    "id": 386
  },
  {
    "domain": "ch3_statischer_test",
    "question": "A tester says: I found a failure when I read the code. Which comment is most appropriate?",
    "options": {
      "A": "Reading the code finds failures, so the wording is right and needs no correction in the report",
      "B": "Reading the code finds defects, whereas a failure is seen when the software runs",
      "C": "A failure and a defect are the same, so the wording is right",
      "D": "A failure is a human mistake, so the wording is right"
    },
    "answer": "B",
    "explanation": "Failures are observable misbehaviour during execution. A reviewer reading code sees defects, which are the faults that may later cause failures.",
    "id": 387
  },
  {
    "domain": "ch3_statischer_test",
    "question": "Which of the following is a static testing activity?",
    "options": {
      "A": "Executing a test case and comparing the actual and expected results",
      "B": "Checking a design document against the coding standard of the project",
      "C": "Measuring the load time of a page with a monitoring tool",
      "D": "Running regression tests after a new build"
    },
    "answer": "B",
    "explanation": "Checking a document needs no execution, which makes it static. The other activities all run the software.",
    "id": 388
  },
  {
    "domain": "ch3_statischer_test",
    "question": "A requirement states: The system shall be user friendly and robust. Which defect type does a reviewer report?",
    "options": {
      "A": "A coding defect, because the terms describe program quality",
      "B": "An inconsistency in the interface between two components",
      "C": "A deviation from the project naming standard",
      "D": "An ambiguous requirement, because the terms cannot be verified"
    },
    "answer": "D",
    "explanation": "Subjective terms with no measurable criteria cannot be tested, which a review should flag as ambiguity.",
    "id": 389
  },
  {
    "domain": "ch3_statischer_test",
    "question": "Which statement compares static analysis and dynamic testing correctly?",
    "options": {
      "A": "Static analysis runs the code on selected test data and shows the failures, whereas dynamic testing reads the source code of the system",
      "B": "Static analysis needs a test environment, whereas dynamic testing does not",
      "C": "Static analysis shows failures, whereas dynamic testing shows coding style",
      "D": "Static analysis checks code structure without running it, whereas dynamic testing runs the code and observes behaviour"
    },
    "answer": "D",
    "explanation": "Static analysis examines the source without execution, while dynamic testing executes the software to observe actual behaviour.",
    "id": 390
  },
  {
    "domain": "ch3_review",
    "question": "A department head decides that the payment specification will be reviewed next sprint and assigns two engineers and three working days to the task. Which review role is this person performing?",
    "options": {
      "A": "Review leader, who invites the reviewers and books the room",
      "B": "Moderator, who mediates between the participants during the meeting",
      "C": "Manager, who decides what is reviewed and provides staff and time",
      "D": "Scribe, who records decisions and open points from the discussion"
    },
    "answer": "C",
    "explanation": "The manager decides what will be reviewed and provides resources such as staff and time. The review leader takes overall responsibility for the review itself, for example choosing participants and organizing when and where it takes place. A moderator facilitates the meeting and a scribe records its results.",
    "id": 391
  },
  {
    "domain": "ch3_review",
    "question": "After a review meeting, the person who wrote the interface specification updates the document according to the agreed changes. Which review role does this person hold?",
    "options": {
      "A": "Reviewer, who judges the quality of the work product under review",
      "B": "Moderator, who ensures the review meeting runs effectively",
      "C": "Author, who creates the work product and fixes it after review",
      "D": "Review leader, who is responsible for the review as a whole"
    },
    "answer": "C",
    "explanation": "The author creates the work product under review and typically fixes the defects found in it. Reviewers, moderators and review leaders have other responsibilities and do not normally own the corrections to the document.",
    "id": 392
  },
  {
    "domain": "ch3_review",
    "question": "Two reviewers start arguing loudly about a design decision, and the meeting is running late. A participant steps in, gives each person a turn to speak and keeps the agenda on time. Which role is this participant filling?",
    "options": {
      "A": "Scribe, who writes down every open point and decision made",
      "B": "Manager, who decides how many staff are assigned to the review and for how long",
      "C": "Author, who explains the intent behind the work product",
      "D": "Moderator (facilitator), who manages time and keeps a safe environment"
    },
    "answer": "D",
    "explanation": "The moderator, also called facilitator, ensures the review meeting runs effectively, including mediation, time management and a safe environment. The scribe records outcomes, the manager provides resources and the author owns the work product.",
    "id": 393
  },
  {
    "domain": "ch3_review",
    "question": "During a review meeting, one participant writes down each new potential defect, each open point and each decision, and had earlier collected the potential defects reported by the individual reviewers. Which role is this?",
    "options": {
      "A": "Scribe, who collates potential defects and records the meeting results",
      "B": "Moderator, who consolidates findings and closes the discussion",
      "C": "Review leader, who summarizes the findings for the manager",
      "D": "Reviewer, who reports every issue found during individual review to the group"
    },
    "answer": "A",
    "explanation": "The scribe (recorder) collates the potential defects found during individual review and records new potential defects, open points and decisions from the review meeting. The moderator facilitates the discussion but does not keep the written record.",
    "id": 394
  },
  {
    "domain": "ch3_review",
    "question": "In a formal review, one person decides who will take part, picks the date and location of the meeting and carries overall responsibility for how the review goes. Which role does this describe?",
    "options": {
      "A": "Manager, who funds the review and allocates the staff to it",
      "B": "Review leader, who takes overall responsibility for the review",
      "C": "Moderator, who manages the discussion once the meeting begins",
      "D": "Author, who knows the work product better than anyone else"
    },
    "answer": "B",
    "explanation": "The review leader takes overall responsibility for the review, including deciding who is involved and organizing when and where it takes place. The manager decides what is reviewed and provides resources, while the moderator only runs the meeting itself.",
    "id": 395
  },
  {
    "domain": "ch3_review",
    "question": "A production support engineer is invited to read a draft requirements document and note anything that looks unclear or incomplete before the team meeting. Which review role is this engineer performing?",
    "options": {
      "A": "Reviewer, who may be a subject matter expert or other stakeholder",
      "B": "Scribe, who documents each decision taken in the meeting",
      "C": "Moderator, who guides the participants through the agenda",
      "D": "Review leader, who plans when and where the review happens and who attends"
    },
    "answer": "A",
    "explanation": "A reviewer performs the review and can be a colleague on the project, a subject matter expert or another stakeholder. Collecting findings for the meeting is the reviewer's task, while recording outcomes belongs to the scribe.",
    "id": 396
  },
  {
    "domain": "ch3_review",
    "question": "Which list shows the main activities of the review process in the correct order?",
    "options": {
      "A": "Planning, initiate review, individual review, communication and analysis, fixing and reporting",
      "B": "Planning, individual review, initiate review, fixing and reporting, communication and analysis",
      "C": "Initiate review, planning, individual review, communication and analysis, fixing and reporting",
      "D": "Planning, initiate review, communication and analysis, individual review, fixing and reporting"
    },
    "answer": "A",
    "explanation": "Reviews start with planning, then the review is initiated so participants know what to do, then each reviewer works individually, then findings are communicated and analyzed, and finally defects are fixed and reported. The other orders swap steps that depend on each other.",
    "id": 397
  },
  {
    "domain": "ch3_review",
    "question": "A review leader defines the scope and purpose of the review, selects the quality characteristics to evaluate, sets exit criteria and estimates the effort and timeframe. Which review activity is this?",
    "options": {
      "A": "Planning",
      "B": "Initiate review",
      "C": "Communication and analysis",
      "D": "Fixing and reporting"
    },
    "answer": "A",
    "explanation": "Defining scope, purpose, focus areas, exit criteria and an effort estimate is part of planning. Initiating the review comes later and is about preparing the participants.",
    "id": 398
  },
  {
    "domain": "ch3_review",
    "question": "The review leader sends the specification to all participants, explains the objectives, the process and each person's role, and answers their questions. Which review activity is taking place?",
    "options": {
      "A": "Planning",
      "B": "Individual review",
      "C": "Initiate review",
      "D": "Communication and analysis"
    },
    "answer": "C",
    "explanation": "In the initiate review activity the work product and supporting material are distributed and the scope, objectives, process and roles are explained, with questions answered. Planning happened earlier and individual review starts after participants are briefed.",
    "id": 399
  },
  {
    "domain": "ch3_review",
    "question": "Each reviewer reads the user stories alone, writing down potential defects, recommendations and questions in a private list. Which review activity does this describe?",
    "options": {
      "A": "Initiate review",
      "B": "Communication and analysis",
      "C": "Individual review",
      "D": "Fixing and reporting"
    },
    "answer": "C",
    "explanation": "In individual review (individual preparation) every reviewer examines all or part of the work product on their own and notes potential defects, recommendations and questions. Communicating and analyzing these notes follows as a separate activity.",
    "id": 400
  },
  {
    "domain": "ch3_review",
    "question": "The group discusses the potential defects reported by the reviewers, agrees which are real defects, assigns an owner and a status to each, and checks the findings against the exit criteria. Which review activity is this?",
    "options": {
      "A": "Individual review",
      "B": "Initiate review",
      "C": "Communication and analysis",
      "D": "Fixing and reporting of the defects"
    },
    "answer": "C",
    "explanation": "Communicating identified potential defects, analyzing and prioritizing them, assigning ownership and status, and evaluating the findings against the exit criteria all belong to communication and analysis. Fixing and reporting starts once the defects are decided.",
    "id": 401
  },
  {
    "domain": "ch3_review",
    "question": "The author corrects the confirmed defects in the design document, defect reports are created for findings that need changes, metrics are gathered, and the document is accepted once the exit criteria are met. Which review activity is this?",
    "options": {
      "A": "Fixing and reporting",
      "B": "Communication and analysis",
      "C": "Planning",
      "D": "Individual review"
    },
    "answer": "A",
    "explanation": "Creating defect reports, fixing defects, recording their status, gathering metrics and accepting the work product when exit criteria are reached are the tasks of fixing and reporting, the last review activity.",
    "id": 402
  },
  {
    "domain": "ch3_review",
    "question": "A review of a design document uncovers a defect that actually originates in the requirements specification the design is based on. What should happen to this finding during fixing and reporting?",
    "options": {
      "A": "It is dropped because the review covers the design document alone",
      "B": "It is corrected by the reviewer who found it in the requirements",
      "C": "It is passed to the team that owns the related work product",
      "D": "It is held back until the next review of the requirements document"
    },
    "answer": "C",
    "explanation": "When a defect is found in a work product related to the reviewed one, the finding is communicated to the appropriate person or team. Dropping it, silently editing someone else's document or waiting for a later review would leave the defect in place.",
    "id": 403
  },
  {
    "domain": "ch3_review",
    "question": "In which review activity are the exit criteria for the review defined?",
    "options": {
      "A": "Initiate review, when the participants are briefed on the process",
      "B": "Planning, together with scope, purpose and estimated effort",
      "C": "Individual review, when each reviewer decides what to check",
      "D": "Communication and analysis, when the findings are discussed"
    },
    "answer": "B",
    "explanation": "Exit criteria are set during planning, along with scope, purpose and effort. Later activities then evaluate the findings against those criteria, but they do not define them.",
    "id": 404
  },
  {
    "domain": "ch3_review",
    "question": "A team of engineers wants a review in which the author presents the work product step by step to new team members so they learn how the system works and can also give feedback. Which review type fits best?",
    "options": {
      "A": "Inspection, which follows a formal process with strict entry criteria",
      "B": "Technical review, which a trained moderator leads with peer experts",
      "C": "Informal review, which has no defined purpose or participants",
      "D": "Walkthrough, which the author leads and which can educate reviewers"
    },
    "answer": "D",
    "explanation": "A walkthrough is led by the author and can serve objectives such as educating the reviewers, gaining consensus and generating ideas. Inspections and technical reviews are led by others and have more formal goals.",
    "id": 405
  },
  {
    "domain": "ch3_review",
    "question": "Which review type is typically led by a trained moderator who is not the author, and is performed by technically qualified reviewers who are peers of the author?",
    "options": {
      "A": "Walkthrough",
      "B": "Informal review",
      "C": "Ad hoc review",
      "D": "Technical review"
    },
    "answer": "D",
    "explanation": "A technical review is performed by technically qualified reviewers and led by a trained moderator, ideally not the author. A walkthrough is led by the author, and an informal review has no defined process at all.",
    "id": 406
  },
  {
    "domain": "ch3_review",
    "question": "Which statement about the role of the author in an inspection is correct?",
    "options": {
      "A": "The author leads the inspection meeting and records the defects found",
      "B": "The author is excluded from the review and sees just the final report",
      "C": "The author takes part but cannot act as review leader or scribe",
      "D": "The author acts as moderator to explain the intent of each section"
    },
    "answer": "C",
    "explanation": "Inspection is the most formal review type, with defined roles. The author is a participant but cannot serve as review leader or scribe, which keeps the process objective.",
    "id": 407
  },
  {
    "domain": "ch3_review",
    "question": "A developer asks a colleague at the next desk to glance over a function before committing it. There is no checklist, no meeting and no written record of the findings. Which review type is this?",
    "options": {
      "A": "Walkthrough",
      "B": "Informal review",
      "C": "Technical review",
      "D": "Inspection"
    },
    "answer": "B",
    "explanation": "An informal review follows no defined process and does not require documented output; its main objective is detecting anomalies cheaply. Walkthroughs, technical reviews and inspections are progressively more structured.",
    "id": 408
  },
  {
    "domain": "ch3_review",
    "question": "Which characteristic distinguishes an informal review from the other three review types?",
    "options": {
      "A": "It is led by the author who presents the work product to the group",
      "B": "It needs a trained moderator and technically qualified reviewers",
      "C": "It defines entry and exit criteria and collects metrics for improvement",
      "D": "It follows no defined process and needs no formally documented output"
    },
    "answer": "D",
    "explanation": "Informal reviews have no defined process and no required documented output. Author-led sessions describe walkthroughs, trained moderators describe technical reviews, and entry criteria with metrics describe inspections.",
    "id": 409
  },
  {
    "domain": "ch3_review",
    "question": "A safety-critical project wants to find the maximum number of anomalies in its specification. It uses defined roles, checklists, entry and exit criteria, and collects metrics to improve its process. Which review type is being used?",
    "options": {
      "A": "Walkthrough",
      "B": "Inspection",
      "C": "Informal review",
      "D": "Technical review"
    },
    "answer": "B",
    "explanation": "Inspection is the most formal review type: it follows a defined process with rules and checklists, uses entry and exit criteria and collects metrics. Its primary objective is detecting the maximum number of anomalies.",
    "id": 410
  },
  {
    "domain": "ch3_review",
    "question": "Which review type is considered the most formal of the four?",
    "options": {
      "A": "Technical review, with peer experts and a trained moderator",
      "B": "Walkthrough, with an author presenting step by step",
      "C": "Informal review, with a short discussion between two colleagues over coffee",
      "D": "Inspection, with a defined process, rules, checklists and metrics"
    },
    "answer": "D",
    "explanation": "Inspection is the most formal review type. Technical reviews may be formal but not to the same degree, walkthroughs vary from informal to formal, and informal reviews have no defined process.",
    "id": 411
  },
  {
    "domain": "ch3_review",
    "question": "Which statement about individual review and meetings in a technical review is correct?",
    "options": {
      "A": "Both the individual review and the review meeting are optional",
      "B": "The meeting is required, while individual review is optional",
      "C": "Individual review is required, while the review meeting is optional",
      "D": "Individual review and the meeting are both required for the review to be valid"
    },
    "answer": "C",
    "explanation": "In a technical review, individual preparation by the reviewers is required, whereas holding a review meeting is optional. This differs from a walkthrough, where individual review before the session is not required.",
    "id": 412
  },
  {
    "domain": "ch3_review",
    "question": "A team plans a walkthrough of a new data model. Which statement about preparation is correct?",
    "options": {
      "A": "Individual review by every reviewer is required before the session",
      "B": "Reviewers may do individual review before the session, but it is not required",
      "C": "Individual review is forbidden because the author presents the whole model to the group",
      "D": "Individual review replaces the need for a session with the author"
    },
    "answer": "B",
    "explanation": "In a walkthrough, individual review before the session is optional. The author usually leads the session, which can take the form of scenarios, dry runs or simulations.",
    "id": 413
  },
  {
    "domain": "ch3_review",
    "question": "A walkthrough is held for a user story. The author reads through usage scenarios and simulates how a user would move through the screens. Which feature of walkthroughs does this show?",
    "options": {
      "A": "Walkthroughs follow a rigid checklist chosen by the moderator",
      "B": "Walkthroughs are performed by technical peers without the author",
      "C": "Walkthroughs are limited to source code and exclude other documents",
      "D": "Walkthroughs can take the form of scenarios, dry runs or simulations"
    },
    "answer": "D",
    "explanation": "A walkthrough may take the form of scenarios, dry runs or simulations, and is led by the author. It is not restricted to code and does not need a rigid checklist.",
    "id": 414
  },
  {
    "domain": "ch3_review",
    "question": "A team is reviewing an API design. Which group of participants is most suitable for a technical review of it?",
    "options": {
      "A": "Business sponsors who approve the project budget, scope and delivery timeline",
      "B": "Marketing staff who will later write the product brochure",
      "C": "External auditors who check the legal contracts with vendors",
      "D": "Technically qualified peers such as senior developers and an architect"
    },
    "answer": "D",
    "explanation": "Technical reviews are performed by technically qualified reviewers who are peers of the author and technical experts. Sponsors, marketing staff and contract auditors lack the technical depth the objectives of this review type need.",
    "id": 415
  },
  {
    "domain": "ch3_review",
    "question": "Which two objectives are typical for a technical review?",
    "options": {
      "A": "Educating new staff and motivating the author through a presentation",
      "B": "Gaining consensus and detecting potential defects",
      "C": "Collecting process metrics and estimating the cost of the project",
      "D": "Agreeing the release date and selecting the test environment"
    },
    "answer": "B",
    "explanation": "Technical reviews aim mainly at gaining consensus on technical decisions and detecting potential defects. Educating staff fits a walkthrough, while metrics-driven improvement is associated with inspection.",
    "id": 416
  },
  {
    "domain": "ch3_review",
    "question": "Which review technique gives reviewers little or no guidance and depends heavily on their individual skill, so several reviewers often report the same issue?",
    "options": {
      "A": "Checklist-based review",
      "B": "Perspective-based reading",
      "C": "Role-based review",
      "D": "Ad hoc review"
    },
    "answer": "D",
    "explanation": "In an ad hoc review, reviewers get little guidance, often read sequentially and rely on their own skill, which can produce duplicate findings. The other techniques supply structure through checklists, viewpoints or roles.",
    "id": 417
  },
  {
    "domain": "ch3_review",
    "question": "Reviewers receive a list of typical defects found in past interface specifications and check each item against the document. Which review technique is this?",
    "options": {
      "A": "Ad hoc review",
      "B": "Scenarios and dry runs",
      "C": "Checklist-based review",
      "D": "Role-based review"
    },
    "answer": "C",
    "explanation": "A checklist-based review is systematic: reviewers detect issues using checklists covering potential defects drawn from past experience. These checklists work best when they are specific to the type of work product.",
    "id": 418
  },
  {
    "domain": "ch3_review",
    "question": "Reviewers of a requirements document each take the viewpoint of a different stakeholder, such as end user, designer and tester, while reading. Which review technique is this?",
    "options": {
      "A": "Checklist-based review",
      "B": "Ad hoc review",
      "C": "Perspective-based reading",
      "D": "Scenarios and dry runs"
    },
    "answer": "C",
    "explanation": "In perspective-based reading, reviewers take different stakeholder viewpoints in individual review. Typical viewpoints include end user, marketing, designer, tester and operations.",
    "id": 419
  },
  {
    "domain": "ch3_review",
    "question": "Reviewers evaluate the specification from the standpoint of specific user types, for example an inexperienced user, a senior user and a system administrator. Which review technique is this?",
    "options": {
      "A": "Role-based review",
      "B": "Perspective-based reading",
      "C": "Checklist-based review",
      "D": "Ad hoc review"
    },
    "answer": "A",
    "explanation": "Role-based review evaluates the work product from the perspective of individual stakeholder roles, such as particular end user types or organizational roles like system administrator. It is related to perspective-based reading but centered on roles.",
    "id": 420
  },
  {
    "domain": "ch3_review",
    "question": "Reviewers are given structured guidelines on how to read a use case and are asked to walk through it as if the system were being used. Which review technique is this?",
    "options": {
      "A": "Ad hoc review",
      "B": "Checklist-based review",
      "C": "Scenarios and dry runs",
      "D": "Role-based review"
    },
    "answer": "C",
    "explanation": "Scenarios and dry runs give reviewers structured guidelines for reading the work product and support them in performing dry runs based on expected usage. Ad hoc review gives no such structure.",
    "id": 421
  },
  {
    "domain": "ch3_review",
    "question": "In addition to reading from a stakeholder's viewpoint, reviewers are asked to produce something from the work product, such as a draft acceptance test. Which technique asks for this?",
    "options": {
      "A": "Ad hoc review",
      "B": "Role-based review",
      "C": "Perspective-based reading",
      "D": "Checklist-based review"
    },
    "answer": "C",
    "explanation": "Perspective-based reading also asks reviewers to try to use the work product under review to generate artifacts derived from it, such as a draft acceptance test. That attempt helps expose gaps and defects.",
    "id": 422
  },
  {
    "domain": "ch3_review",
    "question": "A checklist for reviewing test cases was written five years ago and has never been revised. Which review success factor is being neglected?",
    "options": {
      "A": "Reviews should be integrated into the culture of the organization",
      "B": "Checklists should be up to date and relevant for the work product type",
      "C": "Participants should be given adequate time for individual review",
      "D": "Large work products should be divided into smaller parts"
    },
    "answer": "B",
    "explanation": "A success factor for checklist-based reviewing is keeping checklists current and suited to the type of work product. The other factors are valid but do not address an outdated checklist.",
    "id": 423
  },
  {
    "domain": "ch3_review",
    "question": "Reviewers report that they lost concentration while reading a 120-page specification in one sitting. Which action best follows review success factors?",
    "options": {
      "A": "Replace the individual review with a longer meeting for everyone",
      "B": "Add more reviewers so each person finds fewer defects",
      "C": "Divide the work product into smaller parts that are reviewed separately",
      "D": "Ask the author to shorten the document before a review can take place"
    },
    "answer": "C",
    "explanation": "A known success factor is splitting large work products into small parts so reviewers keep their concentration during individual review. Longer meetings or more people do not solve the loss of focus.",
    "id": 424
  },
  {
    "domain": "ch3_review",
    "question": "Reviewers received the document on Monday morning and the meeting is scheduled for Monday afternoon. Which review success factor is at risk?",
    "options": {
      "A": "The review type needs to be adapted to the experience of the author",
      "B": "The checklist needs more items about performance topics",
      "C": "The moderator needs a formal certificate to chair meetings",
      "D": "Participants need sufficient time to prepare for the review"
    },
    "answer": "D",
    "explanation": "Giving participants adequate time for preparation is a review success factor. A few hours is too little to read the document carefully and note potential defects.",
    "id": 425
  },
  {
    "domain": "ch3_review",
    "question": "A review is planned without any agreed target for when it counts as finished. Which success factor is missing?",
    "options": {
      "A": "Clear objectives and measurable exit criteria",
      "B": "Reviewers with identical skills and similar backgrounds",
      "C": "Support from external consultants outside the company",
      "D": "A review meeting for every single work product produced"
    },
    "answer": "A",
    "explanation": "Having clear objectives and measurable exit criteria is a core review success factor, because without them nobody can decide whether the review is complete. Identical reviewers, outside consultants and mandatory meetings are not required.",
    "id": 426
  },
  {
    "domain": "ch3_review",
    "question": "A project manager says that reviews are a waste of time and refuses to schedule hours for them in the iteration plan. Which success factor is missing?",
    "options": {
      "A": "Management support for the review process",
      "B": "Use of checklists that match the type of work product",
      "C": "Division of large documents into several smaller parts",
      "D": "Selection of an appropriate review technique for defects"
    },
    "answer": "A",
    "explanation": "Management support, including time and resources, is an organizational success factor for reviews. A manager who refuses to plan review time undermines the whole process, regardless of how good techniques and checklists are.",
    "id": 427
  },
  {
    "domain": "ch3_review",
    "question": "An organization uses defect counts from reviews to rank authors in annual performance appraisals. What is the most likely effect on the review process?",
    "options": {
      "A": "Reviewers will report fewer defects to protect the authors",
      "B": "Reviews will become faster because authors learn to write cleaner documents first",
      "C": "The need for a moderator will disappear from the process",
      "D": "Authors may become defensive and avoid submitting their work for review"
    },
    "answer": "D",
    "explanation": "Reviews need a positive, blame-free attitude: findings should be handled objectively and the author should not feel judged personally. Using findings in appraisals encourages authors to resist or avoid reviews.",
    "id": 428
  },
  {
    "domain": "ch3_review",
    "question": "A team chooses between an informal review, a walkthrough and an inspection for a mission-critical specification. Which success factor does choosing the right one address?",
    "options": {
      "A": "The work products need the same review type for consistency",
      "B": "The most formal type is the best choice for each project",
      "C": "The review type is decided by the author alone without consulting the other participants",
      "D": "The review type should suit the objectives, work product and participants"
    },
    "answer": "D",
    "explanation": "A success factor is selecting a review type that fits the review objectives, the type of work product and the participants. A single type for every case or an automatic choice of the most formal one ignores the context.",
    "id": 429
  },
  {
    "domain": "ch3_review",
    "question": "Four reviewers each need 2.5 hours for individual review. The following 1.5-hour meeting has five attendees: the four reviewers and a moderator. What is the total review effort in person-hours?",
    "options": {
      "A": "17.5 person-hours",
      "B": "16 person-hours",
      "C": "11.5 person-hours",
      "D": "20 person-hours"
    },
    "answer": "A",
    "explanation": "Individual review is 4 x 2.5 = 10 person-hours. The meeting is 5 x 1.5 = 7.5 person-hours. Together that is 17.5 person-hours. The other values leave out the moderator or count the meeting once.",
    "id": 430
  },
  {
    "domain": "ch3_review",
    "question": "A 60-page document is inspected by three reviewers who each read the whole document at 5 pages per hour. How many person-hours does the individual review take in total?",
    "options": {
      "A": "12 person-hours",
      "B": "20 person-hours",
      "C": "4 person-hours",
      "D": "36 person-hours"
    },
    "answer": "D",
    "explanation": "One reviewer needs 60 / 5 = 12 hours. Three reviewers each reading everything need 3 x 12 = 36 person-hours. Twelve counts only one reviewer, and 20 wrongly divides the pages among the three.",
    "id": 431
  },
  {
    "domain": "ch3_review",
    "question": "Which statement about metrics in an inspection is correct?",
    "options": {
      "A": "Metrics are collected to rank the authors by quality of work",
      "B": "Metrics are collected and used to improve the development and review process",
      "C": "Metrics are not collected because inspections are subjective",
      "D": "Metrics are collected for the author and discarded afterwards"
    },
    "answer": "B",
    "explanation": "Inspections follow a formal process in which metrics are gathered and used to improve both the software development process and the review process itself. Using them to rank people would damage the review culture.",
    "id": 432
  },
  {
    "domain": "ch3_review",
    "question": "In which review type is the use of checklists part of the formal rules, rather than something optional?",
    "options": {
      "A": "Inspection",
      "B": "Walkthrough",
      "C": "Informal review",
      "D": "Technical review"
    },
    "answer": "A",
    "explanation": "An inspection is based on rules and checklists as part of its formal process. In a technical review checklists are optional, and informal reviews and walkthroughs do not require them.",
    "id": 433
  },
  {
    "domain": "ch3_review",
    "question": "Which participant collates the potential defects found by the individual reviewers before the review meeting starts?",
    "options": {
      "A": "The manager",
      "B": "The author",
      "C": "The review leader",
      "D": "The scribe"
    },
    "answer": "D",
    "explanation": "The scribe collates the potential defects from the individual reviews and records new findings during the meeting. The author owns the work product and the manager provides resources.",
    "id": 434
  },
  {
    "domain": "ch3_review",
    "question": "A review of a specification found 18 defects in 45 pages. What was the defect density in defects per page?",
    "options": {
      "A": "2.5 defects per page",
      "B": "0.4 defects per page",
      "C": "0.04 defects per page",
      "D": "4.0 defects per page"
    },
    "answer": "B",
    "explanation": "Defect density here is 18 / 45 = 0.4 defects per page. The value 2.5 divides pages by defects, and the other values are off by a factor of ten.",
    "id": 435
  },
  {
    "domain": "ch3_review",
    "question": "Which statement correctly contrasts a walkthrough with an inspection?",
    "options": {
      "A": "A walkthrough requires entry and exit criteria, while an inspection does not",
      "B": "A walkthrough is led by the author, while an inspection is more formal",
      "C": "A walkthrough collects process metrics, while an inspection is held without them",
      "D": "A walkthrough is led by a manager, while an inspection is led by the author"
    },
    "answer": "B",
    "explanation": "Walkthroughs are usually led by the author and can be informal or formal. Inspections are the most formal type, with defined roles, rules, checklists, entry and exit criteria and metrics.",
    "id": 436
  },
  {
    "domain": "ch3_review",
    "question": "A reviewer says: \"I will read the document from start to finish and write down whatever looks wrong to me.\" Which review technique does this approach match?",
    "options": {
      "A": "Perspective-based reading",
      "B": "Ad hoc review",
      "C": "Checklist-based review",
      "D": "Scenarios and dry runs"
    },
    "answer": "B",
    "explanation": "Reading sequentially with no structure beyond personal judgment is the ad hoc technique. Its weakness is its dependence on the reviewer's skill and the likelihood of duplicate findings between reviewers.",
    "id": 437
  },
  {
    "domain": "ch3_review",
    "question": "A checklist-based review has a typical weakness. Which one is it?",
    "options": {
      "A": "Reviewers receive no guidance and work from their personal judgment and experience",
      "B": "Reviewers may focus on checklist items and overlook other defect types",
      "C": "Reviewers need to build a prototype before they can start",
      "D": "Reviewers need to be recruited from the end-user community"
    },
    "answer": "B",
    "explanation": "A checklist structures the review but can narrow attention to listed items so that other types of defects go unnoticed. That is why checklists should be maintained and complemented by other techniques.",
    "id": 438
  },
  {
    "domain": "ch3_review",
    "question": "Which statement about the individual review activity is correct?",
    "options": {
      "A": "The reviewers jointly fix the defects in a shared session",
      "B": "Each reviewer notes potential defects, recommendations and questions",
      "C": "The moderator assigns an owner and a status to each defect",
      "D": "The scope, objectives and exit criteria of the review are first defined here"
    },
    "answer": "B",
    "explanation": "Individual review is where reviewers examine the work product alone and record potential defects, recommendations and questions. Assigning defect ownership occurs in communication and analysis, and scope definition in planning.",
    "id": 439
  },
  {
    "domain": "ch3_review",
    "question": "A team lead wants a quick check of a short test plan by one colleague, with no meeting and low effort. Which review type is most appropriate?",
    "options": {
      "A": "Informal review",
      "B": "Inspection",
      "C": "Technical review with a trained moderator",
      "D": "Formal walkthrough with a scribe"
    },
    "answer": "A",
    "explanation": "An informal review is cheap and quick, with no defined process or meeting needed, so it suits a short document. The other types add roles, preparation and records that cost more than this goal warrants.",
    "id": 440
  },
  {
    "domain": "ch3_review",
    "question": "Which of the following is a typical objective of an inspection?",
    "options": {
      "A": "Providing training for staff who are new to the project",
      "B": "Allowing the author to demonstrate the finished product to a customer",
      "C": "Finding a quick consensus without a defined process",
      "D": "Detecting the maximum number of anomalies in the work product"
    },
    "answer": "D",
    "explanation": "The primary objectives of an inspection include detecting the maximum number of anomalies and evaluating quality, as well as educating reviewers and helping authors improve. Training and quick consensus fit other review types better.",
    "id": 441
  },
  {
    "domain": "ch3_review",
    "question": "A moderator in a technical review should preferably not be which person?",
    "options": {
      "A": "The author of the work product being reviewed",
      "B": "A senior engineer who is trained in facilitating reviews",
      "C": "A colleague from another team who knows the domain",
      "D": "A tester who has taken part in earlier review meetings"
    },
    "answer": "A",
    "explanation": "Technical reviews are ideally led by a trained moderator who is not the author, so that the author can listen to findings without also steering the discussion.",
    "id": 442
  },
  {
    "domain": "ch3_review",
    "question": "Which of the following is a benefit of holding a review meeting rather than relying only on individual reviews?",
    "options": {
      "A": "The work product is fixed during the meeting without the author",
      "B": "Participants can discuss and prioritize the potential defects together",
      "C": "Individual review becomes unnecessary for the later work products of the project",
      "D": "The exit criteria no longer need to be defined during planning"
    },
    "answer": "B",
    "explanation": "A meeting supports communication and analysis: reviewers discuss findings, filter out false alarms and agree on priorities. It does not replace individual review or the need for exit criteria.",
    "id": 443
  },
  {
    "domain": "ch3_review",
    "question": "A team uses a walkthrough to introduce a new architecture to developers who will implement it. Which objective of walkthroughs is the team using?",
    "options": {
      "A": "Counting defects in order to compare projects statistically",
      "B": "Proving that the architecture contains no defects",
      "C": "Educating the reviewers and gaining consensus on the approach",
      "D": "Replacing the testing of the implemented components later"
    },
    "answer": "C",
    "explanation": "Walkthroughs can be used to educate reviewers, gain consensus and generate new ideas. They cannot prove the absence of defects or replace later testing.",
    "id": 444
  },
  {
    "domain": "ch3_review",
    "question": "A reviewer from the user community reads the same requirements as a developer and a tester. Which success factor is the team applying when it invites such different people?",
    "options": {
      "A": "Reducing the number of defects by limiting the review to experts",
      "B": "Different perspectives help to find more kinds of defects",
      "C": "Making the review shorter by avoiding discussion of findings",
      "D": "Making sure the author alone judges which findings are valid"
    },
    "answer": "B",
    "explanation": "Involving reviewers with different viewpoints helps uncover different kinds of defects, which is the idea behind perspective-based and role-based approaches. Limiting the review to experts or letting the author alone decide reduces its value.",
    "id": 445
  },
  {
    "domain": "ch3_review",
    "question": "Which activity of the review process produces the defect reports for findings that need changes?",
    "options": {
      "A": "Fixing and reporting",
      "B": "Individual review",
      "C": "Initiate review",
      "D": "Planning"
    },
    "answer": "A",
    "explanation": "Defect reports for findings that require changes are created in fixing and reporting, together with defect fixes, status updates and metrics. Individual review produces only the reviewers' own notes.",
    "id": 446
  },
  {
    "domain": "ch3_review",
    "question": "A new team introduces reviews, but findings are delivered in a harsh tone and sometimes used to criticize people. Which action would best improve the success of the reviews?",
    "options": {
      "A": "Handle findings objectively and focus on the work, not the author",
      "B": "Remove the moderator so that no one limits the discussion",
      "C": "Let each reviewer decide the tone and style for their own comments",
      "D": "Hold the reviews without the author so that no one is offended"
    },
    "answer": "A",
    "explanation": "Review success depends on psychological factors: findings should be communicated objectively and constructively, with a focus on the work product, not the person. Removing the moderator or the author does not repair the culture.",
    "id": 447
  },
  {
    "domain": "ch3_review",
    "question": "What is a typical difference between a walkthrough and a technical review regarding who leads the session?",
    "options": {
      "A": "The author usually leads a walkthrough, while a trained moderator leads a technical review",
      "B": "The manager leads a walkthrough, whereas the author leads a technical review",
      "C": "A tester leads both types so that the sessions stay independent",
      "D": "The review leader leads a walkthrough, whereas nobody in particular leads a technical review"
    },
    "answer": "A",
    "explanation": "Walkthroughs are typically author-led, while technical reviews are led by a trained moderator who is not the author. The manager provides resources but does not lead the session.",
    "id": 448
  },
  {
    "domain": "ch3_review",
    "question": "In a review, a participant decides after the meeting whether the findings are within the agreed exit criteria, and the review is then closed. At which point can the work product be accepted?",
    "options": {
      "A": "When the first reviewer finishes the individual review",
      "B": "When the author agrees that the work product is good enough",
      "C": "When the number of reviewers reaches the planned figure",
      "D": "When the exit criteria are met, during fixing and reporting"
    },
    "answer": "D",
    "explanation": "Acceptance of the work product happens once the exit criteria are met, which is checked in fixing and reporting. The author's opinion or the reviewer count cannot replace measurable criteria.",
    "id": 449
  },
  {
    "domain": "ch3_review",
    "question": "Why is it useful for a review leader to estimate effort and timeframe during planning?",
    "options": {
      "A": "So that the authors can skip their own checks before the review",
      "B": "So that the defects found are counted in the project budget",
      "C": "So that the participants and the manager can reserve the necessary time",
      "D": "So that reviewers can decide how many defects they should report in total"
    },
    "answer": "C",
    "explanation": "Estimating effort and timeframe lets the manager and participants plan and allocate time for the review. It does not set defect quotas or replace the authors' own checks.",
    "id": 450
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A ticket system accepts an age between 0 and 120. Children (0 to 12), adults (13 to 64) and seniors (65 to 120) pay different fares. Ages below 0 or above 120 are rejected. How many tests are needed at minimum to reach 100 percent equivalence partitioning coverage with one value per partition?",
    "options": {
      "A": "Three tests, one for each of the three fare groups, and the rejected ages left out of the test set",
      "B": "Five tests, one for each of the three fare groups and one for each rejected side",
      "C": "Four tests, one per fare group plus one for a rejected age",
      "D": "Six tests, one for each end of the three fare groups"
    },
    "answer": "B",
    "explanation": "There are three valid partitions and two invalid ones (below 0 and above 120), so five partitions need five values. Three ignores the invalid partitions, and four merges the two distinct rejected ranges. Six counts group edges, which is boundary value analysis rather than partition coverage.",
    "id": 451
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "The password field accepts 8 to 16 characters. Which set of password lengths reaches 100 percent equivalence partitioning coverage with the fewest values?",
    "options": {
      "A": "8, 12 and 16",
      "B": "8, 9, 16 and 17",
      "C": "4, 7 and 20",
      "D": "7, 12 and 17"
    },
    "answer": "D",
    "explanation": "The partitions are shorter than 8, 8 to 16, and longer than 16. Lengths 7, 12 and 17 hit one each. The set 8, 12, 16 stays inside the valid partition. The set 8, 9, 16, 17 never tries a too-short password. The set 4, 7, 20 skips the valid partition.",
    "id": 452
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A shipping calculator has these partitions for the parcel weight: 0 kg or less (invalid), 0.1 to 2 kg, 2.1 to 10 kg, 10.1 to 30 kg, and over 30 kg (invalid). The tests use 0.5, 5, 12 and 40 kg. What equivalence partitioning coverage do they achieve?",
    "options": {
      "A": "60 percent, because the valid partitions are counted",
      "B": "75 percent, because four of the tests are different",
      "C": "100 percent, because every weight band has a test",
      "D": "80 percent, because four of five partitions are exercised"
    },
    "answer": "D",
    "explanation": "Coverage is exercised partitions divided by identified partitions. The four values hit four partitions, and the zero-or-less partition is missing, giving 4/5. Invalid partitions are part of the total, and the number of tests is not the numerator.",
    "id": 453
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "Which statement describes equivalence partitioning correctly?",
    "options": {
      "A": "Input values are grouped by the code branch that processes them, and each branch is covered by at least one test case",
      "B": "Every value inside a group is executed once to confirm that the group behaves uniformly",
      "C": "Input values are grouped into sets that the test object should treat alike, and each set is covered by at least one test",
      "D": "Values at the edges of each group are chosen to expose off-by-one mistakes in comparisons"
    },
    "answer": "C",
    "explanation": "Partitions come from the specified behaviour, and one representative value per partition is enough for coverage. Branch grouping describes white-box testing, running every value is exhaustive testing, and edge values describe boundary value analysis.",
    "id": 454
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "For which kinds of data can equivalence partitions be identified?",
    "options": {
      "A": "Inputs typed by users, since outputs and interface parameters have no usable groups",
      "B": "Numeric inputs, since text and time-related values cannot be split into groups",
      "C": "Inputs, outputs, internal values, time-related values and interface parameters",
      "D": "Inputs and internal values, since outputs are produced by the software and cannot be partitioned"
    },
    "answer": "C",
    "explanation": "The technique can partition any data that the test object processes or produces, including outputs and time values. Restricting it to user inputs, to numbers, or to inputs and internal values drops valid applications.",
    "id": 455
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A health portal defines these age partitions: below 0 (invalid), 0 to 17, 18 to 65, 66 to 120 and above 120 (invalid). A test suite uses the ages -5, 25, 30, 40 and 70. What equivalence partitioning coverage does it reach?",
    "options": {
      "A": "80 percent",
      "B": "40 percent",
      "C": "100 percent",
      "D": "60 percent"
    },
    "answer": "D",
    "explanation": "The values hit three of five partitions: below 0, 18 to 65 and 66 to 120. The ages 25, 30 and 40 all fall into the same partition, so they add no coverage. The partition 0 to 17 and the partition above 120 remain untested.",
    "id": 456
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "An order form has two independent inputs. The quantity accepts 1 to 99, and values below 1 or above 99 are rejected. The coupon field accepts either a valid code or an invalid code. Assume one test may use a value from each input at the same time. What is the minimum number of tests for 100 percent equivalence partitioning coverage of both inputs?",
    "options": {
      "A": "Three tests, because the quantity has three partitions and the coupon partitions can be paired with them",
      "B": "Five tests, because the partitions of both fields are added together and every partition needs its own separate test",
      "C": "Two tests, because every field needs a valid and an invalid case",
      "D": "Six tests, because every quantity partition meets every coupon partition"
    },
    "answer": "A",
    "explanation": "The quantity needs three tests. Each of them can carry a coupon value, and two coupon partitions are covered along the way. Adding the counts overstates the effort, and full combinations are a stronger criterion than partition coverage.",
    "id": 457
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A lender sorts applicants by monthly income: 0 to 999 (declined), 1,000 to 2,999 (small loan), 3,000 to 5,999 (medium loan) and 6,000 or more (large loan). Negative incomes are rejected. Which test value falls into a different partition than 2,999?",
    "options": {
      "A": "1,000",
      "B": "1,999",
      "C": "3,000",
      "D": "2,500"
    },
    "answer": "C",
    "explanation": "Income 3,000 starts the medium-loan partition, while 2,999 belongs to the small-loan partition. The values 1,000, 1,999 and 2,500 all lie in the same small-loan partition as 2,999.",
    "id": 458
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A field accepts whole numbers from 1 to 100. A tester runs the inputs 1, 50, 75 and 100. What equivalence partitioning coverage is reached?",
    "options": {
      "A": "67 percent",
      "B": "33 percent",
      "C": "100 percent",
      "D": "25 percent"
    },
    "answer": "B",
    "explanation": "The partitions are below 1, 1 to 100 and above 100. All four inputs fall into the valid partition, so only one of three partitions is exercised. The number of tests does not matter, only the partitions they reach.",
    "id": 459
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A function converts a score from 0 to 100 into a grade: A for 90 and above, B for 80 to 89, C for 70 to 79, and F below 70. Scores outside 0 to 100 are rejected. How many tests achieve 100 percent equivalence partitioning coverage with one value per partition?",
    "options": {
      "A": "Four tests",
      "B": "Five tests",
      "C": "Eight tests",
      "D": "Six tests"
    },
    "answer": "D",
    "explanation": "There are four valid partitions (A, B, C, F) and two invalid ones (below 0 and above 100). Four counts only the grades, five misses one of the rejected sides, and eight corresponds to boundary pairs instead.",
    "id": 460
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A clothing shop charges the same price for sizes S and M, a higher price for L, and a still higher price for XL. Any other size entry is rejected. How many equivalence partitions are sensible for the size input?",
    "options": {
      "A": "Five partitions: S, M, L, XL and the invalid sizes",
      "B": "Three partitions: S and M together, L, and XL",
      "C": "Two partitions: the valid sizes and the invalid sizes",
      "D": "Four partitions: S and M together, L, XL, and the invalid sizes"
    },
    "answer": "D",
    "explanation": "Partitions group values the specification treats alike. S and M are priced identically, so they share a partition, while L and XL have their own prices. The invalid entries form a fourth partition. Splitting S and M adds no information, and merging all valid sizes ignores the price rules.",
    "id": 461
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A webshop ships the same day when the order time is before 14:00 and the next working day from 14:00 onward. Times are entered on a 24-hour clock, and hours above 23 are rejected. How many equivalence partitions exist for the order time?",
    "options": {
      "A": "Three partitions",
      "B": "Two partitions",
      "C": "Four partitions",
      "D": "Five partitions"
    },
    "answer": "A",
    "explanation": "There is the same-day partition, the next-day partition and the invalid partition for hours above 23. Two leaves out the invalid entries, and four or five would split ranges the specification treats the same way.",
    "id": 462
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A tester must choose a test value from the valid partition 18 to 65. Which statement about the choice is correct?",
    "options": {
      "A": "The midpoint of the partition is the standard choice, because edge values belong to another technique",
      "B": "The lowest value of the partition is the standard choice, because defects cluster near the minimum",
      "C": "A different random member is needed in each run, because the same value would cause the pesticide paradox",
      "D": "Any value of the partition can represent it, because all members are expected to be processed in the same way"
    },
    "answer": "D",
    "explanation": "Equivalence partitioning assumes members of a partition behave alike, so one arbitrary member is a valid representative. No midpoint rule exists, and choosing edges is a separate technique. Varying values randomly is not required for coverage.",
    "id": 463
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "Which formula gives the coverage of equivalence partitioning?",
    "options": {
      "A": "Number of test cases executed divided by the total number of identified partitions",
      "B": "Number of values tested divided by the total number of possible input values",
      "C": "Number of partitions exercised by at least one test divided by the total number of identified partitions",
      "D": "Number of valid partitions exercised divided by the number of invalid partitions identified"
    },
    "answer": "C",
    "explanation": "Coverage measures how many of the identified partitions are touched. Counting test cases or values does not reflect partitions, and mixing valid with invalid partitions does not give a coverage ratio.",
    "id": 464
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A speed camera system sets fines as follows: 0 to 50 km/h no fine, 51 to 70 km/h 30 euros, 71 to 100 km/h 100 euros, over 100 km/h licence points. Negative speeds are rejected. The tests use 0, 60, 90 and 130 km/h. Which additional value completes equivalence partitioning coverage?",
    "options": {
      "A": "45 km/h",
      "B": "75 km/h",
      "C": "-3 km/h",
      "D": "101 km/h"
    },
    "answer": "C",
    "explanation": "The four values cover the no-fine, 30-euro, 100-euro and licence-point partitions. Only the negative-speed partition is untouched. The values 45, 75 and 101 belong to partitions that are already exercised.",
    "id": 465
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A username must have 3 to 12 characters and contain only letters or digits. A tester enters 'a#' to check both rules at once. The system reports only the length problem. What is the main weakness of this test design?",
    "options": {
      "A": "Using a two-character name wastes the valid partition, so the length rule is untested",
      "B": "Entering a special character is a boundary value, so equivalence partitioning does not apply",
      "C": "Combining two invalid values in one test can mask a check, so it stays unknown whether the character rule works",
      "D": "A single test covers one partition, so the combined input has no defined coverage"
    },
    "answer": "C",
    "explanation": "Test inputs with several invalid values may trigger only the first validation, hiding the others. Each invalid partition is therefore usually tested in its own test. The other statements misdescribe what the input shows and how partitions can be combined.",
    "id": 466
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A booking form lets users reserve 1 to 6 seats. Values of 0 or less, values above 6 and non-numeric text are all rejected. Which test set covers all partitions?",
    "options": {
      "A": "The values 1, 6, 7, 0, 8 and -3",
      "B": "0, 3, 9 and the text 'two'",
      "C": "2, 3, 4 and 5",
      "D": "-1, 0, 7 and 8"
    },
    "answer": "B",
    "explanation": "The partitions are zero or less, 1 to 6, above 6, and non-numeric. The chosen set touches each once. The set 1, 6, 7, 0 omits the text partition, and 2, 3, 4, 5 stays within the valid partition. The set -1, 0, 7, 8 has no valid value.",
    "id": 467
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "Where does a tester take the equivalence partitions from?",
    "options": {
      "A": "From the test basis, such as requirements, without needing the source code",
      "B": "From the branches of the code, because every branch outcome defines a group",
      "C": "From the defect history of the last release, because failures mark the groups",
      "D": "From the structure of the test automation framework, because each script covers a group"
    },
    "answer": "A",
    "explanation": "Equivalence partitioning is a black-box technique, so groups are derived from specified behaviour. Branch-based groups belong to white-box testing, and defect history or tooling structure are not sources of partitions.",
    "id": 468
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A team reaches 100 percent equivalence partitioning coverage on a date-of-birth field. What can be concluded?",
    "options": {
      "A": "Every identified partition was exercised, but defects at boundaries or in unidentified partitions may remain",
      "B": "The field is free of defects, because the possible input groups were checked",
      "C": "The boundary values were verified too, because partitions include their edges",
      "D": "The field is ready for release, because 100 percent coverage is the required exit level"
    },
    "answer": "A",
    "explanation": "The measure depends on the partitions the tester identified, and a single value per partition does not reveal boundary defects. Coverage is not a proof of correctness or a release criterion by itself.",
    "id": 469
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "Income tax is 0 percent up to 11,000 euros, 20 percent from 11,001 to 45,000 euros, and 40 percent above 45,000 euros. Negative incomes are rejected. Which pair of inputs lies in the same equivalence partition?",
    "options": {
      "A": "11,000 and 11,001",
      "B": "0 and 11,000",
      "C": "45,000 and 45,001",
      "D": "-1 and 0"
    },
    "answer": "B",
    "explanation": "Both 0 and 11,000 are taxed at 0 percent. The pairs 11,000 and 11,001 and 45,000 and 45,001 straddle a tax change, and -1 is rejected while 0 is accepted.",
    "id": 470
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "Which statement describes the relationship between boundary value analysis and equivalence partitioning?",
    "options": {
      "A": "Boundary value analysis replaces equivalence partitioning when the data are enumerated values",
      "B": "Equivalence partitioning extends boundary value analysis and adds the values inside the partitions of numeric ranges as well",
      "C": "Boundary value analysis extends equivalence partitioning and applies when the partitions are ordered, such as numeric ranges",
      "D": "Boundary value analysis is applied to unordered partitions such as payment methods or country codes"
    },
    "answer": "C",
    "explanation": "Boundary values only exist when partitions are ordered, so the technique builds on partitions and adds their edges. It does not replace partitioning, and unordered sets have no boundaries.",
    "id": 471
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A discount rule gives no discount for 0.01 to 49.99 euros, 5 percent for 50.00 to 199.99 euros and 10 percent from 200.00 euros up. Amounts of 0 or less are rejected. How many equivalence partitions result?",
    "options": {
      "A": "Three",
      "B": "Four",
      "C": "Five",
      "D": "Six"
    },
    "answer": "B",
    "explanation": "The three discount bands are valid partitions, and the amounts of 0 or less form one invalid partition. Three omits the invalid partition. Five and six split the open-ended band or count edges without a rule for it.",
    "id": 472
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A sensor driver accepts temperature readings from -40 to 85 degrees Celsius and discards others. A tester wants the value that belongs to the lower invalid partition. Which one is it?",
    "options": {
      "A": "-40",
      "B": "0",
      "C": "-41",
      "D": "86"
    },
    "answer": "C",
    "explanation": "-41 lies below the lowest accepted reading. The value -40 is the lowest valid reading, 0 is valid and 86 belongs to the upper invalid partition.",
    "id": 473
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A review of a test design finds that the tester created ten tests for a field with three valid partitions and two invalid partitions, using several values per partition. What does this say about equivalence partitioning coverage?",
    "options": {
      "A": "Coverage is 200 percent, because ten tests cover five partitions twice and the extra tests add credit for them",
      "B": "Coverage depends on the number of tests, so ten tests improve it over five",
      "C": "Coverage is 50 percent, because half of the tests cover a new partition",
      "D": "Coverage can still be 100 percent with five tests, so the extra tests add effort but no partition coverage"
    },
    "answer": "D",
    "explanation": "Coverage counts partitions, not tests. Once each partition has one value, further values from the same partition add no partition coverage, though they may serve other goals.",
    "id": 474
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A thermostat accepts target temperatures from 16 to 30 degrees Celsius. Which test values result from two-value boundary value analysis of the valid range?",
    "options": {
      "A": "16, 30",
      "B": "15, 17, 29, 31",
      "C": "15, 16, 17, 29, 30, 31",
      "D": "15, 16, 30, 31"
    },
    "answer": "D",
    "explanation": "Two-value boundary value analysis takes each boundary of the valid range and its closest neighbour in the adjacent partition, which gives 15, 16, 30, 31. Using only 16 and 30 skips the invalid neighbours. The inner neighbours belong to the three-value variant or to no technique.",
    "id": 475
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A hotel booking form accepts stays of 1 to 30 nights. Which values does two-value boundary value analysis select?",
    "options": {
      "A": "0, 1, 30, 31",
      "B": "1, 30",
      "C": "0, 2, 29, 31",
      "D": "0, 1, 2, 29, 30, 31"
    },
    "answer": "A",
    "explanation": "Two-value boundary value analysis takes each boundary of the valid range and its closest neighbour in the adjacent partition, which gives 0, 1, 30, 31. Using only 1 and 30 skips the invalid neighbours. The inner neighbours belong to the three-value variant or to no technique.",
    "id": 476
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A PIN code must have 4 to 8 digits. Which set of PIN lengths follows from two-value boundary value analysis?",
    "options": {
      "A": "4, 8",
      "B": "3, 5, 7, 9",
      "C": "3, 4, 5, 7, 8, 9",
      "D": "3, 4, 8, 9"
    },
    "answer": "D",
    "explanation": "Two-value boundary value analysis takes each boundary of the valid range and its closest neighbour in the adjacent partition, which gives 3, 4, 8, 9. Using only 4 and 8 skips the invalid neighbours. The inner neighbours belong to the three-value variant or to no technique.",
    "id": 477
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A discount field takes whole percentages from 5 to 25. Select the test values given by two-value boundary value analysis.",
    "options": {
      "A": "5, 25",
      "B": "4, 6, 24, 26",
      "C": "4, 5, 6, 24, 25, 26",
      "D": "4, 5, 25, 26"
    },
    "answer": "D",
    "explanation": "Two-value boundary value analysis takes each boundary of the valid range and its closest neighbour in the adjacent partition, which gives 4, 5, 25, 26. Using only 5 and 25 skips the invalid neighbours. The inner neighbours belong to the three-value variant or to no technique.",
    "id": 478
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "The alarm clock accepts minutes from 0 to 59. Which values does two-value boundary value analysis require for this range?",
    "options": {
      "A": "0, 59",
      "B": "-1, 0, 59, 60",
      "C": "-1, 1, 58, 60",
      "D": "-1, 0, 1, 58, 59, 60"
    },
    "answer": "B",
    "explanation": "Two-value boundary value analysis takes each boundary of the valid range and its closest neighbour in the adjacent partition, which gives -1, 0, 59, 60. Using only 0 and 59 skips the invalid neighbours. The inner neighbours belong to the three-value variant or to no technique.",
    "id": 479
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A file upload accepts sizes from 1 to 25 MB in whole megabytes. Which values form the two-value boundary test set?",
    "options": {
      "A": "1, 25",
      "B": "0, 1, 25, 26",
      "C": "0, 2, 24, 26",
      "D": "0, 1, 2, 24, 25, 26"
    },
    "answer": "B",
    "explanation": "Two-value boundary value analysis takes each boundary of the valid range and its closest neighbour in the adjacent partition, which gives 0, 1, 25, 26. Using only 1 and 25 skips the invalid neighbours. The inner neighbours belong to the three-value variant or to no technique.",
    "id": 480
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "An insurance product is sold to customers aged 18 to 65. Which ages does two-value boundary value analysis use?",
    "options": {
      "A": "17, 18, 65, 66",
      "B": "18, 65",
      "C": "17, 19, 64, 66",
      "D": "17, 18, 19, 64, 65, 66"
    },
    "answer": "A",
    "explanation": "Two-value boundary value analysis takes each boundary of the valid range and its closest neighbour in the adjacent partition, which gives 17, 18, 65, 66. Using only 18 and 65 skips the invalid neighbours. The inner neighbours belong to the three-value variant or to no technique.",
    "id": 481
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A planner accepts shifts of 4 to 12 hours. Which test values are produced by two-value boundary value analysis?",
    "options": {
      "A": "4, 12",
      "B": "3, 5, 11, 13",
      "C": "3, 4, 5, 11, 12, 13",
      "D": "3, 4, 12, 13"
    },
    "answer": "D",
    "explanation": "Two-value boundary value analysis takes each boundary of the valid range and its closest neighbour in the adjacent partition, which gives 3, 4, 12, 13. Using only 4 and 12 skips the invalid neighbours. The inner neighbours belong to the three-value variant or to no technique.",
    "id": 482
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A cart holds 1 to 99 items. Which test values result from three-value boundary value analysis of the valid range?",
    "options": {
      "A": "0, 1, 99, 100",
      "B": "0, 1, 2, 98, 99, 100",
      "C": "0, 1, 2, 99, 100, 101",
      "D": "1, 2, 98, 99"
    },
    "answer": "B",
    "explanation": "Three-value analysis tests each boundary with its two neighbours: 0, 1, 2, 98, 99, 100. The set 0, 1, 99, 100 is the two-value result. The lopsided set drops the neighbour below the upper limit and adds a value too far outside. The four inner values skip the invalid side.",
    "id": 483
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A passenger count of 1 to 9 is accepted per booking. Select the set that three-value boundary value analysis produces.",
    "options": {
      "A": "0, 1, 9, 10",
      "B": "0, 1, 2, 9, 10, 11",
      "C": "0, 1, 2, 8, 9, 10",
      "D": "1, 2, 8, 9"
    },
    "answer": "C",
    "explanation": "Three-value analysis tests each boundary with its two neighbours: 0, 1, 2, 8, 9, 10. The set 0, 1, 9, 10 is the two-value result. The lopsided set drops the neighbour below the upper limit and adds a value too far outside. The four inner values skip the invalid side.",
    "id": 484
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A password length of 8 to 20 characters is valid. Which values follow from three-value boundary value analysis?",
    "options": {
      "A": "7, 8, 9, 19, 20, 21",
      "B": "7, 8, 20, 21",
      "C": "7, 8, 9, 20, 21, 22",
      "D": "8, 9, 19, 20"
    },
    "answer": "A",
    "explanation": "Three-value analysis tests each boundary with its two neighbours: 7, 8, 9, 19, 20, 21. The set 7, 8, 20, 21 is the two-value result. The lopsided set drops the neighbour below the upper limit and adds a value too far outside. The four inner values skip the invalid side.",
    "id": 485
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A speed limit entry accepts 30 to 130 km/h. Which values does three-value boundary value analysis give?",
    "options": {
      "A": "29, 30, 31, 129, 130, 131",
      "B": "29, 30, 130, 131",
      "C": "29, 30, 31, 130, 131, 132",
      "D": "30, 31, 129, 130"
    },
    "answer": "A",
    "explanation": "Three-value analysis tests each boundary with its two neighbours: 29, 30, 31, 129, 130, 131. The set 29, 30, 130, 131 is the two-value result. The lopsided set drops the neighbour below the upper limit and adds a value too far outside. The four inner values skip the invalid side.",
    "id": 486
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A conference room booking allows 2 to 8 seats. Which set belongs to three-value boundary value analysis?",
    "options": {
      "A": "1, 2, 8, 9",
      "B": "1, 2, 3, 8, 9, 10",
      "C": "1, 2, 3, 7, 8, 9",
      "D": "2, 3, 7, 8"
    },
    "answer": "C",
    "explanation": "Three-value analysis tests each boundary with its two neighbours: 1, 2, 3, 7, 8, 9. The set 1, 2, 8, 9 is the two-value result. The lopsided set drops the neighbour below the upper limit and adds a value too far outside. The four inner values skip the invalid side.",
    "id": 487
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "An exam score is valid from 0 to 100. Which values does a tester use with three-value boundary value analysis?",
    "options": {
      "A": "-1, 0, 1, 99, 100, 101",
      "B": "-1, 0, 100, 101",
      "C": "-1, 0, 1, 100, 101, 102",
      "D": "0, 1, 99, 100"
    },
    "answer": "A",
    "explanation": "Three-value analysis tests each boundary with its two neighbours: -1, 0, 1, 99, 100, 101. The set -1, 0, 100, 101 is the two-value result. The lopsided set drops the neighbour below the upper limit and adds a value too far outside. The four inner values skip the invalid side.",
    "id": 488
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A shift planner allows 4 to 12 hours. Which test set follows from three-value boundary value analysis?",
    "options": {
      "A": "3, 4, 5, 11, 12, 13",
      "B": "3, 4, 12, 13",
      "C": "3, 4, 5, 12, 13, 14",
      "D": "4, 5, 11, 12"
    },
    "answer": "A",
    "explanation": "Three-value analysis tests each boundary with its two neighbours: 3, 4, 5, 11, 12, 13. The set 3, 4, 12, 13 is the two-value result. The lopsided set drops the neighbour below the upper limit and adds a value too far outside. The four inner values skip the invalid side.",
    "id": 489
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "The month field accepts 1 to 12. Which values result from three-value boundary value analysis?",
    "options": {
      "A": "0, 1, 12, 13",
      "B": "0, 1, 2, 11, 12, 13",
      "C": "0, 1, 2, 12, 13, 14",
      "D": "1, 2, 11, 12"
    },
    "answer": "B",
    "explanation": "Three-value analysis tests each boundary with its two neighbours: 0, 1, 2, 11, 12, 13. The set 0, 1, 12, 13 is the two-value result. The lopsided set drops the neighbour below the upper limit and adds a value too far outside. The four inner values skip the invalid side.",
    "id": 490
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A grade function maps scores to F (0 to 49), D (50 to 69), C (70 to 89) and A (90 to 100). Scores outside 0 to 100 are rejected. How many values does two-value boundary value analysis require for all partition edges?",
    "options": {
      "A": "Eight values",
      "B": "Twelve values",
      "C": "Ten values",
      "D": "Six values"
    },
    "answer": "C",
    "explanation": "There are six partitions in a row (below 0, four grades, above 100) and therefore five edges. Each edge needs two values, giving ten. Eight forgets one edge, and twelve counts a sixth edge that does not exist.",
    "id": 491
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "Parcels are priced by weight: 1 to 10 kg, 11 to 25 kg and 26 to 50 kg. Weights below 1 kg or above 50 kg are rejected. How many test values does two-value boundary value analysis need?",
    "options": {
      "A": "Eight values",
      "B": "Six values",
      "C": "Ten values",
      "D": "Four values"
    },
    "answer": "A",
    "explanation": "Five partitions in a row create four edges, and two values per edge give eight: 0, 1, 10, 11, 25, 26, 50, 51. Six leaves out an edge between valid bands, ten adds a nonexistent edge and four tests only the outer limits.",
    "id": 492
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A rule accepts a customer age of 18 or older. Ages under 18 are rejected, and there is no upper limit. How many values does two-value boundary value analysis give?",
    "options": {
      "A": "Four values, 17, 18, 120 and 121",
      "B": "Two values, 17 and 18",
      "C": "Three values, 17, 18 and 19",
      "D": "One value, 18"
    },
    "answer": "B",
    "explanation": "Only one boundary exists because the valid partition has no upper edge. Two-value analysis tests that edge and its neighbour in the other partition, which are 17 and 18. A second boundary would need a stated maximum.",
    "id": 493
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A spare part is free of charge when the order has fewer than 50 pieces. Orders of 50 or more pay a fee. Orders are at least 1 piece. Which values result from two-value boundary value analysis for the fee boundary?",
    "options": {
      "A": "50 and 51",
      "B": "49 and 50",
      "C": "49, 50 and 51",
      "D": "50 alone"
    },
    "answer": "B",
    "explanation": "The boundary lies between the last free quantity, 49, and the first charged quantity, 50. A neighbour above 50 is not on the other side of the boundary, and three values belong to the three-value variant.",
    "id": 494
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A rule accepts an integer account number of 100000 or higher, with a stated upper limit of 999999. Which statement is correct for three-value boundary value analysis of the valid range?",
    "options": {
      "A": "It uses six values: 99999, 100000, 100001, 999998, 999999 and 1000000",
      "B": "It uses four values: 99999, 100000, 999999 and 1000000",
      "C": "It uses six values: 99998, 99999, 100000, 999999, 1000000 and 1000001",
      "D": "It uses three values: 99999, 100000 and 100001"
    },
    "answer": "A",
    "explanation": "Each of the two boundaries is tested together with both neighbours, so six values result. The four-value list is the two-value result, the third lists two values beyond each side, and the last covers only the lower boundary.",
    "id": 495
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A tariff has three bands: up to 100 kWh, 101 to 500 kWh and more than 500 kWh. Consumption cannot be negative, and 0 is the smallest value. How many values does two-value boundary value analysis require?",
    "options": {
      "A": "Six values",
      "B": "Four values",
      "C": "Three values",
      "D": "Five values"
    },
    "answer": "B",
    "explanation": "Edges exist between the three bands only: 100 and 101, and 500 and 501. Since 0 is the smallest possible value and negatives are impossible, no lower edge exists. Six values would assume a lower edge, and three or five do not follow from edges times two.",
    "id": 496
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A field accepts 18 to 65. The tests use the ages 17, 18, 30 and 65. What two-value boundary coverage do they reach?",
    "options": {
      "A": "100 percent",
      "B": "50 percent",
      "C": "75 percent",
      "D": "25 percent"
    },
    "answer": "C",
    "explanation": "The two-value set for the range 18 to 65 is 17, 18, 65, 66, which has 4 values. The tests hit 3 of them, so coverage is 3/4, rounded to 75 percent. Values that are not boundary values add nothing to the count.",
    "id": 497
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A quantity field is valid from 1 to 50. A tester runs 0, 1, 25 and 51. What two-value boundary coverage is achieved?",
    "options": {
      "A": "100 percent",
      "B": "50 percent",
      "C": "75 percent",
      "D": "25 percent"
    },
    "answer": "C",
    "explanation": "The two-value set for the range 1 to 50 is 0, 1, 50, 51, which has 4 values. The tests hit 3 of them, so coverage is 3/4, rounded to 75 percent. Values that are not boundary values add nothing to the count.",
    "id": 498
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A password must have 8 to 20 characters. The tests have 7, 8, 9, 19, 20 and 21 characters. What three-value boundary coverage do they reach?",
    "options": {
      "A": "67 percent",
      "B": "83 percent",
      "C": "100 percent",
      "D": "50 percent"
    },
    "answer": "C",
    "explanation": "The three-value set for the range 8 to 20 is 7, 8, 9, 19, 20, 21, which has 6 values. The tests hit 6 of them, so coverage is 6/6, rounded to 100 percent. Values that are not boundary values add nothing to the count.",
    "id": 499
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "The valid range is 1 to 100. A tester executes 0, 1, 2, 99 and 100. What three-value boundary coverage is reached?",
    "options": {
      "A": "83 percent",
      "B": "100 percent",
      "C": "67 percent",
      "D": "50 percent"
    },
    "answer": "A",
    "explanation": "The three-value set for the range 1 to 100 is 0, 1, 2, 99, 100, 101, which has 6 values. The tests hit 5 of them, so coverage is 5/6, rounded to 83 percent. Values that are not boundary values add nothing to the count.",
    "id": 500
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A seat selector accepts 1 to 6. The tests use 0, 1, 3, 6 and 7. What two-value boundary coverage do they have?",
    "options": {
      "A": "100 percent",
      "B": "50 percent",
      "C": "75 percent",
      "D": "25 percent"
    },
    "answer": "A",
    "explanation": "The two-value set for the range 1 to 6 is 0, 1, 6, 7, which has 4 values. The tests hit 4 of them, so coverage is 4/4, rounded to 100 percent. Values that are not boundary values add nothing to the count.",
    "id": 501
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A discount percentage is valid from 5 to 25. The tests use 4, 5, 6, 24 and 26. What three-value boundary coverage is reached?",
    "options": {
      "A": "100 percent",
      "B": "67 percent",
      "C": "50 percent",
      "D": "83 percent"
    },
    "answer": "D",
    "explanation": "The three-value set for the range 5 to 25 is 4, 5, 6, 24, 25, 26, which has 6 values. The tests hit 5 of them, so coverage is 5/6, rounded to 83 percent. Values that are not boundary values add nothing to the count.",
    "id": 502
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A file size limit allows 1 to 25 MB. A tester used 1, 2, 24 and 25. What two-value boundary coverage results?",
    "options": {
      "A": "75 percent",
      "B": "25 percent",
      "C": "50 percent",
      "D": "100 percent"
    },
    "answer": "C",
    "explanation": "The two-value set for the range 1 to 25 is 0, 1, 25, 26, which has 4 values. The tests hit 2 of them, so coverage is 2/4, rounded to 50 percent. Values that are not boundary values add nothing to the count.",
    "id": 503
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "The accepted shift length is 4 to 12 hours. The tests use 3, 4, 8, 12 and 13. What two-value boundary coverage do they give?",
    "options": {
      "A": "50 percent",
      "B": "100 percent",
      "C": "75 percent",
      "D": "25 percent"
    },
    "answer": "B",
    "explanation": "The two-value set for the range 4 to 12 is 3, 4, 12, 13, which has 4 values. The tests hit 4 of them, so coverage is 4/4, rounded to 100 percent. Values that are not boundary values add nothing to the count.",
    "id": 504
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "The valid range is 10 to 20. The two-value test set so far contains 9, 10 and 21. Which value is needed to reach 100 percent two-value boundary coverage?",
    "options": {
      "A": "19",
      "B": "11",
      "C": "22",
      "D": "20"
    },
    "answer": "D",
    "explanation": "The two-value set is 9, 10, 20 and 21, so the upper boundary 20 is missing. The values 19 and 11 are inner neighbours of the three-value variant, and 22 lies beyond the neighbour.",
    "id": 505
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A field is valid from 100 to 500. The tests 99, 100 and 500 were run. Which single value completes two-value boundary coverage?",
    "options": {
      "A": "499",
      "B": "101",
      "C": "400",
      "D": "501"
    },
    "answer": "D",
    "explanation": "The set is 99, 100, 500 and 501, so only the neighbour above the upper limit is missing. The values 499 and 101 are inner neighbours, and 400 is an arbitrary inner value.",
    "id": 506
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A system accepts 1 to 12 months. The tests so far are 0, 1, 2, 11, 12 and 13 for three-value analysis. A colleague claims one value is missing. Which statement is right?",
    "options": {
      "A": "The value 6 is missing, because the middle of the range is untested",
      "B": "The value 14 is missing, because each upper boundary needs two outside values",
      "C": "Nothing is missing, because the six values are exactly the three-value set",
      "D": "The value -1 is missing, because three-value analysis needs a negative number"
    },
    "answer": "C",
    "explanation": "The three-value set of 1 to 12 is 0, 1, 2, 11, 12, 13, which is exactly what was run. A middle value is not a boundary, and extra values beyond the neighbour are not part of the technique.",
    "id": 507
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "The valid range is 3 to 9. A tester has 2, 3, 4 and 9 for three-value analysis. Which values are still missing?",
    "options": {
      "A": "10 alone",
      "B": "8 alone",
      "C": "8 and 10",
      "D": "5 and 10"
    },
    "answer": "C",
    "explanation": "The three-value set is 2, 3, 4, 8, 9 and 10. The neighbour below the upper boundary, 8, and the neighbour above it, 10, are missing. One of the two alone would leave coverage incomplete, and 5 is not a boundary.",
    "id": 508
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A rate is valid for 50 to 150 units. The tests 49, 50 and 151 exist. Which value should be added so that two-value boundary coverage becomes complete?",
    "options": {
      "A": "150",
      "B": "149",
      "C": "51",
      "D": "152"
    },
    "answer": "A",
    "explanation": "The needed set is 49, 50, 150 and 151, so the upper boundary itself is missing. The inner neighbours 149 and 51 belong to the three-value variant, and 152 is not a neighbour of the boundary.",
    "id": 509
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "The valid range is 0 to 255. A team has the two-value set minus the lower neighbour. Which value is that neighbour in an integer field?",
    "options": {
      "A": "1",
      "B": "-1",
      "C": "0",
      "D": "254"
    },
    "answer": "B",
    "explanation": "The neighbour of the lower boundary 0 in the invalid partition is -1. The value 1 is the inner neighbour, 0 is the boundary itself, and 254 lies next to the upper boundary.",
    "id": 510
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A field is valid for 1 to 10. How many more tests does three-value boundary value analysis need than two-value analysis?",
    "options": {
      "A": "One more test",
      "B": "Two more tests",
      "C": "Four more tests",
      "D": "No more tests"
    },
    "answer": "B",
    "explanation": "Two-value analysis uses 0, 1, 10 and 11, while three-value analysis adds 2 and 9 to reach six values. The difference is two. The extra neighbours exist at both boundaries.",
    "id": 511
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A tester has planned the six tests of three-value analysis for a range from 20 to 40. The schedule is cut, and the tester falls back to two-value analysis. Which tests are dropped?",
    "options": {
      "A": "21 and 39",
      "B": "19 and 41",
      "C": "20 and 40",
      "D": "19 and 21"
    },
    "answer": "A",
    "explanation": "Both techniques share 19, 20, 40 and 41. Only the inner neighbours 21 and 39 are exclusive to the three-value variant. The boundaries and their outer neighbours stay in the two-value set.",
    "id": 512
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A lead wants a smaller test set without leaving any boundary untested. For the valid range 1 to 31, which choice does that?",
    "options": {
      "A": "Three-value analysis with 0, 1, 2, 30, 31 and 32",
      "B": "Two-value analysis with 0, 1, 31 and 32",
      "C": "Equivalence partitioning with 15 alone",
      "D": "Three-value analysis with 1, 2, 30 and 31"
    },
    "answer": "B",
    "explanation": "Two-value analysis tests each boundary together with its neighbour in the adjacent partition using four values. The single mid-range value covers one partition, and the four-value variant using only inner values leaves out the invalid side.",
    "id": 513
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A tester compares two designs for a range from 5 to 15. Design one has 4, 5, 15, 16. Design two has 4, 5, 6, 14, 15, 16. Which statement is correct?",
    "options": {
      "A": "Design two is three-value analysis and finds defects at the inner neighbours that design one skips",
      "B": "Design two is two-value analysis and doubles the boundary coverage of design one",
      "C": "Design one is three-value analysis and misses the invalid neighbours of design two",
      "D": "Both designs reach the same boundary coverage because they share the same boundaries"
    },
    "answer": "A",
    "explanation": "The first design is two-value analysis and the second is three-value analysis, which adds 6 and 14. Both share the outer boundary tests, but only the second checks the first inner values, so they are not equivalent.",
    "id": 514
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A scale accepts weights of 0.5 to 5.0 kg with one decimal place. Which values result from two-value boundary value analysis?",
    "options": {
      "A": "0.4, 0.5, 5.0, 5.1",
      "B": "0.49, 0.5, 5.0, 5.01",
      "C": "0, 0.5, 5.0, 6",
      "D": "0.5, 0.6, 4.9, 5.0"
    },
    "answer": "A",
    "explanation": "With one decimal place the closest neighbours are 0.1 away from the limits, giving 0.4 and 5.1. Smaller steps ignore the stated precision, whole-number neighbours are too far away, and the last set uses inner neighbours.",
    "id": 515
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A price field is valid from 0.01 to 999.99 euros with two decimals. Which values does two-value boundary value analysis select?",
    "options": {
      "A": "0.01, 0.02, 999.98, 999.99",
      "B": "0.00, 0.01, 999.99, 1000.00",
      "C": "0.00, 0.01, 1000.00, 1000.01",
      "D": "-0.01, 0.01, 999.99, 1000.01"
    },
    "answer": "B",
    "explanation": "The smallest step is 0.01, so the neighbours are 0.00 and 1000.00. The second set holds the inner neighbours, the third misplaces the lower neighbour, and the last uses wrong steps.",
    "id": 516
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A dosage calculator accepts 2.5 to 7.5 mg in steps of 0.5 mg. Which values does three-value boundary value analysis use?",
    "options": {
      "A": "2.4, 2.5, 2.6, 7.4, 7.5, 7.6",
      "B": "2.0, 2.5, 7.5, 8.0",
      "C": "2.5, 3.0, 7.0, 7.5",
      "D": "2.0, 2.5, 3.0, 7.0, 7.5, 8.0"
    },
    "answer": "D",
    "explanation": "The step size defines the neighbours, so they are 0.5 away. Steps of 0.1 do not match the stated granularity. The four-value list is the two-value set, and the last one uses inner values only.",
    "id": 517
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "How many values does three-value boundary value analysis use for each boundary?",
    "options": {
      "A": "Two, the boundary value and its neighbour in the adjacent partition",
      "B": "Three, the boundary value and two values from the partition's middle",
      "C": "Two, the lower and the upper limit of the valid partition",
      "D": "Three, the boundary value and both of its neighbours"
    },
    "answer": "D",
    "explanation": "Three-value analysis takes the boundary and the closest values on each side. The two-value variant uses the boundary and the neighbour across it. Middle values and limit pairs are not part of either variant.",
    "id": 518
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "Why does boundary value analysis often find defects that a single value per partition does not?",
    "options": {
      "A": "Values at the edge are processed by more code than values inside the partition",
      "B": "Edge values are the ones that a specification describes in the most detail",
      "C": "Mistakes in comparison operators or loop limits show up at the edge of a partition",
      "D": "Edge values stress memory and response time more than inner values"
    },
    "answer": "C",
    "explanation": "Programmers often write a wrong operator or an off-by-one limit, which only changes the outcome at the edge. The code path itself is not larger, specifications describe inner values as well, and load is unrelated.",
    "id": 519
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "For which of the following inputs is boundary value analysis applicable?",
    "options": {
      "A": "A delivery time field that accepts 1 to 14 days",
      "B": "A payment method list with card, invoice and transfer",
      "C": "A country selection based on the shipping region",
      "D": "A user role with admin, editor and reader"
    },
    "answer": "A",
    "explanation": "Boundaries exist only when the partitions are ordered, as with a numeric range. Payment methods, countries and roles have no order, so there is no edge between them.",
    "id": 520
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "Which formula is the coverage of two-value boundary value analysis?",
    "options": {
      "A": "Number of partitions exercised divided by the number of boundary values",
      "B": "Number of tests executed divided by the number of boundaries identified",
      "C": "Number of boundary values exercised divided by the total number of identified boundary values",
      "D": "Number of boundary values in valid partitions divided by those in invalid ones"
    },
    "answer": "C",
    "explanation": "Coverage compares the identified boundary values with those that were exercised. Mixing partitions in, counting tests, or comparing valid with invalid values does not give a coverage ratio.",
    "id": 521
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "The two-value set for the range 1 to 10 (0, 1, 10, 11) has been run, and no defect was found. Which defect could still be present?",
    "options": {
      "A": "The software accepts the value 11 by mistake",
      "B": "The software rejects the value 1 by mistake",
      "C": "The software accepts the value 0 by mistake",
      "D": "The software rejects the value 9 by mistake"
    },
    "answer": "D",
    "explanation": "The value 9 is an inner neighbour that only three-value analysis would check. Accepting 11 or 0, or rejecting 1, would have shown in the executed tests.",
    "id": 522
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "When does a tester prefer three-value boundary value analysis over two-value analysis?",
    "options": {
      "A": "When the partitions are unordered and a neighbour has to be guessed from the order of the values",
      "B": "When a defect might hide at the first inside value and the higher risk justifies more tests",
      "C": "When the specification contains no upper limit for the valid range",
      "D": "When the same coverage has to be reached with fewer test cases"
    },
    "answer": "B",
    "explanation": "Three-value analysis is stricter and costs more tests, so it fits higher-risk fields. It needs ordered data like the other variant, an open range lacks one edge, and it never reduces the number of tests.",
    "id": 523
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "The specification says: customers under 18 are declined and customers of 18 or older are accepted. The code reads age > 18. Which test input reveals the defect?",
    "options": {
      "A": "17",
      "B": "18",
      "C": "19",
      "D": "30"
    },
    "answer": "B",
    "explanation": "The code wrongly declines the boundary value 18. The values 17 and 19 behave as specified under both the correct and the faulty condition, and 30 is far from the edge.",
    "id": 524
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "The specification allows up to 100 items per order. The code reads items < 100. Which input exposes the defect?",
    "options": {
      "A": "99",
      "B": "100",
      "C": "101",
      "D": "50"
    },
    "answer": "B",
    "explanation": "The valid maximum 100 is rejected by the faulty comparison. The values 99 and 50 are accepted correctly, and 101 is rejected under both conditions.",
    "id": 525
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A password needs at least 8 characters. The code checks length >= 7. Which test reveals the defect?",
    "options": {
      "A": "A password of 7 characters",
      "B": "A password of 8 characters",
      "C": "A password of 9 characters",
      "D": "A password of 6 characters"
    },
    "answer": "A",
    "explanation": "The faulty condition accepts 7 characters, but the specification rejects them. Lengths 8 and 9 are accepted correctly, and 6 is rejected correctly under both conditions.",
    "id": 526
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A coupon is valid for orders from 20 to 80 euros. The code checks amount > 20 and amount <= 80. Which two values together show the defect and the correct behaviour at the other boundary?",
    "options": {
      "A": "19 and 81",
      "B": "21 and 79",
      "C": "20 and 81",
      "D": "20 and 80"
    },
    "answer": "D",
    "explanation": "The value 20 is wrongly refused, while 80 is accepted correctly, which shows both limits are checked. The pair 19 and 81 is rejected in both versions, and the inner pair is accepted in both.",
    "id": 527
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A booking tool accepts appointment lengths from 15 to 120 minutes in steps of 5 minutes. Which values does two-value boundary value analysis select?",
    "options": {
      "A": "14, 15, 120, 121",
      "B": "15, 20, 115, 120",
      "C": "10, 15, 20, 120",
      "D": "10, 15, 120, 125"
    },
    "answer": "D",
    "explanation": "The step of 5 minutes defines the closest neighbours, so they are 10 and 125. Neighbours one minute away are not valid inputs of the field, the third set holds inner neighbours, and the last omits the upper outside value.",
    "id": 528
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A frost warning is shown when the integer temperature is below 0 degrees Celsius, and no warning is shown from 0 degrees upward. Which values does two-value boundary value analysis use at this boundary?",
    "options": {
      "A": "0 and 1",
      "B": "-1, 0 and 1",
      "C": "0 alone",
      "D": "-1 and 0"
    },
    "answer": "D",
    "explanation": "The boundary lies between the last warning value, -1, and the first value without warning, 0. A pair above zero does not straddle the edge, and three values belong to the other variant.",
    "id": 529
  },
  {
    "domain": "ch4_bb_ep_bva",
    "question": "A payment service handles Visa and Mastercard in the same way, applies a fee to American Express, and rejects all other card brands. Which equivalence partitions are sensible?",
    "options": {
      "A": "Visa, Mastercard, American Express and other brands, each separately",
      "B": "Valid card brands together and other brands",
      "C": "Visa and Mastercard together, American Express, and other brands",
      "D": "Visa and Mastercard together and American Express, with other brands left untested"
    },
    "answer": "C",
    "explanation": "Brands that the specification treats alike belong in one partition, and the fee changes the behaviour for American Express. Rejected brands form an invalid partition that still needs a test. Splitting equal brands adds no information.",
    "id": 530
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A decision table for a ticket-pricing rule uses three Boolean conditions: customer is a member, customer is a student, and purchase is made online. How many rules (columns) does the full, uncollapsed table contain?",
    "options": {
      "A": "9 rules",
      "B": "6 rules",
      "C": "3 rules",
      "D": "8 rules"
    },
    "answer": "D",
    "explanation": "With n Boolean conditions the full table has 2 to the power n columns, here 2 x 2 x 2 = 8. The other numbers come from adding or from treating the condition as three-valued, which does not match the stated Boolean conditions.",
    "id": 531
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A full decision table has four Boolean conditions. How many rules does it have before any collapsing is applied?",
    "options": {
      "A": "12 rules",
      "B": "4 rules",
      "C": "16 rules",
      "D": "8 rules"
    },
    "answer": "C",
    "explanation": "Each added Boolean condition doubles the number of combinations, so four conditions give 2 x 2 x 2 x 2 = 16 rules. Doubling the count of conditions or multiplying by three does not reflect how combinations multiply.",
    "id": 532
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A tester has built a decision table with 12 feasible rules. The executed test cases exercise 9 different rules, and two of these tests happen to hit the same rule. What decision table coverage has been achieved?",
    "options": {
      "A": "75 percent",
      "B": "100 percent",
      "C": "67 percent",
      "D": "83 percent"
    },
    "answer": "A",
    "explanation": "Coverage is the number of rules exercised by at least one test divided by the total number of feasible rules: 9 / 12 = 75 percent. A rule hit twice still counts once, and using every condition value somewhere does not mean every rule has been run.",
    "id": 533
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "Two columns of a decision table have identical entries for the conditions Customer is premium and Order is above 100, but they differ in the third condition, Coupon applied. Both columns lead to exactly the same actions. What can the tester do to simplify the table?",
    "options": {
      "A": "Delete one of the two columns, because duplicated actions mean the second rule was entered by mistake",
      "B": "Move the Coupon condition into the action section because it has no effect",
      "C": "Keep both rules and add a new condition so that the actions become different",
      "D": "Merge them into one rule with a dash for the Coupon condition"
    },
    "answer": "D",
    "explanation": "When a condition is irrelevant for a combination, the rules can be collapsed and the entry replaced by a dash, which means the value does not matter. Deleting one column would lose a valid combination, and conditions do not become actions.",
    "id": 534
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "In a decision table for a car rental company, the combinations Customer under 21 = true and Customer has senior discount = true cannot occur in reality. How should the tester treat the rules that contain this combination?",
    "options": {
      "A": "Treat them as irrelevant and fill the condition entries with dashes",
      "B": "Keep them in the total and write test cases using invalid data to reach 100 percent",
      "C": "Mark them as infeasible and leave them out of the total used to calculate coverage",
      "D": "Delete the senior discount condition from the table to avoid the problem"
    },
    "answer": "C",
    "explanation": "Combinations that cannot happen are infeasible rules and do not count toward the coverage denominator. A dash means the condition is irrelevant, which is a different statement, and removing the condition would damage the rest of the table.",
    "id": 535
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A requirement states: orders under 50 euros pay 5 euros shipping, orders from 50 up to 200 euros pay 2 euros shipping, and orders above 200 euros ship free. In a decision table, the condition Order value takes one of these three ranges. What kind of condition entry is this?",
    "options": {
      "A": "An extended entry",
      "B": "A guard entry",
      "C": "A limited entry",
      "D": "A collapsed entry"
    },
    "answer": "A",
    "explanation": "Limited-entry conditions are Boolean, while extended-entry conditions may hold several values or ranges. Guards belong to state transition models, and collapsing refers to merging rules, not to the kind of value in a cell.",
    "id": 536
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "In a decision table, what does one column in the rule section represent when the table is used to derive test cases?",
    "options": {
      "A": "A single input value taken from one equivalence partition with its expected output",
      "B": "A combination of condition values with the actions expected for it",
      "C": "A state of the test object together with the events that leave it",
      "D": "A group of test cases that share one test charter and session"
    },
    "answer": "B",
    "explanation": "Each rule pairs a combination of conditions with the resulting actions, and at least one test is designed for each rule. Partitions, states and charters belong to other techniques.",
    "id": 537
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A team tests a discount module whose behavior depends on several independent business rules that interact. Which technique is most suited to check the combinations of these rules in a systematic way?",
    "options": {
      "A": "Decision table testing",
      "B": "Error guessing",
      "C": "Statement testing",
      "D": "Boundary value analysis"
    },
    "answer": "A",
    "explanation": "Decision table testing is designed for logic where the combination of conditions drives the outcome. Boundary value analysis looks at single ranges, and the other two are not aimed at systematic combination coverage.",
    "id": 538
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "While completing a full decision table for an insurance premium calculator, a tester finds one combination of conditions for which the specification states no action. What does this most likely show?",
    "options": {
      "A": "A defect in the test object that is already visible in the table and needs a failure report",
      "B": "A sign that the table should be collapsed using a dash",
      "C": "An infeasible rule that can be left out of the coverage count",
      "D": "A gap in the specification that should be clarified before test cases are finalized"
    },
    "answer": "D",
    "explanation": "Building a full table forces the tester to consider every combination, so a missing action points to an incomplete requirement. Nothing has been executed yet, so it is not an observed defect, and the combination is feasible, so it cannot simply be excluded.",
    "id": 539
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "Two columns of a decision table contain exactly the same condition entries but lead to different actions. What is the most reasonable interpretation?",
    "options": {
      "A": "The actions should be moved into the condition section to remove the conflict between the two columns of the table",
      "B": "The specification is contradictory for this combination and needs to be clarified with the stakeholders",
      "C": "One column represents an invalid test case and should be excluded from coverage",
      "D": "The columns can be merged, because rules with the same conditions are redundant"
    },
    "answer": "B",
    "explanation": "The same condition combination cannot lead to two different outcomes, so the requirement is ambiguous or inconsistent. Merging would silently hide the conflict, and relabeling sections does not resolve what the system should do.",
    "id": 540
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A decision table has 3 Boolean conditions. After collapsing, it contains 5 rules, all of them feasible. What is the minimum number of test cases needed to reach 100 percent decision table coverage?",
    "options": {
      "A": "5 test cases, one for each rule in the collapsed table",
      "B": "3 test cases, one for each condition in the table",
      "C": "10 test cases, because each rule needs one true and one false check",
      "D": "8 test cases, because the uncollapsed table is what has to be covered"
    },
    "answer": "A",
    "explanation": "Coverage is measured against the rules of the table in use, and one test per rule is the minimum. The count of conditions or the uncollapsed size does not set the minimum.",
    "id": 541
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A loan rule reads: approve if the applicant has stable income and no open default; refer to a manager if the applicant has stable income but an open default; decline if there is no stable income. Which column of the decision table with conditions Stable income and Open default gives Refer to manager?",
    "options": {
      "A": "Stable income = false, Open default = true",
      "B": "Stable income = false, Open default = false",
      "C": "Stable income = true, Open default = true",
      "D": "Stable income = true, Open default = false"
    },
    "answer": "C",
    "explanation": "A referral applies only when the income is stable but a default is open. The true and false combination leads to approval, and both rules without stable income lead to a decline.",
    "id": 542
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A decision table has two conditions: Account active and Balance sufficient, both Boolean. The rule for Account active = true and Balance sufficient = true says: execute transfer. What is the expected action for the test case Account active = false, Balance sufficient = true, if the specification declares that inactive accounts reject any transfer?",
    "options": {
      "A": "Execute the transfer and mark the account for review",
      "B": "Reject the transfer",
      "C": "Hold the transfer until the account is reactivated",
      "D": "Execute the transfer, because the balance is sufficient"
    },
    "answer": "B",
    "explanation": "The specification says that an inactive account rejects transfers, so the balance does not matter for this rule. The table entry for Balance sufficient in this column could even be a dash.",
    "id": 543
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A tester compares equivalence partitioning with decision table testing for a screen with five interacting rules. Which statement best describes the difference?",
    "options": {
      "A": "Decision table testing is a white-box technique, while equivalence partitioning is black-box",
      "B": "Decision table testing finds failures, while equivalence partitioning finds defects in the code",
      "C": "Decision table testing needs the source code, while equivalence partitioning needs the requirements",
      "D": "Decision table testing covers combinations of conditions"
    },
    "answer": "D",
    "explanation": "Both are black-box techniques based on the specification. The key difference is that decision tables handle the interaction of conditions, and partitioning divides the values of an input.",
    "id": 544
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A decision table has three conditions. The first two are Boolean, and the third, Delivery region, can be Domestic, European or Overseas. How many rules does the full table have?",
    "options": {
      "A": "8 rules",
      "B": "6 rules",
      "C": "12 rules",
      "D": "7 rules"
    },
    "answer": "C",
    "explanation": "The number of rules in a full table is the product of the number of values of each condition: 2 x 2 x 3 = 12. Adding the values would undercount the combinations.",
    "id": 545
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "The rules Student = true, Age under 12 = true, Price = reduced and Student = false, Age under 12 = true, Price = reduced appear in a table. What simplification is possible?",
    "options": {
      "A": "One rule with Age under 12 = true and a dash for Student",
      "B": "No simplification is possible for these two rules",
      "C": "Two rules with new action entries, because the student status was not tested",
      "D": "One rule with Age under 12 = false, because the table can be reversed"
    },
    "answer": "A",
    "explanation": "Rules that differ in only one condition and share the same actions can be combined with a dash for that condition. The age condition must stay as specified.",
    "id": 546
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A table with four Boolean conditions is collapsed. One resulting rule shows true, dash, dash, false. Which rules of the full table does this single column stand for?",
    "options": {
      "A": "8 rules of the full table",
      "B": "2 rules of the full table",
      "C": "4 rules of the full table",
      "D": "1 rule of the full table"
    },
    "answer": "C",
    "explanation": "A dash stands for both true and false, so two dashes cover 2 x 2 = 4 combinations of the full table. Those combinations lead to the same actions in this rule.",
    "id": 547
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "Which of the following belongs in the upper part of a decision table, above the rules and actions section?",
    "options": {
      "A": "The expected results, written as rows filled with true or false",
      "B": "The conditions, written as rows and filled with values for each rule",
      "C": "The test data created for each rule",
      "D": "The list of states of the test object"
    },
    "answer": "B",
    "explanation": "A decision table lists conditions in the top rows and actions in the lower rows. Expected results appear as action entries, and states belong to state transition testing.",
    "id": 548
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A tester designs one test case per rule of a decision table. For a rule that triggers the actions Send confirmation and Reserve stock, what must the test case check?",
    "options": {
      "A": "That both actions occur and that no other actions from the table occur for these inputs",
      "B": "That the input values lie on a partition boundary",
      "C": "That the conditions are true, since the actions are implied by the rule and need no check in the test",
      "D": "That the first action occurs, since the second follows from it"
    },
    "answer": "A",
    "explanation": "A rule defines the complete set of actions, so the test must verify the expected ones and the absence of unexpected ones. Checking only one action leaves the other unverified.",
    "id": 549
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A tester notes that a decision table has 5 conditions, which results in 32 rules before collapsing. Why is collapsing the table usually useful?",
    "options": {
      "A": "It converts conditions into actions so fewer inputs are needed",
      "B": "It increases coverage because collapsed rules count twice",
      "C": "It shortens the table and the test set while keeping the key combinations",
      "D": "It removes the need for expected results in the remaining test cases"
    },
    "answer": "C",
    "explanation": "Collapsing merges rules in which some conditions do not change the outcome, so the table and the test set stay manageable. Coverage per rule and the need for expected results do not change.",
    "id": 550
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "In a decision table, a cell in the condition section contains N/A while another contains a dash. How are the two entries interpreted?",
    "options": {
      "A": "N/A marks a combination that is not feasible",
      "B": "N/A marks an extended entry, while a dash marks a limited entry",
      "C": "Both mean the same thing and can be swapped in the table",
      "D": "N/A marks a condition that was not tested, while a dash marks a failed test"
    },
    "answer": "A",
    "explanation": "Infeasible combinations are excluded from coverage, whereas dashes mean either value leads to the same actions. The two symbols have different meanings.",
    "id": 551
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A decision table with 16 feasible rules is tested. After the first test cycle, 12 rules have been exercised. In the next cycle, 3 more rules are exercised. What is the decision table coverage after both cycles?",
    "options": {
      "A": "75 percent",
      "B": "81 percent",
      "C": "100 percent",
      "D": "93.75 percent"
    },
    "answer": "D",
    "explanation": "Coverage accumulates across cycles: (12 + 3) / 16 = 93.75 percent, and a single rule is still missing. Close to complete is not the same as complete.",
    "id": 552
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A tester receives this rule set for a gym app: a free trial is offered if the user is new and has not used a code; a 20 percent discount if the user is new and has used a code; no offer for returning users. With two Boolean conditions, how many columns does the collapsed table need if returning users are handled with a dash for the code condition?",
    "options": {
      "A": "2 columns, because two different actions exist",
      "B": "3 columns: new without code, new with code",
      "C": "6 columns, because each action needs its own pair of rules",
      "D": "4 columns, because two Boolean conditions give four combinations"
    },
    "answer": "B",
    "explanation": "Returning users get no offer regardless of the code, so two full-table rules merge into one, giving three columns. The actions are not what determines the column count.",
    "id": 553
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "Which technique category does decision table testing belong to?",
    "options": {
      "A": "Static test techniques",
      "B": "Experience-based test techniques",
      "C": "White-box test techniques",
      "D": "Black-box test techniques"
    },
    "answer": "D",
    "explanation": "Decision table testing derives tests from specified conditions and actions, without using the code structure. It is therefore a black-box technique.",
    "id": 554
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A team wants to add a new Boolean condition, Promotional period, to a decision table that currently has 6 feasible rules and no infeasible ones. What is the size of the new full table?",
    "options": {
      "A": "8 rules",
      "B": "7 rules",
      "C": "6 rules",
      "D": "12 rules"
    },
    "answer": "D",
    "explanation": "Adding a Boolean condition doubles the number of combinations: 6 x 2 = 12. Collapsing may later reduce this again if the new condition is irrelevant in some rules.",
    "id": 555
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A hotel booking rule states: a room is confirmed if the dates are available and the payment is valid; if the dates are available but the payment is not valid, the booking is held for 24 hours; if the dates are not available, the booking is rejected. How many different action outcomes does this table contain?",
    "options": {
      "A": "4 outcomes: one for each combination of the two conditions",
      "B": "1 outcome: the booking, whatever the conditions",
      "C": "2 outcomes: accepted and rejected",
      "D": "3 outcomes: confirmed, held for 24 hours and rejected"
    },
    "answer": "D",
    "explanation": "Two conditions give four combinations in the full table, but the two combinations with unavailable dates share the rejected action, so three distinct outcomes remain.",
    "id": 556
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "Which test result for a rule in a decision table should be recorded as a failure?",
    "options": {
      "A": "The system performs a different action than the one listed for that rule",
      "B": "The rule contains a dash for one condition",
      "C": "The tester needed two test cases for one rule",
      "D": "The test uses a combination that also appears in another rule"
    },
    "answer": "A",
    "explanation": "A failure is a deviation between actual and expected behavior; the expected behavior comes from the actions in the rule. Merged rules and dashes are table notation, not failures.",
    "id": 557
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A test analyst fills in a decision table with conditions C1, C2 and C3. Rules R1 and R4 lead to the identical action set, and they differ only in C2 and C3. Can R1 and R4 be merged?",
    "options": {
      "A": "Yes, because the two rules lead to the same action set",
      "B": "Yes, because merging depends on the action set matching, not on the conditions",
      "C": "No, because the rules differ in two conditions and merging would leave combinations uncovered",
      "D": "No, because merging is done at the end of testing rather than in the table"
    },
    "answer": "C",
    "explanation": "Rules can be merged when they differ in a single condition (or in conditions that together cover the full set of values). Two rules that differ in two conditions leave other combinations unaccounted for.",
    "id": 558
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A tester wants to know how many test cases are needed for a decision table with 4 Boolean conditions where 3 combinations are infeasible, and no merging has been done. What is the minimum number of tests for full coverage?",
    "options": {
      "A": "16 tests",
      "B": "3 tests",
      "C": "13 tests",
      "D": "7 tests"
    },
    "answer": "C",
    "explanation": "Only feasible rules count, so 16 - 3 = 13 tests are the minimum, one per feasible rule.",
    "id": 559
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "What is the main benefit of using a decision table when a requirement is described as several lengthy paragraphs of business rules?",
    "options": {
      "A": "It replaces the need for expected results by showing actual results",
      "B": "It reduces the testing effort by removing the need for review",
      "C": "It helps reveal missing or conflicting rules in the text",
      "D": "It measures how much of the source code was executed"
    },
    "answer": "C",
    "explanation": "Writing the logic as a table forces the combinations into view, which exposes gaps and conflicts. It does not measure code coverage, and it does not replace reviews.",
    "id": 560
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "In a table, the conditions are Employee is full-time, Overtime is approved and Public holiday. The actions are Pay overtime bonus and Pay holiday premium. For which type of entry in the action rows would a tester put an X?",
    "options": {
      "A": "In each rule, because each action is possible",
      "B": "In the rules that the tester has already executed",
      "C": "In the rules where the action is to be performed",
      "D": "In the rules where the condition is true, whichever action applies"
    },
    "answer": "C",
    "explanation": "The action section marks which actions occur in each rule, often with an X, and leaves the others blank. Execution status is tracked outside the table.",
    "id": 561
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A tester runs the tests derived from a decision table and finds a defect for rule 7. After the fix, what should the tester run first?",
    "options": {
      "A": "The test for rule 7 again, as confirmation testing",
      "B": "A new decision table for the fixed system, because the old table is invalid",
      "C": "The test for rule 7 alone, because other rules cannot be affected",
      "D": "The tests for the other rules, because rule 7 was already executed"
    },
    "answer": "A",
    "explanation": "A fix is first confirmed by repeating the failed test; regression testing then checks that other rules still work. Skipping either leaves a risk.",
    "id": 562
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A requirement says that a refund is paid if the item is returned within 30 days and is not damaged; a repair voucher is issued if the item is returned within 30 days and is damaged; otherwise nothing is paid. Which test case covers the voucher rule?",
    "options": {
      "A": "Item returned on day 12 without damage, expecting a repair voucher",
      "B": "Item returned on day 12 with visible damage, expecting a repair voucher",
      "C": "Item returned on day 40 with visible damage, expecting a repair voucher",
      "D": "Item returned on day 30 without damage, expecting no payment"
    },
    "answer": "B",
    "explanation": "The voucher rule needs a return within 30 days and a damaged item. A late return falls under the nothing-is-paid rule, and an undamaged item within the period earns a refund.",
    "id": 563
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "The test manager asks why a decision table with 3 conditions and 8 rules was collapsed to 7 rules. The analyst says that two rules were merged into one. What must be true for the merge to be valid?",
    "options": {
      "A": "The two original rules were exercised by the same test case",
      "B": "The two original rules led to the same actions and differed in exactly one condition",
      "C": "The two original rules were both infeasible in the real system",
      "D": "The two original rules had different actions but the same number of conditions"
    },
    "answer": "B",
    "explanation": "A valid merge needs identical actions and a single differing condition, which becomes a dash. Different actions mean the condition matters.",
    "id": 564
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "Which of these statements about decision table testing is correct?",
    "options": {
      "A": "Test cases are derived from the rows, and coverage is the share of conditions that were true",
      "B": "Coverage is the share of states of the system visited by the tests",
      "C": "Coverage is the share of source code branches that the table triggered",
      "D": "Test cases can be derived from the columns of the table"
    },
    "answer": "D",
    "explanation": "A rule is a column, and coverage counts the feasible rules exercised by at least one test case. Branches and states belong to other techniques.",
    "id": 565
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A state transition diagram of an order workflow shows four states (New, Paid, Shipped, Delivered) and five valid transitions. The executed tests cover three of the five valid transitions. What valid transitions coverage has been reached?",
    "options": {
      "A": "60 percent",
      "B": "100 percent",
      "C": "40 percent",
      "D": "75 percent"
    },
    "answer": "A",
    "explanation": "Valid transitions coverage is the number of valid transitions executed divided by the total number of valid transitions: 3 / 5 = 60 percent. Counting states mixes up the coverage criteria.",
    "id": 566
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A system has five states. A test suite visits four of them. What all-states coverage does the suite achieve?",
    "options": {
      "A": "4 percent",
      "B": "80 percent",
      "C": "20 percent",
      "D": "100 percent"
    },
    "answer": "B",
    "explanation": "All-states coverage is the number of states visited divided by the total number of states: 4 / 5 = 80 percent. Reaching the final state does not mean the others were all visited.",
    "id": 567
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "Which element of a state transition label is written in square brackets, for example in the label Insert card [card valid] / show PIN screen?",
    "options": {
      "A": "The target state",
      "B": "The event",
      "C": "The action",
      "D": "The guard condition"
    },
    "answer": "D",
    "explanation": "In the common notation event [guard] / action, the guard condition appears in brackets. The event comes first and the action after the slash.",
    "id": 568
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A state table has 3 states and 3 events, which gives 9 state-event combinations. 5 of them are valid transitions. How many test steps are required for 100 percent all transitions coverage, at minimum?",
    "options": {
      "A": "9 steps",
      "B": "4 steps",
      "C": "5 steps",
      "D": "3 steps"
    },
    "answer": "A",
    "explanation": "All transitions coverage includes both valid transitions and attempts to trigger invalid ones, so every cell of the state table is exercised. The count is a minimum of steps, since one test case can contain several steps.",
    "id": 569
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "Which statement about the relation between the three state transition coverage criteria is correct?",
    "options": {
      "A": "Valid transitions coverage includes all transitions coverage but not the all-states criterion",
      "B": "All transitions coverage includes valid transitions coverage",
      "C": "The all-states criterion includes valid transitions coverage, which includes all transitions coverage",
      "D": "The three criteria are independent of each other, so none implies another"
    },
    "answer": "B",
    "explanation": "Executing every valid transition visits every state, and exercising all transitions also attempts the invalid ones, so the criteria form a hierarchy with all transitions on top.",
    "id": 570
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "Another name for valid transitions coverage, which uses test cases of single transitions, is which of the following?",
    "options": {
      "A": "0-switch coverage",
      "B": "Path coverage",
      "C": "1-switch coverage",
      "D": "Statement coverage"
    },
    "answer": "A",
    "explanation": "Valid transitions coverage is also called 0-switch coverage because it covers sequences with no switch between transitions, meaning single transitions. Longer sequences belong to N-switch criteria.",
    "id": 571
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A vending machine has the states Idle, HasMoney and Dispensing. In state Idle the event Select product is not defined. A tester selects a product while the machine is idle and the machine dispenses the item. What does this show?",
    "options": {
      "A": "The system handles an invalid transition incorrectly",
      "B": "The test case is invalid because Select product cannot be used in state Idle",
      "C": "The system performs a valid transition that was missing in the diagram",
      "D": "The state table is complete, because the system produced an output"
    },
    "answer": "A",
    "explanation": "A transition that is not defined for the current state is invalid, and the system should reject or ignore the event. Dispensing shows a deviation from the specified behavior.",
    "id": 572
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A state transition diagram can be shown as a diagram or as a table. What is the advantage of the table?",
    "options": {
      "A": "It reduces the number of test cases, since fewer states are shown",
      "B": "It shows the sequence of the transitions in the order they happen",
      "C": "It lists every state-event combination",
      "D": "It displays the guard conditions, while the diagram does not"
    },
    "answer": "C",
    "explanation": "The diagram normally shows valid transitions only, whereas the table has a cell for every combination of state and event, including those with no valid transition.",
    "id": 573
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A turnstile has the states Locked and Unlocked. Locked and event Coin leads to Unlocked; Unlocked and event Push leads to Locked; Locked and event Push stays in Locked; Unlocked and event Coin stays in Unlocked. The tester wants all-states coverage. Which test sequence achieves this with the fewest events?",
    "options": {
      "A": "Start in Locked, apply Push",
      "B": "Start in Locked, apply Coin",
      "C": "Start in Unlocked, apply Coin",
      "D": "Start in Locked, apply Push and then Push again"
    },
    "answer": "B",
    "explanation": "Starting in Locked and applying Coin moves the system to Unlocked, so both states are visited with one event. The other sequences stay in a single state.",
    "id": 574
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A login screen allows a retry after a wrong password while the attempt counter is below 3. At the third wrong attempt the account moves to the state Locked. Which part of the specification is modeled by the condition attempts < 3?",
    "options": {
      "A": "A state that the account reaches after two failures",
      "B": "A guard condition on the transition from Login to Login",
      "C": "An event that triggers the transition from Locked to Login",
      "D": "An action performed when entering the state Locked"
    },
    "answer": "B",
    "explanation": "The counter check decides whether the transition may fire, which is the role of a guard. Events trigger transitions and actions are carried out during them.",
    "id": 575
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A state diagram for a media player has the states Stopped, Playing and Paused. Valid transitions are: Stopped to Playing, Playing to Paused, Paused to Playing, Playing to Stopped, Paused to Stopped. What is the minimum number of test cases, each starting in Stopped, needed to cover all valid transitions if a test case may contain several steps?",
    "options": {
      "A": "2 test cases",
      "B": "1 test case",
      "C": "5 test cases",
      "D": "3 test cases"
    },
    "answer": "B",
    "explanation": "One long sequence can contain every valid transition: Stopped to Playing, to Paused, to Playing, to Stopped, to Playing, to Paused, to Stopped. The number of transitions does not require separate tests.",
    "id": 576
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "Which element is NOT part of a typical test case derived from a state transition model?",
    "options": {
      "A": "The sequence of events or inputs applied",
      "B": "The expected states and outputs after each event",
      "C": "The initial state of the test object",
      "D": "The condition coverage item for each decision in the code"
    },
    "answer": "D",
    "explanation": "Test cases derived from state models state the starting state, the events, and the expected states and actions. Code-level decisions belong to white-box techniques.",
    "id": 577
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "What best describes the purpose of state transition testing?",
    "options": {
      "A": "To check the combinations of business rules that apply to a request",
      "B": "To check that the test object behaves correctly as events change its state",
      "C": "To check that the source code reaches each statement",
      "D": "To check the behavior of the test object for values at the edges of input ranges"
    },
    "answer": "B",
    "explanation": "State transition testing suits systems whose response depends on the current state and the history of events. The other options describe boundary value analysis, statement testing and decision tables.",
    "id": 578
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A tester draws the transition from state Open to state Closed with the label Close request [items complete] / notify requester. Which of these is the event?",
    "options": {
      "A": "Closed",
      "B": "notify requester",
      "C": "Close request",
      "D": "items complete"
    },
    "answer": "C",
    "explanation": "The event is the trigger written first. The text in brackets is the guard, the text after the slash is the action, and Closed is the target state.",
    "id": 579
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "In a table-based model, a cell in the row for state Shipped and the column for event Cancel contains the entry null. What does this normally mean?",
    "options": {
      "A": "Cancel is valid in state Shipped and returns to the initial state",
      "B": "Cancel is a final event and ends the test case",
      "C": "Cancel is not a valid event in state Shipped",
      "D": "Cancel needs a guard condition in state Shipped"
    },
    "answer": "C",
    "explanation": "Empty or null cells in a state table mark combinations without a valid transition. A test derived for all transitions coverage would try this event and check it is rejected.",
    "id": 580
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A test suite for a door controller with 6 states and 10 valid transitions executes 8 valid transitions and visits all 6 states. Which statement is true?",
    "options": {
      "A": "The all-states figure is 80 percent and the valid-transitions figure is 100 percent",
      "B": "Both coverage values are 80 percent because the same tests were run",
      "C": "All states coverage is 100 percent and valid transitions coverage is 80 percent",
      "D": "The all-transitions figure is 80 percent and the valid-transitions figure is 100 percent"
    },
    "answer": "C",
    "explanation": "States visited: 6 of 6 gives 100 percent. Valid transitions executed: 8 of 10 gives 80 percent. All transitions coverage cannot exceed valid transitions coverage.",
    "id": 581
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A test charter for state transition testing of an ATM states: start in state Card inserted, enter a wrong PIN twice, then the correct PIN. Which model information is needed to define the expected result?",
    "options": {
      "A": "The transitions out of the state PIN entry",
      "B": "The decision table for the withdrawal limits",
      "C": "The equivalence partitions of the PIN length",
      "D": "The list of code branches inside the PIN check"
    },
    "answer": "A",
    "explanation": "The expected states after each event come from the state model, including guards such as the attempt counter. Partitions, branches and decision tables belong to other techniques.",
    "id": 582
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "Which statement about invalid transitions is correct?",
    "options": {
      "A": "They are executed to show that the system can move into unspecified states",
      "B": "They are not part of the state transition coverage criteria",
      "C": "They are identical to guard conditions that evaluate to false",
      "D": "Test cases for all transitions coverage attempt them"
    },
    "answer": "D",
    "explanation": "All transitions coverage requires attempts to trigger invalid transitions, to see that the system rejects them. A false guard is a different concept.",
    "id": 583
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A subscription service has states Trial, Active, Suspended and Cancelled. A tester wants to cover all valid transitions in the fewest test cases. Which characteristic of the model has the biggest influence on the number of test cases?",
    "options": {
      "A": "The number of fields on the subscription page",
      "B": "The number of requirements that mention payment",
      "C": "Whether the transitions can be linked in a chain",
      "D": "The number of events per state, whatever the target states"
    },
    "answer": "C",
    "explanation": "Test cases are sequences of transitions. Terminal states such as Cancelled end a sequence, so each such branch may need a new test case.",
    "id": 584
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "In a state transition model, which statement describes the difference between an event and an action?",
    "options": {
      "A": "An event is a result of a test case, while an action is a defect found",
      "B": "An event triggers a transition, while an action is what the system does during the transition",
      "C": "An event is what the system does during the transition, while an action triggers the transition",
      "D": "An event is a state of the system, while an action is a guard condition"
    },
    "answer": "B",
    "explanation": "Events such as a button press or a timer start a transition, and actions such as sending a message are performed as a consequence.",
    "id": 585
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A tester designs one test case for a washing machine: Off, Power on, Ready, Start, Washing, Door opened, Paused, Door closed, Washing, Finished, Ready. The diagram has 7 valid transitions in total. This test case executes 5 different ones. What is the valid transitions coverage?",
    "options": {
      "A": "50 percent",
      "B": "About 71 percent",
      "C": "100 percent",
      "D": "About 29 percent"
    },
    "answer": "B",
    "explanation": "Valid transitions coverage is 5 / 7, about 71 percent. Repeating a transition within a sequence adds nothing, and the number of steps is irrelevant.",
    "id": 586
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "When is state transition testing a good choice?",
    "options": {
      "A": "When the main risk is wrong values at the edges of numeric inputs",
      "B": "When the testers have no specification but know the application well",
      "C": "When the test object has a single state and many input fields",
      "D": "When the behavior depends on the current state or on the history of events"
    },
    "answer": "D",
    "explanation": "State transition testing needs a model of states and events. For single-state input handling, partitioning and boundary analysis are better suited, and without a specification error guessing would apply.",
    "id": 587
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "The state table for an elevator shows 4 states and 4 events. What is the total number of state-event combinations that all transitions coverage considers?",
    "options": {
      "A": "16 combinations",
      "B": "24 combinations",
      "C": "4 combinations",
      "D": "8 combinations"
    },
    "answer": "A",
    "explanation": "The table has one cell per state and event pair, 4 x 4 = 16, and every cell is either a valid transition or an invalid one.",
    "id": 588
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A tester finds that, in the specification, state Draft has no outgoing transition and no entry that explains it. Which action is best?",
    "options": {
      "A": "Assume Draft is a final state and write no tests for it",
      "B": "Remove Draft from the model because it has no transitions",
      "C": "Ask the stakeholders whether Draft is meant to be a final state or whether transitions are missing",
      "D": "Invent transitions to submitted and approved to make the model consistent and complete for the test design"
    },
    "answer": "C",
    "explanation": "An incomplete model should be clarified with the people who own the requirement. Guessing may encode a wrong behavior in the tests.",
    "id": 589
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A ticket in a helpdesk tool can be Open, In progress, Resolved or Closed. The specification permits Open to In progress, In progress to Resolved, Resolved to In progress, and Resolved to Closed. How many valid transitions does the model have?",
    "options": {
      "A": "6 valid transitions",
      "B": "16 valid transitions",
      "C": "3 valid transitions",
      "D": "4 valid transitions"
    },
    "answer": "D",
    "explanation": "Each permitted pair is one valid transition, so there are four. The number of pairs of states (16) includes invalid combinations and self transitions that are not specified.",
    "id": 590
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "In the helpdesk model above, which test sequence reaches all four states?",
    "options": {
      "A": "Open, Resolved, Closed",
      "B": "Resolved, Open, In progress, Closed",
      "C": "Open, In progress, Resolved, Closed",
      "D": "Open, In progress, Resolved, In progress"
    },
    "answer": "C",
    "explanation": "The chain Open, In progress, Resolved, Closed uses valid transitions and ends in Closed, so all states appear. The others skip a state or use transitions that are not permitted.",
    "id": 591
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "Which of the following test objects are best tested with state transition testing?",
    "options": {
      "A": "A tax function that returns a rate for each income band",
      "B": "A report generator that formats a fixed template",
      "C": "A sorting routine that returns an ordered list",
      "D": "A mobile payment flow whose available steps depend on earlier ones"
    },
    "answer": "D",
    "explanation": "The payment flow behaves differently depending on the current state, which is exactly what the technique models. The other items depend on the input values only.",
    "id": 592
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A tester wants to reach all transitions coverage for a model with 4 invalid and 6 valid transitions. How many distinct transitions have to be exercised at least once?",
    "options": {
      "A": "10 transitions",
      "B": "4 transitions",
      "C": "6 transitions",
      "D": "24 transitions"
    },
    "answer": "A",
    "explanation": "All transitions coverage covers each cell of the state table, valid or not, so the total is 6 + 4 = 10.",
    "id": 593
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A guard condition on a transition says [balance >= amount]. Which pair of tests exercises both outcomes of the guard?",
    "options": {
      "A": "One test with balance 100 and amount 40, and one with balance 30 and amount 40",
      "B": "Two tests with balance 100 and amount 40, run on two different days",
      "C": "One test with a negative amount, and one with an amount of zero",
      "D": "Two tests with balance 500 and the amounts 40 and 80, in that order"
    },
    "answer": "A",
    "explanation": "A guard can allow or block a transition, so one test must make it true and another false. Only the first pair has a balance that covers the amount once and falls short once. The other pairs keep the guard on a single outcome.",
    "id": 594
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "An analyst says that a state transition test case consists of just the final state expected. What is wrong with this statement?",
    "options": {
      "A": "It leaves out the equivalence classes of the input fields",
      "B": "It leaves out the code branches that are executed",
      "C": "Nothing, because the final state is the observable result",
      "D": "It leaves out the starting state"
    },
    "answer": "D",
    "explanation": "A test case needs the initial state, the sequence of events and the expected results at each step, not only the end state.",
    "id": 595
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A tester draws a new test case for a coffee machine: Standby, Select drink, Brewing, Brew finished, Standby. Which coverage criterion is guaranteed to be improved by this test case, compared with a suite that has never used the state Brewing?",
    "options": {
      "A": "All states coverage",
      "B": "Decision table coverage",
      "C": "Statement coverage of the machine's control code",
      "D": "Branch coverage"
    },
    "answer": "A",
    "explanation": "Visiting a new state increases all-states coverage. The other measures belong to other models or to the code, and this test does not report on them.",
    "id": 596
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "Which of these is an advantage of using a state table instead of a diagram only?",
    "options": {
      "A": "The table removes the need to define guard conditions",
      "B": "The table makes undefined state and event combinations easy to notice",
      "C": "The table shows the history of previous test results",
      "D": "The table makes test execution faster by automating the events"
    },
    "answer": "B",
    "explanation": "Since the table has a cell for each pair of state and event, an undefined cell stands out. It does not automate or replace guards.",
    "id": 597
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A test analyst derives test cases to achieve valid transitions coverage, and the suite executes without any failure. A colleague concludes that the system rejects every invalid event correctly. Is this conclusion justified?",
    "options": {
      "A": "Yes, because every valid transition was executed without a failure",
      "B": "No, because valid transitions coverage does not exercise the invalid events",
      "C": "Yes, because failures on invalid events would also appear in the valid sequences",
      "D": "No, because the suite should have been executed twice to be conclusive"
    },
    "answer": "B",
    "explanation": "Invalid events are only attempted with all transitions coverage. A suite that runs valid transitions only says nothing about how invalid events are handled.",
    "id": 598
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "An elevator model has the state Moving and the event Open door, for which no valid transition is specified. A tester presses Open door while the elevator is moving and the doors open. What does the tester conclude?",
    "options": {
      "A": "No failure: the system provided a safe response to the user",
      "B": "A missing guard: the transition is valid once the speed is above zero",
      "C": "A defect in the test case: Open door cannot be applied in state Moving and the test should be removed",
      "D": "A failure: the specified behavior for an invalid transition is that the event is rejected"
    },
    "answer": "D",
    "explanation": "For an invalid transition the system should ignore or reject the event. Opening the doors while moving deviates from that, so the observed result is a failure.",
    "id": 599
  },
  {
    "domain": "ch4_bb_dt_st",
    "question": "A pedestrian signal has three states with these valid transitions: Red to Green, Green to Flashing, Flashing to Red. How many test cases are needed at minimum for valid transitions coverage, starting in Red?",
    "options": {
      "A": "2 test cases, one for each cycle of the signal",
      "B": "1 test case: Red, Green, Flashing, Red",
      "C": "4 test cases, one for each event and one for the start",
      "D": "3 test cases, one for each valid transition"
    },
    "answer": "B",
    "explanation": "A single sequence that follows the cycle executes all three valid transitions, so one test case is enough.",
    "id": 600
  },
  {
    "domain": "ch4_white_box",
    "question": "A component is shown below. Each numbered line that is not an else line counts as one statement. A decision has a true and a false outcome.\n\n1 read(a)\n2 if a > 0:\n3     b = a * 2\n4 else:\n5     b = 0\n6 print(b)\n\nA single test runs with a = 5. What statement coverage does this test achieve?",
    "options": {
      "A": "50 percent, because 1 of the 2 decision outcomes is exercised",
      "B": "60 percent, because 3 of the 5 statements are executed",
      "C": "80 percent, because 4 of the 5 statements are executed",
      "D": "100 percent, because the decision is evaluated by the test"
    },
    "answer": "C",
    "explanation": "The test runs lines 1, 2, 3 and 6, which is 4 of the 5 statements, so 80 percent. Line 5 is skipped because the decision is true. The 50 percent figure would be the branch coverage, not the statement coverage.",
    "id": 601
  },
  {
    "domain": "ch4_white_box",
    "question": "Study the discount routine below. Each numbered line that is not an else line counts as one statement. \n\n1 read(price)\n2 discount = 0\n3 if price >= 100:\n4     discount = 10\n5 if price >= 500:\n6     discount = 25\n7 total = price - price * discount / 100\n8 print(total)\n\nA tester runs one test with price = 150. What statement coverage results?",
    "options": {
      "A": "75 percent, because 6 of the 8 statements run",
      "B": "100 percent, because both decisions are evaluated",
      "C": "87.5 percent, because 7 of the 8 statements run",
      "D": "50 percent, because one of the two decisions is true"
    },
    "answer": "C",
    "explanation": "With price 150 the first decision is true and the second is false, so only line 6 is skipped. That is 7 of 8 statements, or 87.5 percent. Evaluating a decision is not the same as executing the statements inside it.",
    "id": 602
  },
  {
    "domain": "ch4_white_box",
    "question": "The discount routine below is under test. Each numbered line that is not an else line counts as one statement. \n\n1 read(price)\n2 discount = 0\n3 if price >= 100:\n4     discount = 10\n5 if price >= 500:\n6     discount = 25\n7 total = price - price * discount / 100\n8 print(total)\n\nWhat is the smallest number of tests that reaches 100 percent statement coverage?",
    "options": {
      "A": "One test, with a price of 500 or more",
      "B": "Two tests, one for each decision statement",
      "C": "Three tests, one for each discount value assigned",
      "D": "Four tests, one for each outcome of the two decisions"
    },
    "answer": "A",
    "explanation": "A price of 500 or more makes both decisions true, so lines 4 and 6 both run in the same test and every statement is executed once. Statement coverage does not require the false outcomes, so more tests are not needed.",
    "id": 603
  },
  {
    "domain": "ch4_white_box",
    "question": "For the discount routine below, a team wants 100 percent branch coverage with exactly two tests.\n\n1 read(price)\n2 discount = 0\n3 if price >= 100:\n4     discount = 10\n5 if price >= 500:\n6     discount = 25\n7 total = price - price * discount / 100\n8 print(total)\n\nWhich pair of price values achieves it?",
    "options": {
      "A": "150 and 600",
      "B": "100 and 500",
      "C": "50 and 600",
      "D": "99 and 100"
    },
    "answer": "C",
    "explanation": "A price of 50 makes both decisions false, and 600 makes both true, so all four outcomes are exercised. The pair 150 and 600 never makes the first decision false. The pair 100 and 500 has the same gap. The pair 99 and 100 never makes the second decision true.",
    "id": 604
  },
  {
    "domain": "ch4_white_box",
    "question": "A loop is implemented as shown. Each numbered line that is not an else line counts as one statement. \n\n1 total = 0\n2 i = 1\n3 while i <= n:\n4     total = total + i\n5     i = i + 1\n6 print(total)\n\nA tester runs one test with n = 0. What statement coverage is reached?",
    "options": {
      "A": "50 percent, because the loop body is skipped",
      "B": "67 percent, because 4 of the 6 statements run",
      "C": "83 percent, because 5 of the 6 statements run",
      "D": "75 percent, because 3 of the 4 body statements run"
    },
    "answer": "B",
    "explanation": "With n = 0 the loop condition is false at once, so lines 1, 2, 3 and 6 run and lines 4 and 5 do not. That gives 4 of 6, or about 67 percent.",
    "id": 605
  },
  {
    "domain": "ch4_white_box",
    "question": "Use the loop below, where the while condition is the only decision and has a true and a false outcome.\n\n1 total = 0\n2 i = 1\n3 while i <= n:\n4     total = total + i\n5     i = i + 1\n6 print(total)\n\nA tester runs a single test with n = 0. What branch coverage is reached?",
    "options": {
      "A": "0 percent, because the loop body is not executed",
      "B": "100 percent, because the loop condition is evaluated",
      "C": "50 percent, because the condition is false once and never true",
      "D": "25 percent, because one of four path combinations is run"
    },
    "answer": "C",
    "explanation": "The decision has two outcomes. With n = 0 only the false outcome occurs, so 1 of 2 outcomes is covered. Evaluating a decision does not cover both outcomes, and branches are counted per outcome and not per path combination.",
    "id": 606
  },
  {
    "domain": "ch4_white_box",
    "question": "Consider the fee routine below. Each numbered line that is not an else line counts as one statement. \n\n1 read(age, member)\n2 fee = 20\n3 if age < 18:\n4     fee = 10\n5 else:\n6     if member == true:\n7         fee = 15\n8 print(fee)\n\nA tester runs one test with age = 30 and member = false. What statement coverage is reached?",
    "options": {
      "A": "71 percent, because 5 of the 7 statements run",
      "B": "57 percent, because 4 of the 7 statements run",
      "C": "86 percent, because 6 of the 7 statements run",
      "D": "50 percent, because 2 of the 4 outcomes are covered"
    },
    "answer": "A",
    "explanation": "The test runs lines 1, 2, 3, 6 and 8, which is 5 of the 7 statements. Lines 4 and 7 are skipped. The 50 percent value is the branch coverage of this test, a different measure.",
    "id": 607
  },
  {
    "domain": "ch4_white_box",
    "question": "A tester runs two tests on the fee routine below: (age 12, member false) and (age 30, member true).\n\n1 read(age, member)\n2 fee = 20\n3 if age < 18:\n4     fee = 10\n5 else:\n6     if member == true:\n7         fee = 15\n8 print(fee)\n\nWhich statement describes the coverage reached by this pair?",
    "options": {
      "A": "Both statement and branch coverage are 100 percent",
      "B": "Statement coverage is 75 percent and branch coverage is 100 percent",
      "C": "Both statement and branch coverage are 75 percent",
      "D": "Statement coverage is 100 percent and branch coverage is 75 percent"
    },
    "answer": "D",
    "explanation": "Between them the tests execute lines 1, 2, 3, 4, 6, 7 and 8, so statement coverage is 100 percent. The false outcome of the member check on line 6 never occurs, so 3 of 4 outcomes are covered and branch coverage is 75 percent.",
    "id": 608
  },
  {
    "domain": "ch4_white_box",
    "question": "Two tests on the fee routine below, (age 12, member false) and (age 30, member true), left the false outcome of the member check unexercised.\n\n1 read(age, member)\n2 fee = 20\n3 if age < 18:\n4     fee = 10\n5 else:\n6     if member == true:\n7         fee = 15\n8 print(fee)\n\nWhich additional test completes 100 percent branch coverage?",
    "options": {
      "A": "age 12 and member true",
      "B": "age 18 and member true",
      "C": "age 5 and member false",
      "D": "age 30 and member false"
    },
    "answer": "D",
    "explanation": "Only an adult who is not a member makes the member check false. A child never reaches that check, and an adult member makes it true, which is already covered.",
    "id": 609
  },
  {
    "domain": "ch4_white_box",
    "question": "Branch coverage and statement coverage are measured for the same component. Which statement about their relationship is correct?",
    "options": {
      "A": "Reaching 100 percent statement coverage means 100 percent branch coverage is also reached",
      "B": "Reaching 100 percent branch coverage means 100 percent statement coverage is also reached",
      "C": "The two measures are independent, so either can be 100 percent without a link",
      "D": "Statement coverage is the stronger measure because it counts every executed line"
    },
    "answer": "B",
    "explanation": "Every statement sits on some branch, so exercising all branches executes all statements. The reverse fails, for example when an if has no else part and the false outcome is never exercised. Branch coverage is therefore the stronger measure.",
    "id": 610
  },
  {
    "domain": "ch4_white_box",
    "question": "The grade routine below has two decisions, each with a true and a false outcome.\n\n1 read(score)\n2 if score >= 90:\n3     grade = 'A'\n4 else if score >= 75:\n5     grade = 'B'\n6 else:\n7     grade = 'C'\n8 print(grade)\n\nA tester runs one test with score = 80. What branch coverage is reached?",
    "options": {
      "A": "71 percent, because 5 of the 7 statements are executed",
      "B": "75 percent, because 3 of the 4 outcomes are covered",
      "C": "25 percent, because 1 of the 4 outcomes is covered",
      "D": "50 percent, because 2 of the 4 outcomes are covered"
    },
    "answer": "D",
    "explanation": "A score of 80 makes the first decision false and the second true, so 2 of 4 outcomes are exercised. The 71 percent value is the statement coverage of the same test, which is a different measure.",
    "id": 611
  },
  {
    "domain": "ch4_white_box",
    "question": "Tests with score = 95 and score = 60 were run on the grade routine below.\n\n1 read(score)\n2 if score >= 90:\n3     grade = 'A'\n4 else if score >= 75:\n5     grade = 'B'\n6 else:\n7     grade = 'C'\n8 print(grade)\n\nWhich further score completes 100 percent branch coverage?",
    "options": {
      "A": "91",
      "B": "74",
      "C": "100",
      "D": "80"
    },
    "answer": "D",
    "explanation": "A score of 95 makes the first decision true. A score of 60 makes both decisions false. The only outcome still missing is the second decision being true, which needs a score from 75 to 89, so 80 fits. A score of 91 or 100 repeats the first outcome, and 74 repeats the second false outcome.",
    "id": 612
  },
  {
    "domain": "ch4_white_box",
    "question": "A tester wants statement coverage of the grade routine below, in which line 6 is an else line and not a statement.\n\n1 read(score)\n2 if score >= 90:\n3     grade = 'A'\n4 else if score >= 75:\n5     grade = 'B'\n6 else:\n7     grade = 'C'\n8 print(grade)\n\nWhat is the smallest number of tests that achieves 100 percent statement coverage?",
    "options": {
      "A": "Three tests, one for each grade assignment",
      "B": "Two tests, one for each decision",
      "C": "Four tests, one for each decision outcome",
      "D": "Seven tests, one for each statement"
    },
    "answer": "A",
    "explanation": "The statements on lines 3, 5 and 7 are on separate paths, so each needs its own test. The other statements run along the way, so three tests are enough.",
    "id": 613
  },
  {
    "domain": "ch4_white_box",
    "question": "The password check below accepts or rejects a password. Each numbered line that is not an else line counts as one statement. \n\n1 read(pw)\n2 ok = true\n3 if length(pw) < 8:\n4     ok = false\n5 if not containsDigit(pw):\n6     ok = false\n7 if ok:\n8     print('accepted')\n9 else:\n10    print('rejected')\n\nA tester enters the password abc. Which pair of coverage values does this single test reach?",
    "options": {
      "A": "Statement coverage 100 percent, branch coverage 50 percent",
      "B": "Statement coverage 89 percent, branch coverage 100 percent",
      "C": "Statement coverage 89 percent, branch coverage 50 percent",
      "D": "Statement coverage 67 percent, branch coverage 50 percent"
    },
    "answer": "C",
    "explanation": "The password abc is short and has no digit, so lines 4 and 6 run and the password is rejected. Line 8 is skipped, so 8 of 9 statements run, which is 89 percent. Three of the six outcomes occur, which is 50 percent.",
    "id": 614
  },
  {
    "domain": "ch4_white_box",
    "question": "The password check below contains three decisions.\n\n1 read(pw)\n2 ok = true\n3 if length(pw) < 8:\n4     ok = false\n5 if not containsDigit(pw):\n6     ok = false\n7 if ok:\n8     print('accepted')\n9 else:\n10    print('rejected')\n\nWhat is the smallest number of tests that reaches 100 percent branch coverage?",
    "options": {
      "A": "One test, because the decisions lie on the same path",
      "B": "Three tests, one for each decision statement",
      "C": "Six tests, one for each decision outcome",
      "D": "Two tests, one failing both checks and one passing both"
    },
    "answer": "D",
    "explanation": "A short password with no digit makes the first two decisions true and the third false. A long password with a digit makes the first two false and the third true. Together all six outcomes occur.",
    "id": 615
  },
  {
    "domain": "ch4_white_box",
    "question": "Look at the password check below. Each numbered line that is not an else line counts as one statement. The else on line 9 is not a statement.\n\n1 read(pw)\n2 ok = true\n3 if length(pw) < 8:\n4     ok = false\n5 if not containsDigit(pw):\n6     ok = false\n7 if ok:\n8     print('accepted')\n9 else:\n10    print('rejected')\n\nA tester enters the password abcdefgh1. What statement coverage is reached?",
    "options": {
      "A": "67 percent, because 6 of the 9 statements run",
      "B": "78 percent, because 7 of the 9 statements run",
      "C": "56 percent, because 5 of the 9 statements run",
      "D": "89 percent, because 8 of the 9 statements run"
    },
    "answer": "A",
    "explanation": "The password is long and has a digit, so lines 4, 6 and 10 are skipped. Lines 1, 2, 3, 5, 7 and 8 run, which is 6 of 9, or about 67 percent.",
    "id": 616
  },
  {
    "domain": "ch4_white_box",
    "question": "A function counts negative numbers in a list. Each numbered line that is not an else line counts as one statement. The for each header is one statement with two outcomes: enter the loop or leave it.\n\n1 count = 0\n2 for each x in list:\n3     if x < 0:\n4         count = count + 1\n5 print(count)\n\nA test passes an empty list. Which coverage values does it reach?",
    "options": {
      "A": "Statement coverage 60 percent, branch coverage 50 percent",
      "B": "Statement coverage 60 percent, branch coverage 25 percent",
      "C": "Statement coverage 40 percent, branch coverage 25 percent",
      "D": "Statement coverage 100 percent, branch coverage 25 percent"
    },
    "answer": "B",
    "explanation": "With an empty list the loop is left at once, so lines 1, 2 and 5 run, which is 3 of 5 statements. Only the loop exit outcome occurs out of four outcomes, which is 25 percent.",
    "id": 617
  },
  {
    "domain": "ch4_white_box",
    "question": "For the negative-count function below, the tester wants 100 percent branch coverage with a single test.\n\n1 count = 0\n2 for each x in list:\n3     if x < 0:\n4         count = count + 1\n5 print(count)\n\nWhich input list achieves it?",
    "options": {
      "A": "[-2, 5]",
      "B": "[-2]",
      "C": "[5]",
      "D": "[0, 7, 9]"
    },
    "answer": "A",
    "explanation": "A negative value makes the if true, a non-negative value makes it false, and the loop is both entered and left, so the list [-2, 5] covers all four outcomes. The lists [-2] and [5] each miss one outcome of the if, and the empty list covers only the loop exit.",
    "id": 618
  },
  {
    "domain": "ch4_white_box",
    "question": "A tester ran the function below with the single list [-2] and reported 100 percent coverage on both measures.\n\n1 count = 0\n2 for each x in list:\n3     if x < 0:\n4         count = count + 1\n5 print(count)\n\nWhat is wrong with this report?",
    "options": {
      "A": "Branch coverage is 75 percent because the false outcome of the if was never exercised",
      "B": "Statement coverage is 80 percent because line 5 was skipped",
      "C": "Branch coverage is 50 percent because the loop was entered once and the if was true in the run",
      "D": "Both values are correct because every statement was executed"
    },
    "answer": "A",
    "explanation": "The list [-2] executes all five statements, so statement coverage is 100 percent. The if is never false, so 3 of 4 outcomes occur and branch coverage is 75 percent.",
    "id": 619
  },
  {
    "domain": "ch4_white_box",
    "question": "A shipping routine is shown below. Each numbered line that is not an else line counts as one statement. \n\n1 read(weight, express)\n2 cost = 5\n3 if weight > 10:\n4     cost = cost + 8\n5 if express:\n6     cost = cost * 2\n7 print(cost)\n\nA tester runs one test with weight = 12 and express = true. Which statement is correct?",
    "options": {
      "A": "Statement coverage is 100 percent and branch coverage is 100 percent",
      "B": "Statement coverage is 71 percent and branch coverage is 50 percent",
      "C": "Statement coverage is 86 percent and branch coverage is 75 percent",
      "D": "Statement coverage is 100 percent and branch coverage is 50 percent"
    },
    "answer": "D",
    "explanation": "Both decisions are true, so every one of the 7 statements runs. Only the two true outcomes occur out of four, so branch coverage is 50 percent.",
    "id": 620
  },
  {
    "domain": "ch4_white_box",
    "question": "A tester has to reach 100 percent branch coverage of the shipping routine below with two tests, each written as (weight, express).\n\n1 read(weight, express)\n2 cost = 5\n3 if weight > 10:\n4     cost = cost + 8\n5 if express:\n6     cost = cost * 2\n7 print(cost)\n\nWhich pair works?",
    "options": {
      "A": "(12, true) and (15, true)",
      "B": "(4, false) and (8, false)",
      "C": "(12, true) and (4, false)",
      "D": "(12, false) and (4, false)"
    },
    "answer": "C",
    "explanation": "The first test makes both decisions true and the second makes both false. The pair (12, true) and (15, true) never makes the weight check false. The pair (4, false) and (8, false) never makes it true. The pair (12, false) and (4, false) never makes the express check true.",
    "id": 621
  },
  {
    "domain": "ch4_white_box",
    "question": "An entry check contains one decision with two conditions.\n\n1 if (age >= 18 and hasId):\n2     allowEntry()\n3 else:\n4     denyEntry()\n\nA tester runs (age 20, hasId true) and (age 16, hasId true). Is 100 percent branch coverage reached?",
    "options": {
      "A": "No, because the combination of both conditions false was not run",
      "B": "Yes, because the decision is true once and false once",
      "C": "No, because the hasId condition was not false",
      "D": "No, because the age condition was evaluated for a single value"
    },
    "answer": "B",
    "explanation": "Branch coverage counts the outcomes of the whole decision, which is true for the first test and false for the second. Covering each single condition or each combination of conditions would be a stronger criterion than branch coverage asks for.",
    "id": 622
  },
  {
    "domain": "ch4_white_box",
    "question": "Examine this routine.\n\n1 read(x)\n2 if x > 5 and x < 3:\n3     print('impossible')\n4 print('done')\n\nThe decision can never be true. What is the highest branch coverage any test set can reach?",
    "options": {
      "A": "50 percent, because the true outcome is unreachable",
      "B": "75 percent, because three of the four lines can run",
      "C": "100 percent, because the decision is evaluated by a test",
      "D": "0 percent, because the decision cannot succeed"
    },
    "answer": "A",
    "explanation": "The decision has two outcomes and only the false one can occur, so 1 of 2 outcomes is the maximum. Coverage analysis like this exposes dead code that deserves review.",
    "id": 623
  },
  {
    "domain": "ch4_white_box",
    "question": "A coverage tool reports that line 3 of the routine below was never executed, and a developer says that is acceptable because no test can reach it.\n\n1 read(x)\n2 if x > 5 and x < 3:\n3     print('impossible')\n4 print('done')\n\nWhat is the best reaction from the tester?",
    "options": {
      "A": "Report the unreachable code as a defect candidate and ask for it to be reviewed or removed",
      "B": "Add a test with a large value of x until the line is reached",
      "C": "Ignore the report because statement coverage of 75 percent is normal for routines of this kind",
      "D": "Raise the coverage target for the project so the line is included"
    },
    "answer": "A",
    "explanation": "No input satisfies both conditions, so extra tests cannot execute line 3. Unreachable code is a defect or a sign of confused logic, and reporting it is one of the benefits of white-box analysis.",
    "id": 624
  },
  {
    "domain": "ch4_white_box",
    "question": "A dispatcher uses a switch with three outcomes (case 1, case 2 and default), where every case ends with a break and each outcome counts as one branch.\n\n1 switch(code):\n2     case 1: msg = 'low'\n3     case 2: msg = 'mid'\n4     default: msg = 'high'\n5 print(msg)\n\nA tester runs code = 1 and code = 7. What branch coverage results?",
    "options": {
      "A": "33 percent, because 1 of the 3 outcomes is exercised",
      "B": "67 percent, because 2 of the 3 outcomes are exercised",
      "C": "50 percent, because 2 of the 4 lines are executed",
      "D": "100 percent, because both tests pass"
    },
    "answer": "B",
    "explanation": "Code 1 selects the first case and code 7 selects the default outcome. The second case is never selected, so 2 of 3 outcomes are covered.",
    "id": 625
  },
  {
    "domain": "ch4_white_box",
    "question": "The tax routine below is tested with the incomes 5000 and 30000. Each numbered line that is not an else line counts as one statement. \n\n1 read(income)\n2 tax = 0\n3 if income > 10000:\n4     tax = (income - 10000) * 0.2\n5 if income > 50000:\n6     tax = tax + 2000\n7 return tax\n\nWhat branch coverage do these two tests reach together?",
    "options": {
      "A": "75 percent, because 3 of the 4 outcomes occur",
      "B": "50 percent, because 2 of the 4 outcomes occur",
      "C": "86 percent, because 6 of the 7 statements run",
      "D": "100 percent, because both decisions are evaluated"
    },
    "answer": "A",
    "explanation": "Income 5000 makes both decisions false. Income 30000 makes the first true and the second false. The true outcome of the second decision still has not occurred, so 3 of 4 outcomes are covered. The 86 percent figure would be statement coverage.",
    "id": 626
  },
  {
    "domain": "ch4_white_box",
    "question": "A tester designs one test for 100 percent statement coverage of the tax routine below.\n\n1 read(income)\n2 tax = 0\n3 if income > 10000:\n4     tax = (income - 10000) * 0.2\n5 if income > 50000:\n6     tax = tax + 2000\n7 return tax\n\nWhich income does the job?",
    "options": {
      "A": "60000",
      "B": "30000",
      "C": "5000",
      "D": "10000"
    },
    "answer": "A",
    "explanation": "Only an income above 50000 makes both decisions true, so lines 4 and 6 both run. An income of 30000 skips line 6, 5000 skips lines 4 and 6, and 10000 is not above the threshold of the first decision.",
    "id": 627
  },
  {
    "domain": "ch4_white_box",
    "question": "The retry logic below is tested once with a valid password so that login succeeds at the first attempt. A decision has a true and a false outcome.\n\n1 attempts = 0\n2 while attempts < 3:\n3     if login(user, pw):\n4         print('welcome')\n5         break\n6     attempts = attempts + 1\n7 if attempts == 3:\n8     print('locked')\n\nWhat branch coverage does this test reach?",
    "options": {
      "A": "33 percent, because 2 of the 6 outcomes occur",
      "B": "75 percent, because 6 of the 8 statements run",
      "C": "67 percent, because 4 of the 6 outcomes occur",
      "D": "50 percent, because 3 of the 6 outcomes occur"
    },
    "answer": "D",
    "explanation": "The loop condition is true once, the login is true and the final check is false after the break, so 3 of 6 outcomes are covered. The 75 percent value is the statement coverage of the same test.",
    "id": 628
  },
  {
    "domain": "ch4_white_box",
    "question": "The retry logic below is tested once with a wrong password at every attempt. Each numbered line that is not an else line counts as one statement. \n\n1 attempts = 0\n2 while attempts < 3:\n3     if login(user, pw):\n4         print('welcome')\n5         break\n6     attempts = attempts + 1\n7 if attempts == 3:\n8     print('locked')\n\nWhat statement coverage does this test reach?",
    "options": {
      "A": "100 percent, because the loop runs three times",
      "B": "63 percent, because 5 of the 8 statements run",
      "C": "75 percent, because 6 of the 8 statements run",
      "D": "88 percent, because 7 of the 8 statements run"
    },
    "answer": "C",
    "explanation": "Three failed attempts run lines 1, 2, 3 and 6, then the loop ends and lines 7 and 8 run. Lines 4 and 5 are never reached because the login never succeeds, so 6 of 8 statements are covered.",
    "id": 629
  },
  {
    "domain": "ch4_white_box",
    "question": "Consider this routine.\n\n1 read(x)\n2 if x > 0:\n3     print('positive')\n4 print('done')\n\nA tester runs x = 1 and notes 100 percent statement coverage. Why is a second test still needed for 100 percent branch coverage?",
    "options": {
      "A": "The false outcome of the if has not been exercised, even though it holds no statement",
      "B": "Line 4 is not executed when the if is true",
      "C": "Statement coverage is just 75 percent because the decision line is not counted",
      "D": "The print statement on line 3 has to be run a second time to confirm the result"
    },
    "answer": "A",
    "explanation": "Every statement runs when x is 1, but the decision also has a false outcome that skips line 3. Branch coverage counts that outcome, so a test such as x = 0 is required.",
    "id": 630
  },
  {
    "domain": "ch4_white_box",
    "question": "The requirement says: if the coupon is valid, apply the discount, otherwise show an error message. The developer coded only the valid case.\n\n1 read(coupon)\n2 if isValid(coupon):\n3     applyDiscount()\n4 closeOrder()\n\nOne test with a valid coupon already reaches 100 percent statement coverage. Which measure would have forced the tester to try an invalid coupon?",
    "options": {
      "A": "Statement coverage, because line 4 has to run in the second test",
      "B": "Branch coverage, because it requires line 3 to run twice",
      "C": "Statement coverage, because the decision line holds two statements",
      "D": "Branch coverage, because it requires the false outcome of the if as well"
    },
    "answer": "D",
    "explanation": "A valid coupon executes all four statements. Branch coverage also demands a test that makes the decision false, so the tester has to enter an invalid coupon and would notice that no error message appears.",
    "id": 631
  },
  {
    "domain": "ch4_white_box",
    "question": "A lift controller is coded as shown. Each numbered line that is not an else line counts as one statement. \n\n1 read(load)\n2 if load > 600:\n3     alarm = true\n4 else:\n5     alarm = false\n6 if alarm:\n7     blockDoors()\n8 print('ready')\n\nA tester runs one test with load = 300. What statement coverage is reached?",
    "options": {
      "A": "86 percent, because 6 of the 7 statements run",
      "B": "71 percent, because 5 of the 7 statements run",
      "C": "57 percent, because 4 of the 7 statements run",
      "D": "50 percent, because 2 of the 4 outcomes occur"
    },
    "answer": "B",
    "explanation": "A load of 300 skips lines 3 and 7, leaving lines 1, 2, 5, 6 and 8. That is 5 of 7 statements, or 71 percent.",
    "id": 632
  },
  {
    "domain": "ch4_white_box",
    "question": "In the lift controller below the second decision depends on the result of the first.\n\n1 read(load)\n2 if load > 600:\n3     alarm = true\n4 else:\n5     alarm = false\n6 if alarm:\n7     blockDoors()\n8 print('ready')\n\nWhat is the smallest number of tests that achieves 100 percent branch coverage?",
    "options": {
      "A": "Two tests, one with a heavy load and one with a light load",
      "B": "One test, because the second decision follows the first",
      "C": "Three tests, because one outcome combination is impossible",
      "D": "Four tests, one for each combination of the two decisions"
    },
    "answer": "A",
    "explanation": "A load above 600 makes both decisions true, and a lower load makes both false, so two tests cover all four outcomes. Branch coverage counts outcomes of each decision and not combinations of them.",
    "id": 633
  },
  {
    "domain": "ch4_white_box",
    "question": "The pricing routine below is under test. Each pair is written as (qty, vip).\n\n1 read(qty, vip)\n2 if qty >= 10:\n3     rate = 0.1\n4 else:\n5     rate = 0\n6 if vip:\n7     rate = rate + 0.05\n8 print(rate)\n\nWhich test set reaches 100 percent branch coverage?",
    "options": {
      "A": "(12, true) and (15, true)",
      "B": "(5, false) and (3, false)",
      "C": "(12, true) and (20, false)",
      "D": "(12, false) and (5, true)"
    },
    "answer": "D",
    "explanation": "The first test makes the quantity check true and the vip check false, and the second does the opposite, so all four outcomes occur. The set with (12, true) and (15, true) never makes the quantity check false. The set with (5, false) and (3, false) never makes it true. The last set never makes the quantity check false.",
    "id": 634
  },
  {
    "domain": "ch4_white_box",
    "question": "A test set for the maximum routine below contains (a 200, b 300) and (a 150, b 20). Each numbered line that is not an else line counts as one statement. \n\n1 read(a, b)\n2 if a > b:\n3     big = a\n4 else:\n5     big = b\n6 if big > 100:\n7     print('large')\n8 print(big)\n\nWhich statement is correct?",
    "options": {
      "A": "Branch coverage is 100 percent because both inputs differ",
      "B": "Statement coverage is 86 percent because line 3 is skipped",
      "C": "Statement coverage is 100 percent, but the false outcome of big > 100 never occurs",
      "D": "Branch coverage is 75 percent because the first decision stays false"
    },
    "answer": "C",
    "explanation": "The first test runs the else part and the second runs the then part, so all 7 statements are executed. Both maxima exceed 100, so the second decision is never false and branch coverage stays at 75 percent.",
    "id": 635
  },
  {
    "domain": "ch4_white_box",
    "question": "In the routine below, the loop runs from 1 to n and adds the even numbers.\n\n1 sum = 0\n2 for i = 1 to n:\n3     if i mod 2 == 0:\n4         sum = sum + i\n5 print(sum)\n\nWhat is the smallest value of n that reaches 100 percent branch coverage? A decision has a true and a false outcome and the loop header has two outcomes.",
    "options": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "0"
    },
    "answer": "B",
    "explanation": "With n = 2 the value 1 makes the inner decision false, the value 2 makes it true, and the loop is entered and then left. A value of 1 never gives a true outcome of the inner decision, and 0 never enters the loop. A value of 3 also works but is not the smallest.",
    "id": 636
  },
  {
    "domain": "ch4_white_box",
    "question": "A component contains 40 statements. The test suite executes 34 of them. What is the statement coverage?",
    "options": {
      "A": "85 percent",
      "B": "80 percent",
      "C": "90 percent",
      "D": "15 percent"
    },
    "answer": "A",
    "explanation": "Statement coverage is executed statements divided by all statements, so 34 divided by 40 is 0.85, or 85 percent. The 15 percent value is the share of statements that were not executed.",
    "id": 637
  },
  {
    "domain": "ch4_white_box",
    "question": "A module has 12 branches. The tests exercise 9 of them. How many additional branches must be exercised to reach 100 percent branch coverage?",
    "options": {
      "A": "9 branches",
      "B": "3 branches",
      "C": "4 branches",
      "D": "12 branches"
    },
    "answer": "B",
    "explanation": "Twelve minus nine leaves three branches, and the current coverage is 75 percent. Reading the 9 as the missing count or confusing the percentage with the count gives the other values.",
    "id": 638
  },
  {
    "domain": "ch4_white_box",
    "question": "Four coverage reports were submitted for the same component. Which report cannot be correct?",
    "options": {
      "A": "Statement coverage 92 percent and branch coverage 78 percent",
      "B": "Statement coverage 70 percent and branch coverage 100 percent",
      "C": "Statement coverage 100 percent and branch coverage 85 percent",
      "D": "Statement coverage 60 percent and branch coverage 55 percent"
    },
    "answer": "B",
    "explanation": "Exercising all branches executes all statements, so 100 percent branch coverage forces 100 percent statement coverage. The other pairs are possible because branch coverage may be lower than statement coverage.",
    "id": 639
  },
  {
    "domain": "ch4_white_box",
    "question": "A test lead sets the exit criterion of 90 percent statement coverage for a unit with 250 statements. The suite has executed 200 statements. How many more statements must be executed?",
    "options": {
      "A": "50 statements",
      "B": "20 statements",
      "C": "25 statements",
      "D": "10 statements"
    },
    "answer": "C",
    "explanation": "Ninety percent of 250 is 225 statements. With 200 already executed, 25 more are needed. The value 50 would complete the whole module.",
    "id": 640
  },
  {
    "domain": "ch4_white_box",
    "question": "A tool shows that a component has 48 branches and the tests exercised 36 of them. What is the branch coverage?",
    "options": {
      "A": "36 percent",
      "B": "80 percent",
      "C": "75 percent",
      "D": "25 percent"
    },
    "answer": "C",
    "explanation": "Branch coverage is exercised branches divided by all branches, so 36 divided by 48 equals 0.75, or 75 percent. The 25 percent figure is the share still unexercised.",
    "id": 641
  },
  {
    "domain": "ch4_white_box",
    "question": "A method contains three independent if statements without else parts and one while loop. Each decision has a true and a false outcome. How many branches does it contain?",
    "options": {
      "A": "8",
      "B": "4",
      "C": "7",
      "D": "6"
    },
    "answer": "A",
    "explanation": "Each of the four decisions contributes two outcomes, so the method has 4 times 2, which is 8 branches. Counting only the decisions or forgetting the loop gives the other values.",
    "id": 642
  },
  {
    "domain": "ch4_white_box",
    "question": "An if statement contains another if statement inside its true part, and neither has an else part. How many branches do the two decisions have in total?",
    "options": {
      "A": "2",
      "B": "4",
      "C": "3",
      "D": "6"
    },
    "answer": "B",
    "explanation": "Each decision has a true and a false outcome, so two decisions give four branches, even though the inner decision is reachable only through the outer true outcome.",
    "id": 643
  },
  {
    "domain": "ch4_white_box",
    "question": "A routine uses an if, an else if and a second else if, followed by a final else. Each decision has a true and a false outcome. What is the smallest number of tests that achieves 100 percent branch coverage?",
    "options": {
      "A": "Three tests, one for each decision",
      "B": "Six tests, one for each decision outcome",
      "C": "Four tests, one for each possible final outcome",
      "D": "Two tests, one true and one false"
    },
    "answer": "C",
    "explanation": "Each of the four paths through the chain exercises a different set of outcomes. Four tests cover all six outcomes of the three decisions, and fewer tests leave at least one path or outcome unexercised.",
    "id": 644
  },
  {
    "domain": "ch4_white_box",
    "question": "A developer must pick a coverage item for statement testing. Which one is correct?",
    "options": {
      "A": "A decision outcome in the control flow",
      "B": "An executable statement in the source code",
      "C": "A pair of input values around a boundary",
      "D": "A rule in a table of conditions"
    },
    "answer": "B",
    "explanation": "Statement testing uses executable statements as coverage items. Decision outcomes belong to branch testing, boundary pairs to boundary value analysis and rules to decision table testing.",
    "id": 645
  },
  {
    "domain": "ch4_white_box",
    "question": "Which formula gives the branch coverage of a test suite?",
    "options": {
      "A": "Statements executed divided by the total number of statements, as a percentage",
      "B": "Decisions evaluated divided by the total number of decisions, as a percentage",
      "C": "Branches exercised divided by the total number of branches, as a percentage",
      "D": "Test cases passed divided by the total number of test cases, as a percentage"
    },
    "answer": "C",
    "explanation": "Branch coverage counts the exercised branches against all branches. Counting statements gives statement coverage, and counting passed tests gives a pass rate that says nothing about the structure covered.",
    "id": 646
  },
  {
    "domain": "ch4_white_box",
    "question": "Which of the following is a white-box test technique?",
    "options": {
      "A": "Boundary value analysis",
      "B": "State transition testing",
      "C": "Error guessing",
      "D": "Branch testing"
    },
    "answer": "D",
    "explanation": "Branch testing derives tests from the code structure. The other three derive tests from the specification or from the tester's experience.",
    "id": 647
  },
  {
    "domain": "ch4_white_box",
    "question": "On which test basis are white-box tests mainly derived?",
    "options": {
      "A": "The user stories and the acceptance criteria of the product owner",
      "B": "The defects found in earlier releases of the same product",
      "C": "The code, the architecture or the detailed design of the test object",
      "D": "The business process descriptions supplied by the customer"
    },
    "answer": "C",
    "explanation": "White-box techniques look at the internal structure of the test object. Requirements and user stories feed black-box techniques, and defect history feeds experience-based testing.",
    "id": 648
  },
  {
    "domain": "ch4_white_box",
    "question": "A tester reaches 100 percent branch coverage on a cancellation module, yet a customer later complains that no confirmation email is ever sent. The requirement exists but the developer never coded it. Why did white-box testing miss the problem?",
    "options": {
      "A": "The branch coverage figure was wrong because the email code is not countable by the tool used in the project",
      "B": "White-box testing cannot be used on modules that send messages",
      "C": "The tester skipped the false outcomes of the decisions in the module",
      "D": "Coverage measures the code that exists, so a missing implementation shows up in no coverage item"
    },
    "answer": "D",
    "explanation": "White-box techniques depend on the implementation. If a requirement is not implemented, no statement or branch represents it, so a defect of omission passes unseen. Black-box tests derived from the requirement would catch it.",
    "id": 649
  },
  {
    "domain": "ch4_white_box",
    "question": "During a review a developer follows a function line by line with sample input values and writes down the values of the variables. How can this activity best be described?",
    "options": {
      "A": "A dry run of the code, which applies white-box thinking in static testing",
      "B": "A branch coverage measurement made with an instrumentation tool",
      "C": "A black-box test derived from the interface description",
      "D": "An exploratory test session executed on the running system"
    },
    "answer": "A",
    "explanation": "Following the code by hand is a manual walk through the code that uses its structure but does not execute it, so it is static. A tool measuring coverage needs execution and is dynamic.",
    "id": 650
  },
  {
    "domain": "ch4_white_box",
    "question": "At which test levels can white-box test techniques be applied?",
    "options": {
      "A": "In acceptance testing, where the full system is available to the users and the testers",
      "B": "At any level, though code coverage techniques are most common in component testing",
      "C": "In system testing, because the code has to be complete",
      "D": "In component testing, since higher levels have no structure"
    },
    "answer": "B",
    "explanation": "White-box thinking can be used at all levels, for example the coverage of menu entries at system level. Statement and branch coverage of source code are most often measured at component level.",
    "id": 651
  },
  {
    "domain": "ch4_white_box",
    "question": "A supplier contract requires that unit tests are at least as thorough as 100 percent statement coverage. The team reports 100 percent branch coverage. Does this satisfy the contract?",
    "options": {
      "A": "Yes, because 100 percent branch coverage implies 100 percent statement coverage",
      "B": "No, because statement coverage is a separate measure that has to be shown",
      "C": "Yes, but just when the code contains no loops or decisions",
      "D": "No, because branch coverage ignores statements outside the decisions"
    },
    "answer": "A",
    "explanation": "Branch coverage is the stronger criterion, so a suite with 100 percent branch coverage executes every statement. The contract clause is therefore met.",
    "id": 652
  },
  {
    "domain": "ch4_white_box",
    "question": "A manager is told that the team has reached 100 percent statement coverage and says that the code is now fully tested. What is the best reply?",
    "options": {
      "A": "Statement coverage proves that the requirements are implemented",
      "B": "The statement is right, because the code was executed at least once by the tests of the team and the suite passed",
      "C": "Branch coverage would just repeat the same information",
      "D": "Statement coverage is a weak criterion, so decision outcomes without statements may still be untested"
    },
    "answer": "D",
    "explanation": "Executing each statement once says nothing about untested decision outcomes such as a missing else. It also says nothing about missing requirements or about the quality of expected results.",
    "id": 653
  },
  {
    "domain": "ch4_white_box",
    "question": "In a control flow graph, what is a branch?",
    "options": {
      "A": "A group of statements that is executed under a single decision, without a jump in between",
      "B": "A path from the entry point of the code to its exit point",
      "C": "A test case that exercises a decision outcome",
      "D": "A transfer of control between two nodes, which can be conditional or unconditional"
    },
    "answer": "D",
    "explanation": "A branch is an edge of the control flow graph. Conditional edges come from decisions, while unconditional edges represent a direct jump to the next node. A path is a longer sequence of such edges.",
    "id": 654
  },
  {
    "domain": "ch4_white_box",
    "question": "What is a benefit of measuring code coverage with a tool during test execution?",
    "options": {
      "A": "It shows which requirements are still missing in the code",
      "B": "It gives an objective measure of how much of the code the tests exercised",
      "C": "It proves that the executed code produces the expected results",
      "D": "It replaces the need to design tests from the specification"
    },
    "answer": "B",
    "explanation": "A coverage tool counts what was executed, which gives an objective and comparable figure. It does not judge the correctness of results and does not reveal missing functions.",
    "id": 655
  },
  {
    "domain": "ch4_white_box",
    "question": "A suite reaches 100 percent branch coverage, but the test cases check no expected results and only call the functions. Which statement is correct?",
    "options": {
      "A": "The suite is perfect because every branch was executed",
      "B": "The coverage figure is invalid because tests without oracles cannot run on the system under test",
      "C": "The coverage figure is high but defects can still pass unnoticed because nothing is verified",
      "D": "Statement coverage has to be lower than branch coverage in this case"
    },
    "answer": "C",
    "explanation": "Coverage describes what was executed, not what was checked. Without an expected result the tests cannot reveal wrong behaviour even when each branch runs.",
    "id": 656
  },
  {
    "domain": "ch4_white_box",
    "question": "Which definition of coverage is correct?",
    "options": {
      "A": "The number of defects found per hundred test cases executed",
      "B": "The share of requirements that have at least one passed test",
      "C": "The percentage of test cases that were executed within the planned time and without a failed result",
      "D": "The degree to which specified coverage items have been exercised by a test suite, expressed as a percentage"
    },
    "answer": "D",
    "explanation": "Coverage always relates exercised coverage items to the total of those items. The other answers describe a defect rate, requirements traceability and execution progress.",
    "id": 657
  },
  {
    "domain": "ch4_white_box",
    "question": "Which of the following statements about white-box techniques is false?",
    "options": {
      "A": "100 percent branch coverage implies 100 percent statement coverage",
      "B": "They can be used to measure how much of the code the tests exercised",
      "C": "100 percent statement coverage always implies 100 percent branch coverage",
      "D": "They take the implementation of the test object into account"
    },
    "answer": "C",
    "explanation": "The relationship runs one way only: branch coverage includes statement coverage, not the other way. An if without an else shows the gap, because the missing false outcome has no statement.",
    "id": 658
  },
  {
    "domain": "ch4_white_box",
    "question": "A coverage report shows that three statements in a payment module have never been executed. What is the best next step for the tester?",
    "options": {
      "A": "Accept the report because three statements is a small share of the module and the rest was run in the test cycle",
      "B": "Find out why they were not reached and design tests for them, or ask for dead code to be removed",
      "C": "Delete the three statements from the coverage calculation",
      "D": "Lower the coverage target until the report shows 100 percent"
    },
    "answer": "B",
    "explanation": "Unexecuted statements are either missing tests or dead code. The tester analyses which one and acts, because a payment module carries high risk.",
    "id": 659
  },
  {
    "domain": "ch4_white_box",
    "question": "A team inherits a legacy module with no documentation and an outdated specification. Which approach makes the best use of white-box techniques here?",
    "options": {
      "A": "Derive tests from the specification and ignore the code structure",
      "B": "Derive tests from the code structure and measure coverage to find untested parts",
      "C": "Postpone testing until a current specification has been written",
      "D": "Rely on error guessing based on the developer's own opinions"
    },
    "answer": "B",
    "explanation": "White-box techniques use the implementation as their basis, which helps when the specification is vague or outdated. Coverage then shows how much of the module is exercised.",
    "id": 660
  },
  {
    "domain": "ch4_white_box",
    "question": "A team cannot reach 100 percent statement coverage of a module because several error-handling statements need a hardware fault to be triggered. What is a sensible response?",
    "options": {
      "A": "Remove the error-handling code so coverage reaches 100 percent",
      "B": "Report the module as untestable and stop the further testing of the other modules in the project",
      "C": "Count the unreached statements as executed in the report",
      "D": "Set a target below 100 percent for this module and record the excluded statements with a reason"
    },
    "answer": "D",
    "explanation": "A coverage target is a judgement on risk and effort. Where statements cannot be triggered reasonably, a lower target with a documented reason is honest, while hiding or deleting code is not.",
    "id": 661
  },
  {
    "domain": "ch4_white_box",
    "question": "In a while loop, does the tester need a test with zero iterations to reach 100 percent branch coverage of the loop decision?",
    "options": {
      "A": "Yes, because zero iterations is a branch of its own",
      "B": "Yes, because the true outcome needs the loop to be skipped first before the body is executed",
      "C": "No, because the loop decision has no false outcome",
      "D": "No, because the false outcome also occurs when the loop ends after one or more iterations"
    },
    "answer": "D",
    "explanation": "The condition is true when an iteration starts and false when the loop ends. A test with at least one iteration already produces both outcomes, so zero iterations is not needed for branch coverage.",
    "id": 662
  },
  {
    "domain": "ch4_white_box",
    "question": "A tester says that an if statement without an else part has only one branch to cover because there is nothing in the false path. How should this be answered?",
    "options": {
      "A": "It has one branch, so the tester is right",
      "B": "It has three branches, one for each line of the construct, including the end of the if statement",
      "C": "It has two branches: the true outcome and the false outcome, which skips the then part",
      "D": "It has no branches, because branches need an else part"
    },
    "answer": "C",
    "explanation": "A decision always has a true and a false outcome. When there is no else part the false outcome simply continues after the if, and it still counts as a branch.",
    "id": 663
  },
  {
    "domain": "ch4_white_box",
    "question": "Which of the following is a weakness of white-box testing?",
    "options": {
      "A": "It cannot be used while the specification is vague or outdated",
      "B": "Missing functionality cannot be found by looking at code that does not exist",
      "C": "It gives no objective measure of how much code was tested",
      "D": "It can be applied just after the system is in production"
    },
    "answer": "B",
    "explanation": "White-box tests rely on the code, so a requirement that was never implemented leaves no coverage item. The other answers describe strengths or are untrue.",
    "id": 664
  },
  {
    "domain": "ch4_white_box",
    "question": "Which of the following is a strength of white-box testing?",
    "options": {
      "A": "It finds omitted requirements by comparing code and specification",
      "B": "It needs no knowledge of programming, so a tester without a technical background can apply it to the code of the unit",
      "C": "It considers the whole implementation, so defects can be found even when the specification is incomplete",
      "D": "It checks the usability of the product from the user's viewpoint"
    },
    "answer": "C",
    "explanation": "Because the whole implementation is taken into account, white-box tests do not depend on a complete specification. Omissions and usability need other approaches.",
    "id": 665
  },
  {
    "domain": "ch4_white_box",
    "question": "A tester has the control flow graph of a function with 10 nodes and 14 edges and wants to explain branch coverage to the team. Which statement is correct?",
    "options": {
      "A": "Branch coverage looks at the nodes of the graph, so each node is a coverage item",
      "B": "Branch coverage looks at the edges of the graph, so each edge is a coverage item",
      "C": "Branch coverage looks at the number of paths, which is 14",
      "D": "Branch coverage looks at the loops, so 10 tests are needed"
    },
    "answer": "B",
    "explanation": "A branch corresponds to an edge between two nodes of the control flow graph. Nodes correspond to statements and are the coverage items for statement coverage.",
    "id": 666
  },
  {
    "domain": "ch4_white_box",
    "question": "A project must choose between statement testing and branch testing for a safety-related unit. Which reason favours branch testing?",
    "options": {
      "A": "It requires the outcomes of every decision, so it finds more situations than statement testing",
      "B": "It needs fewer test cases than statement testing, because the decisions are covered in fewer runs of the program",
      "C": "It measures the requirements instead of the code structure",
      "D": "It removes the need for black-box tests"
    },
    "answer": "A",
    "explanation": "Branch testing also exercises false outcomes of decisions that hold no statement, so it is the stronger criterion. It usually needs at least as many tests as statement testing.",
    "id": 667
  },
  {
    "domain": "ch4_white_box",
    "question": "A developer says a unit is thoroughly tested because the suite executes every statement of a function with the single call below. The function contains an if with no else.\n\n1 read(order)\n2 if order.total > 500:\n3     applyFreeShipping()\n4 close(order)\n\nWhich test is still missing for branch coverage?",
    "options": {
      "A": "A test where order.total is above 500 a second time",
      "B": "A test where order.total is 500 or less, so the if is false",
      "C": "A test that calls close(order) without reading the order",
      "D": "A test where applyFreeShipping() is called twice"
    },
    "answer": "B",
    "explanation": "The single call has a total above 500 and runs all statements. The false outcome of the if remains unexercised and needs a total of 500 or less.",
    "id": 668
  },
  {
    "domain": "ch4_white_box",
    "question": "A coverage report lists statement coverage 100 percent and branch coverage 100 percent for a component. Which of the following can the tester conclude?",
    "options": {
      "A": "The component contains no defects",
      "B": "Every requirement is implemented in the component",
      "C": "Every combination of input values has been tested at least once by the suite",
      "D": "Every statement and every decision outcome was executed at least once"
    },
    "answer": "D",
    "explanation": "Coverage shows what was executed. It cannot show the absence of defects, missing requirements or the number of input combinations tested.",
    "id": 669
  },
  {
    "domain": "ch4_white_box",
    "question": "A tester compares two test suites for the same unit. Suite A reaches 100 percent branch coverage and suite B reaches 100 percent statement coverage with fewer tests. Which suite is more demanding with respect to the code structure?",
    "options": {
      "A": "Suite A, because branch coverage includes the statement coverage and the decision outcomes",
      "B": "Suite B, because it reaches its target with fewer tests",
      "C": "Both are equal, because 100 percent means every line ran",
      "D": "Suite B, because statement coverage is the stronger criterion for the structure of the code under test"
    },
    "answer": "A",
    "explanation": "Branch coverage subsumes statement coverage and adds the decision outcomes, so suite A is stronger. A smaller suite is not stronger just because it is smaller.",
    "id": 670
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "A tester designs tests from knowledge of past defects in similar payment modules, such as rounding errors and missing currency checks. Which technique is this?",
    "options": {
      "A": "Boundary value analysis",
      "B": "Statement testing",
      "C": "Decision table testing",
      "D": "Error guessing"
    },
    "answer": "D",
    "explanation": "Error guessing anticipates errors, defects and failures from the tester's knowledge of past behavior, typical developer mistakes and failures in similar applications.",
    "id": 671
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "Which knowledge does error guessing rely on according to the syllabus?",
    "options": {
      "A": "The states and transitions defined in the specification of the system",
      "B": "The partitions of the input domain and the boundaries between them",
      "C": "How the application worked in the past and typical developer defects",
      "D": "The control flow graph of the code and the number of branches it contains"
    },
    "answer": "C",
    "explanation": "Error guessing uses experience: past behavior, typical developer errors and failures seen in similar applications. Coverage of code or models is not its basis.",
    "id": 672
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "A tester keeps a list of likely defects and designs tests aimed at provoking each one. What is this methodical form of error guessing called?",
    "options": {
      "A": "Walkthrough",
      "B": "Fault attack",
      "C": "Exploratory session",
      "D": "Acceptance criterion"
    },
    "answer": "B",
    "explanation": "A fault attack is a methodical approach to error guessing: the tester builds a list of possible errors, defects and failures and designs tests to expose them.",
    "id": 673
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "Which of the following is a typical defect area an error guesser would probe for input handling?",
    "options": {
      "A": "A state in the model lacks outgoing transitions for valid events",
      "B": "Two partitions overlap in the equivalence class table of the field",
      "C": "Correct input is not accepted, or parameters are wrong or missing from the call",
      "D": "A branch in the code is not reached by the existing tests"
    },
    "answer": "C",
    "explanation": "The syllabus lists input errors such as correct input not accepted or wrong or missing parameters. The other items refer to code coverage, partition or model analysis.",
    "id": 674
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "A tester suspects that the developers often forget to initialize variables. Which test idea fits error guessing for the data category?",
    "options": {
      "A": "List the rules of the decision table and test one case per rule",
      "B": "Run a function right after start-up to see whether default values are set",
      "C": "Test the lowest and highest valid value of each input field",
      "D": "Execute each branch of the function at least once to reach the coverage target"
    },
    "answer": "B",
    "explanation": "Incorrect initialization is a data-related error. Testing the first use of a function exposes missing defaults. The alternatives are other techniques.",
    "id": 675
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "A team has little documentation and two days before release. The tester wants to learn the product while testing it. Which technique is most suitable?",
    "options": {
      "A": "Collaborative user story writing",
      "B": "Decision table testing",
      "C": "Branch testing",
      "D": "Exploratory testing"
    },
    "answer": "D",
    "explanation": "Exploratory testing is useful when specifications are few or inadequate or when there is significant time pressure.",
    "id": 676
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "Which statement describes exploratory testing correctly?",
    "options": {
      "A": "Tests are designed first, then executed by another tester after a formal approval step",
      "B": "Tests are designed, executed and evaluated together while the tester learns",
      "C": "Tests are derived from a model, and their execution is planned for later",
      "D": "Tests are written by the developer, who runs them before each release"
    },
    "answer": "B",
    "explanation": "In exploratory testing, design, execution and evaluation happen simultaneously, using the tester's learning to guide the next test.",
    "id": 677
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "In session-based testing, which element guides the tester's work during a session?",
    "options": {
      "A": "A scripted test procedure with expected result for each step",
      "B": "A test charter that contains the test objectives of the session",
      "C": "A state diagram that defines the valid and invalid transitions of the object",
      "D": "A decision table that lists the combinations of conditions in the test object"
    },
    "answer": "B",
    "explanation": "Session-based exploratory testing uses a time-boxed session guided by a test charter with objectives, followed by a debriefing.",
    "id": 678
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "What usually follows a session of session-based exploratory testing?",
    "options": {
      "A": "A full regression run of the scripted test cases of the release",
      "B": "A debriefing between the tester and interested stakeholders",
      "C": "A calculation of statement coverage for the tested components",
      "D": "A review of the source code by an independent inspection team"
    },
    "answer": "B",
    "explanation": "The syllabus describes a debriefing after the session, in which the tester and interested stakeholders discuss the test results.",
    "id": 679
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "A test team schedules exploratory sessions of 90 minutes. Four testers each run two sessions. How many hours of exploratory testing are planned?",
    "options": {
      "A": "12 hours",
      "B": "9 hours",
      "C": "14 hours",
      "D": "10 hours"
    },
    "answer": "A",
    "explanation": "4 testers x 2 sessions = 8 sessions, 8 x 90 minutes = 720 minutes, which is 12 hours.",
    "id": 680
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "Which factor makes exploratory testing more effective?",
    "options": {
      "A": "A tool that generates test inputs from the requirements text and runs them unattended",
      "B": "A complete coverage model that fixes the number of tests to run",
      "C": "A very large number of detailed scripted test cases prepared in advance by the test lead",
      "D": "An experienced tester with domain knowledge, curiosity and analytical skills"
    },
    "answer": "D",
    "explanation": "The syllabus states that exploratory testing is more effective with a tester who is experienced, has domain knowledge and strong skills like curiosity and creativeness.",
    "id": 681
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "Why is exploratory testing often combined with more formal techniques?",
    "options": {
      "A": "It produces the exact same test cases that the formal techniques produce",
      "B": "It also complements systematic techniques by finding defects those may miss in practice",
      "C": "It replaces them, since systematic techniques are not needed in agile teams",
      "D": "It is cheaper because it needs less tester product knowledge"
    },
    "answer": "B",
    "explanation": "Exploratory testing complements more formal techniques. It does not replace them.",
    "id": 682
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "What can a tester use to document the steps followed and discoveries made in an exploratory session?",
    "options": {
      "A": "Review checklists for inspections",
      "B": "State transition tables",
      "C": "Test session sheets",
      "D": "Decision table columns"
    },
    "answer": "C",
    "explanation": "In session-based testing, session sheets record the steps and discoveries, which supports the debriefing.",
    "id": 683
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "A tester prepares a list with items such as 'Is every mandatory field marked clearly?' and 'Is an error message shown for invalid dates?'. Which technique is being applied?",
    "options": {
      "A": "Checklist-based testing",
      "B": "Statement testing",
      "C": "Equivalence partitioning",
      "D": "Exploratory testing"
    },
    "answer": "A",
    "explanation": "Checklist-based testing covers test conditions taken from a checklist whose items are often phrased as questions.",
    "id": 684
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "Which of the following is a suitable source for building a checklist?",
    "options": {
      "A": "Experience, user concerns, and knowledge of why software fails",
      "B": "The partitions derived from the input data of one component under test",
      "C": "The control flow graph of the code and its cyclomatic complexity values",
      "D": "The list of test cases executed in the last regression cycle of the release"
    },
    "answer": "A",
    "explanation": "Checklists can be built from experience, user concerns and knowledge of typical failures, and can be updated with defect analysis.",
    "id": 685
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "Which item is a poor choice for a test checklist?",
    "options": {
      "A": "An item phrased as a question about a user interface property",
      "B": "An item that can be checked separately and directly",
      "C": "An item based on a high severity defect found last year",
      "D": "An item that a tool could check automatically"
    },
    "answer": "D",
    "explanation": "Checklists should not contain items that can be checked automatically, items better suited as entry or exit criteria, or items too general.",
    "id": 686
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "A checklist has not changed for three years, and developers have learned to avoid the listed mistakes. What should the team do?",
    "options": {
      "A": "Keep it unchanged so that the results stay comparable with the earlier years",
      "B": "Update it regularly from defect analysis and add entries for new serious defects",
      "C": "Stop using it, since a checklist finds few defects in mature code",
      "D": "Replace it with a much longer list that names each possible failure"
    },
    "answer": "B",
    "explanation": "Entries can become less effective over time. Checklists should be updated on the basis of defect analysis while avoiding excessive length.",
    "id": 687
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "What is a likely effect of using only high-level checklist items?",
    "options": {
      "A": "Reduced coverage and reduced variability, because high-level items are not executable",
      "B": "More variability and potentially more coverage, but less repeatability",
      "C": "High repeatability and complete coverage of each single requirement",
      "D": "Little variation, since the checklist fixes each input and result"
    },
    "answer": "B",
    "explanation": "High-level checklists give guidance, but each tester may vary the tests, which can raise coverage and lower repeatability.",
    "id": 688
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "Which statement best distinguishes checklist-based testing from exploratory testing?",
    "options": {
      "A": "Checklist-based testing derives tests from source code, while exploratory testing uses formal models",
      "B": "Checklist-based testing requires executable code, while exploratory testing works on documents",
      "C": "Checklist-based testing follows prepared items, while exploratory testing learns while designing the tests",
      "D": "Checklist-based testing is automated by tools, while exploratory testing is performed manually"
    },
    "answer": "C",
    "explanation": "Both are experience-based. The checklist supplies test conditions in advance, whereas exploratory testing designs tests as learning progresses.",
    "id": 689
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "Which three aspects are called the '3 Cs' of a user story?",
    "options": {
      "A": "Card, Conversation and Confirmation",
      "B": "Context, Condition, Criterion",
      "C": "Customer, Code, Coverage",
      "D": "Collaboration, Completion, Closure"
    },
    "answer": "A",
    "explanation": "The 3 Cs are Card (the medium), Conversation (how the software will be used) and Confirmation (the acceptance criteria).",
    "id": 690
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "In the 3 Cs of a user story, which C corresponds to the acceptance criteria?",
    "options": {
      "A": "Conversation",
      "B": "Card",
      "C": "Contract summary",
      "D": "Confirmation"
    },
    "answer": "D",
    "explanation": "Confirmation consists of the acceptance criteria. The Card describes the story and the Conversation explains how it will be used.",
    "id": 691
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "Which format is the most common for writing a user story?",
    "options": {
      "A": "As a [role], I want [goal], so that I can [business value]",
      "B": "If [condition] then [action] else [alternative action]",
      "C": "State [x] on event [e] with guard [g] moves to state [y] again",
      "D": "Given [precondition], when [event], then [expected result of the story]"
    },
    "answer": "A",
    "explanation": "The common user story format names a role, a goal and a resulting business value. Given/When/Then belongs to acceptance criteria.",
    "id": 692
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "A user story is too large to finish within one iteration. Which INVEST property does it violate?",
    "options": {
      "A": "Independent",
      "B": "Negotiable",
      "C": "Small",
      "D": "Valuable"
    },
    "answer": "C",
    "explanation": "INVEST stands for Independent, Negotiable, Valuable, Estimable, Small, Testable. A story that cannot fit the iteration is not small.",
    "id": 693
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "A stakeholder cannot say how the team could check a story. Which INVEST property is most likely missing?",
    "options": {
      "A": "Estimable",
      "B": "Independent",
      "C": "Testable",
      "D": "Small"
    },
    "answer": "C",
    "explanation": "If nobody knows how to test a story, it may be unclear, may not reflect real value, or the stakeholder may need help testing.",
    "id": 694
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "A story can only be delivered after another story has been finished. Which INVEST property is affected?",
    "options": {
      "A": "Independent",
      "B": "Negotiable",
      "C": "Estimable",
      "D": "Valuable to users"
    },
    "answer": "A",
    "explanation": "Good stories can be developed in any order. A hard dependency on another story breaks the Independent property.",
    "id": 695
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "Which perspectives does collaborative user story writing combine?",
    "options": {
      "A": "Planning, execution and closure",
      "B": "Management, finance and marketing",
      "C": "Hardware, software and network",
      "D": "Business, development and testing views"
    },
    "answer": "D",
    "explanation": "Collaboration lets the team reach a shared vision by taking into account the business, development and testing perspectives.",
    "id": 696
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "Which techniques can be used to write user stories collaboratively?",
    "options": {
      "A": "Boundary value analysis and decision tables",
      "B": "Brainstorming and mind mapping",
      "C": "Statement coverage and branch coverage",
      "D": "Walkthroughs and technical inspections"
    },
    "answer": "B",
    "explanation": "The syllabus names brainstorming and mind mapping as techniques supporting collaborative authoring of user stories.",
    "id": 697
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "Which purpose do acceptance criteria serve?",
    "options": {
      "A": "They define the scope of the story and help stakeholders reach consensus",
      "B": "They list the defects found while the story was being implemented",
      "C": "They replace the user story card once the Conversation has ended for the team",
      "D": "They measure the statement coverage reached by the acceptance tests"
    },
    "answer": "A",
    "explanation": "Acceptance criteria define scope, create consensus, describe positive and negative scenarios, serve as a basis for acceptance testing and support planning.",
    "id": 698
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "Which are the two most common formats for acceptance criteria?",
    "options": {
      "A": "Static and dynamic",
      "B": "Scenario-oriented and rule-oriented formats",
      "C": "Time-oriented and cost-oriented",
      "D": "Risk-oriented and priority-oriented"
    },
    "answer": "B",
    "explanation": "Scenario-oriented criteria use Given/When/Then. Rule-oriented criteria use a verification list or a tabulated input-output mapping.",
    "id": 699
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "Which acceptance criterion is written in the scenario-oriented Given/When/Then style?",
    "options": {
      "A": "The system shall respond to a coupon check within 2 seconds under normal load",
      "B": "Coupons stay valid for 30 days after the date of issue, then they expire",
      "C": "Given a valid coupon, when the code is entered, then the total drops by 10 percent",
      "D": "The coupon field accepts up to 12 characters and rejects blank input from the user online"
    },
    "answer": "C",
    "explanation": "Given/When/Then names a precondition, an action and an expected result. The others are rule-oriented statements.",
    "id": 700
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "A team documents acceptance criteria as a bullet list of verification points and a table mapping input to output. Which format is this?",
    "options": {
      "A": "Scenario-oriented",
      "B": "Session-based",
      "C": "Rule-oriented",
      "D": "Model-based"
    },
    "answer": "C",
    "explanation": "Bullet point verification lists and tabulated input-output mappings are rule-oriented formats.",
    "id": 701
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "In 'Given a cart with two items, when the customer removes one item, then the cart shows one item', what does the 'Given' part describe?",
    "options": {
      "A": "The precondition or starting situation",
      "B": "The priority of the user story",
      "C": "The action performed by the user",
      "D": "The expected result of the scenario that follows"
    },
    "answer": "A",
    "explanation": "In Given/When/Then, Given sets the precondition, When states the action or event, and Then states the expected outcome.",
    "id": 702
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "In the Given/When/Then format, which part states the expected result?",
    "options": {
      "A": "Then",
      "B": "And",
      "C": "Given",
      "D": "When"
    },
    "answer": "A",
    "explanation": "Then specifies the expected result after the action in When, under the precondition given by Given.",
    "id": 703
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "Which statement about ATDD is correct?",
    "options": {
      "A": "It is an approach where the acceptance tests are written after the release is done",
      "B": "It is an approach where tests are derived from the code structure",
      "C": "It is a test-first approach where test cases are created before the implementation starts",
      "D": "It is an approach where developers alone write the unit tests for the new code"
    },
    "answer": "C",
    "explanation": "In ATDD, tests are derived from acceptance criteria and created before implementation, which guides developers.",
    "id": 704
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "With which activity does acceptance test-driven development usually start?",
    "options": {
      "A": "The calculation of statement coverage for the new component under test",
      "B": "Execution of an automated regression suite on the shared test environment overnight",
      "C": "A specification workshop analyzing the user story and its acceptance criteria",
      "D": "A code review of the finished implementation by an independent inspector"
    },
    "answer": "C",
    "explanation": "ATDD starts with a specification workshop in which the story and criteria are discussed and ambiguities and defects in the story are resolved.",
    "id": 705
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "Who may create the test cases in ATDD?",
    "options": {
      "A": "The team as a whole, or a tester alone, with different perspectives",
      "B": "An independent test team after the implementation has ended",
      "C": "The product owner, who then hands them over without review",
      "D": "A single developer who will later implement the user story"
    },
    "answer": "A",
    "explanation": "Test cases can be created by the team as a whole or by the tester alone, based on the acceptance criteria.",
    "id": 706
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "In ATDD, which kind of test cases is normally designed first?",
    "options": {
      "A": "Negative test cases that cover error conditions and exceptions",
      "B": "Performance tests under maximum load of the production system",
      "C": "Security tests that attack the interfaces with malformed data",
      "D": "Positive test cases that confirm correct behavior"
    },
    "answer": "D",
    "explanation": "The syllabus says the first test cases are typically positive. Negative tests follow, and non-functional characteristics come last.",
    "id": 707
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "How should ATDD test cases be expressed?",
    "options": {
      "A": "In a data format that tools parse but business users struggle to interpret",
      "B": "In the programming language of the component, so developers can run them directly",
      "C": "In natural language that stakeholders understand, with preconditions, inputs and outcomes",
      "D": "In a formal notation that the test automation engineer alone can read"
    },
    "answer": "C",
    "explanation": "Test cases must be understandable to stakeholders, usually as natural-language sentences containing preconditions, inputs and postconditions.",
    "id": 708
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "A tester notices that two ATDD test cases describe the same characteristic of the user story. What does the syllabus recommend?",
    "options": {
      "A": "The second test case should be moved to the next iteration",
      "B": "Both should be kept so that the characteristic is tested twice",
      "C": "Both should be merged into a test case beyond the story's scope",
      "D": "No two test cases should describe the same characteristic"
    },
    "answer": "D",
    "explanation": "ATDD test cases must cover all characteristics of the story, not go beyond it, and no two should describe the same characteristic.",
    "id": 709
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "What happens to ATDD test cases when they are captured in a format supported by an automation framework?",
    "options": {
      "A": "They are deleted after the first successful execution on the build",
      "B": "They are executed by the product owner when the project is complete",
      "C": "They have to be rewritten from scratch, since executable tests contradict the written criteria",
      "D": "Developers can automate them during implementation, making them executable requirements"
    },
    "answer": "D",
    "explanation": "Acceptance tests that are automated alongside the implementation become executable requirements.",
    "id": 710
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "A tester wants to focus on typical failures seen in similar apps. Which experience-based technique fits, and which knowledge source does it use?",
    "options": {
      "A": "Exploratory testing, using the states defined in a state diagram",
      "B": "Error guessing, using the number of branches in the component",
      "C": "Error guessing, using failures seen in other similar applications",
      "D": "Checklist-based testing, using the structure of the source code"
    },
    "answer": "C",
    "explanation": "Error guessing draws on past behavior, typical developer errors and failures of similar applications.",
    "id": 711
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "A test lead states: 'Experience-based techniques are only for testers who have no specification.' Which reply is best?",
    "options": {
      "A": "Correct, since they are not compatible with specification-based techniques",
      "B": "Correct, since they need little tester knowledge or product experience",
      "C": "They are used to measure the achieved coverage of the specification items",
      "D": "They also complement systematic techniques by finding defects those may miss"
    },
    "answer": "D",
    "explanation": "Experience-based techniques are valuable alone when specifications are poor and as a complement to formal techniques.",
    "id": 712
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "What does the 'N' in INVEST stand for, and what does it mean for a story?",
    "options": {
      "A": "Negotiable: details are discussed and agreed rather than fixed up front",
      "B": "Necessary: the story is required for the current release",
      "C": "Normalized: the story follows a prescribed template and wording",
      "D": "Numbered: the story carries a unique identifier in the backlog"
    },
    "answer": "A",
    "explanation": "Negotiable stories leave room for conversation about details, and are not a fixed contract.",
    "id": 713
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "Which INVEST property means that the team can judge the effort needed for the story?",
    "options": {
      "A": "Negotiable",
      "B": "Independent",
      "C": "Valuable",
      "D": "Estimable"
    },
    "answer": "D",
    "explanation": "Estimable stories are clear enough for the team to size. Vague stories cannot be estimated reliably.",
    "id": 714
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "A product owner shares a story only on a card and the team never discusses it. Which of the 3 Cs is missing?",
    "options": {
      "A": "Confirmation",
      "B": "Conversation",
      "C": "Coverage criterion",
      "D": "Card"
    },
    "answer": "B",
    "explanation": "The Conversation explains how the software will be used and leads to the acceptance criteria. Without it the story lacks shared understanding.",
    "id": 715
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "Which statement about the tester's role in collaborative user story writing is correct?",
    "options": {
      "A": "Testers decide alone which stories will be included in the next release",
      "B": "Testers contribute the testing view so the story is clear and testable",
      "C": "Testers write the production code for the story together with the product owner",
      "D": "Testers are excluded because the business writes the stories"
    },
    "answer": "B",
    "explanation": "Collaborative authoring brings the business, development and testing perspectives together. Testers help make stories clear and testable.",
    "id": 716
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "Which of these acceptance criteria is rule-oriented?",
    "options": {
      "A": "Given a registered user, when a wrong password is entered, then access is denied",
      "B": "A password must contain at least 8 characters and one digit",
      "C": "When a user logs out, the session is closed and the user sees the start page",
      "D": "Given an empty cart, when the user clicks pay, then a message is shown"
    },
    "answer": "B",
    "explanation": "A plain statement of a rule or constraint is rule-oriented. Given/When/Then wording marks scenario-oriented criteria.",
    "id": 717
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "An acceptance criterion says 'The report loads quickly'. What is the main problem with it?",
    "options": {
      "A": "It is written in scenario-oriented form, which the syllabus does not allow",
      "B": "It is ambiguous and not testable because it gives no measurable value",
      "C": "It describes a negative scenario, but positive ones are preferred in criteria",
      "D": "It is too detailed and prescribes the technical solution of the team"
    },
    "answer": "B",
    "explanation": "Acceptance criteria must be well-defined and unambiguous. Without a measurable value, the criterion cannot be checked.",
    "id": 718
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "A team applies exploratory testing and wants it to be time-boxed and structured. Which approach should they use?",
    "options": {
      "A": "Session-based testing guided by test charters",
      "B": "Statement testing with a coverage target of 100 percent",
      "C": "Boundary value analysis with two values per boundary",
      "D": "Walkthroughs led by the author of the work product"
    },
    "answer": "A",
    "explanation": "Session-based testing structures exploratory testing through time-boxed sessions and charters.",
    "id": 719
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "Which statement about coverage in exploratory session-based testing is correct?",
    "options": {
      "A": "Objectives act as high-level test conditions, and coverage items are identified during the session",
      "B": "Coverage items are fixed in advance and may not change once the session starts",
      "C": "Coverage is measured by counting the executed statements in the source code of the test object",
      "D": "Coverage is not discussed since test objectives do not exist for sessions"
    },
    "answer": "A",
    "explanation": "In session-based testing the charter objectives act as high-level test conditions, and the coverage items are identified and tested during the session.",
    "id": 720
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "A checklist-based tester finds the checklist item 'Is the application usable?' too vague to check. Which property of good checklist items is violated?",
    "options": {
      "A": "Each item should describe an entry criterion of the test process",
      "B": "Each item should be automated by the test execution tool",
      "C": "Each item should be checkable separately and directly",
      "D": "Each item should be a statement and not be phrased as a question"
    },
    "answer": "C",
    "explanation": "Items that are too general cannot be checked directly. Items are often phrased as questions and should be checkable one by one.",
    "id": 721
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "A user story is 'As a customer, I want to save my address, so that I can order faster.' Which part states the business value?",
    "options": {
      "A": "As a customer",
      "B": "Given a saved address on file",
      "C": "So that I can order faster next time",
      "D": "I want to save my address"
    },
    "answer": "C",
    "explanation": "In the common user story format, the 'so that' clause states the resulting business value for the role.",
    "id": 722
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "Why do testers write acceptance tests with the team before development in ATDD?",
    "options": {
      "A": "They remove the need to maintain acceptance criteria later in the project",
      "B": "They make sure the delivered feature contains zero defects after the release",
      "C": "They allow the developers to skip the unit testing of the new code in the iteration",
      "D": "The examples help the team implement the story correctly and find gaps early"
    },
    "answer": "D",
    "explanation": "Test-first examples clarify expectations and reveal ambiguities, guiding correct implementation. They do not guarantee defect-free results.",
    "id": 723
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "Which situation is best suited for exploratory testing?",
    "options": {
      "A": "Requirements are vague, the schedule is tight, and the tester knows the domain",
      "B": "The specification is detailed, stable and contains a complete decision table",
      "C": "The system has no user interface and runs as a batch process overnight",
      "D": "A regulator demands scripted and repeatable evidence of each single test step taken"
    },
    "answer": "A",
    "explanation": "Exploratory testing helps with few or inadequate specifications and time pressure, and works best with experienced testers.",
    "id": 724
  },
  {
    "domain": "ch4_erfahrung_kollab",
    "question": "The 'Conversation' in a user story is documented only verbally. Which statement is correct?",
    "options": {
      "A": "That is not allowed, since verbal talks are forbidden in agile teams",
      "B": "That is allowed, since the Conversation replaces the acceptance criteria",
      "C": "That is not allowed, since the Conversation has to be written down",
      "D": "That is allowed, since the Conversation may be documented or purely verbal"
    },
    "answer": "D",
    "explanation": "The syllabus states that the Conversation can be documented or verbal. Acceptance criteria are usually its result.",
    "id": 725
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "A test manager is asked what a test plan is for. Which answer matches the purpose of a test plan in the ISTQB CTFL v4.0 syllabus?",
    "options": {
      "A": "It describes the test objectives, resources and activities needed to reach them, and communicates them to the team and stakeholders.",
      "B": "It lists the exact input values and expected results of every test case designed for the project and release.",
      "C": "It defines the coding standards that developers follow while building the component under test in each sprint.",
      "D": "It records the number of defects found per test level after execution and compares them with earlier releases."
    },
    "answer": "A",
    "explanation": "A test plan documents the objectives, the resources and the activities needed to meet them, and serves as a communication vehicle. Detailed test cases belong to test design, defect counts belong to reports, and coding standards belong to development guidelines.",
    "id": 726
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Which of the following is typically part of the content of a test plan?",
    "options": {
      "A": "The final defect density of the released product, calculated after the end of the warranty period.",
      "B": "The test approach, covering test levels, test types, test techniques and the test deliverables to be produced.",
      "C": "The step-by-step execution log of every test run, including the tester name and the time of each run and the build identifier of the system.",
      "D": "The source code of the automated regression scripts together with the list of their code reviewers."
    },
    "answer": "B",
    "explanation": "A test plan includes the test approach with levels, types, techniques and deliverables. Execution logs and final defect density only exist after testing, and automation source code is testware, not plan content.",
    "id": 727
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "A project manager asks which information about the project setting belongs in the context section of a test plan. Which is correct?",
    "options": {
      "A": "The actual results of the last test cycle, the defects still open and the names of the testers involved and the test environment that they used.",
      "B": "The detailed state transition diagram of the system together with the derived test cases and their data.",
      "C": "The tool vendor invoices, the licence expiry dates and the monthly cost of each tool used in the team.",
      "D": "The scope of testing, the test objectives, the constraints and the test basis on which the tests are founded."
    },
    "answer": "D",
    "explanation": "The context of a test plan covers scope, objectives, constraints and the test basis. Actual results belong to progress reports, derived test cases belong to test design, and invoices are administrative data.",
    "id": 728
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "In a test plan, a table lists product and project risks with their likelihood, impact and planned countermeasures. Which section is this?",
    "options": {
      "A": "The budget and schedule, which assigns testers to test cases and fixes the date of each test run.",
      "B": "The test basis, which collects the documents from which the requirements for testing are derived.",
      "C": "The risk register, which records each risk together with the way it will be mitigated or monitored.",
      "D": "The communication plan, which defines how often status messages are sent and in which format they appear."
    },
    "answer": "C",
    "explanation": "A risk register is part of the test plan and holds risks, their likelihood and impact, and the response. Communication, test basis and schedule are different sections with different content.",
    "id": 729
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "A team writes down that test results will be mailed to all stakeholders every Friday using a standard template. Which test plan part does this describe?",
    "options": {
      "A": "Test approach, meaning the way that test techniques are selected and applied to the different test levels.",
      "B": "Test basis, meaning the requirements and design documents which are used to derive the tests.",
      "C": "Communication, meaning the types and frequency of reporting and the templates that are used for it.",
      "D": "Assumptions and constraints, meaning the conditions which limit the number of testers or available time."
    },
    "answer": "C",
    "explanation": "How often and in which form information is communicated is the communication part of the plan. The other parts describe techniques, limiting conditions and the source documents.",
    "id": 730
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "The organization has a general test strategy. How does the test approach of a specific project relate to that strategy?",
    "options": {
      "A": "The test approach replaces the test strategy and has to be created again by every tester on each test day in order to match local conditions.",
      "B": "The test approach is the schedule showing when the strategy will be reviewed by the steering committee.",
      "C": "The test approach is a list of defects found by applying the strategy during the previous project phase.",
      "D": "The test approach is the tailoring of the organization's test strategy to the specific project or release."
    },
    "answer": "D",
    "explanation": "The strategy is the general description of the test process, often organization wide, and the approach tailors it to a project. It is neither a defect list nor a review schedule.",
    "id": 731
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "In an Agile team, which of the following is a typical contribution of a tester to iteration planning?",
    "options": {
      "A": "Deciding the release date for the product after reviewing the number of tests executed so far.",
      "B": "Taking part in user story refinement, joining the risk analysis and estimating the test effort for each story.",
      "C": "Writing the production code of the selected stories so that developers can focus on their documentation and to reduce the load on the product owner.",
      "D": "Fixing the order of the product backlog on behalf of the product owner when the owner is unavailable."
    },
    "answer": "B",
    "explanation": "In iteration planning testers help refine stories, analyze risk and estimate testing effort. Ordering the backlog is the product owner's task, and coding or setting release dates is outside the tester's planning role.",
    "id": 732
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Which activity is a typical contribution of a tester to release planning?",
    "options": {
      "A": "Helping to define testable user stories and acceptance criteria and performing the project and quality risk analyses.",
      "B": "Assigning code ownership to developers and measuring how many lines each developer committed.",
      "C": "Choosing the programming language and the database system that will be used for the new product release and the hosting provider for the project.",
      "D": "Approving the final invoice of the hosting provider after the production deployment has been completed."
    },
    "answer": "A",
    "explanation": "In release planning testers help make user stories testable, define acceptance criteria and take part in risk analysis. Technology choices, invoices and code ownership are not tester planning tasks.",
    "id": 733
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "A story is ready for the sprint only if it has acceptance criteria, is estimated and has no open questions. What is this checklist called in Agile terms?",
    "options": {
      "A": "Definition of Scope, which lists the features that the product owner decided to remove from the release.",
      "B": "Definition of Ready, which acts as the entry criteria that a story must meet before work on it starts.",
      "C": "Definition of Risk, which assigns each story a numeric score from its likelihood and its impact.",
      "D": "Definition of Done, which acts as the exit criteria that a story needs to meet before it counts as complete."
    },
    "answer": "B",
    "explanation": "Entry criteria for starting work on a story correspond to the Definition of Ready. The Definition of Done holds the exit criteria. Risk scoring and scope lists are unrelated artefacts.",
    "id": 734
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "A team agrees that a story is complete only when all acceptance tests pass, no critical defects remain and the regression suite is green. What are these conditions?",
    "options": {
      "A": "The risk register, which lists the likelihood and impact of each product risk of the story.",
      "B": "The test basis, which supplies the documents used to derive the test cases for the story.",
      "C": "The Definition of Done, which works as the exit criteria for a user story in the iteration.",
      "D": "The Definition of Ready, which works as the entry criteria for a user story before the iteration."
    },
    "answer": "C",
    "explanation": "Conditions for declaring work finished are exit criteria, called the Definition of Done in Agile. Ready conditions apply before work starts, and the test basis and risk register serve other purposes.",
    "id": 735
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Which of the following is a typical entry criterion for the start of system testing?",
    "options": {
      "A": "The number of open critical defects fell to zero in the last two weeks of execution.",
      "B": "The planned coverage level has been reached and the residual risk has been judged acceptable and the project manager confirmed it.",
      "C": "The planned test cases are executed and the test completion report was sent to stakeholders.",
      "D": "The test environment is available and configured, and the required test data has been prepared."
    },
    "answer": "D",
    "explanation": "Entry criteria describe preconditions for starting, such as environment, tools and data. Reached coverage, completed execution and open defect counts are exit criteria that are judged at the end.",
    "id": 736
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Which of the following is a typical exit criterion for a test level?",
    "options": {
      "A": "The planned coverage has been achieved and the number of unresolved critical defects meets the agreed limit.",
      "B": "The test tools have been installed and the testers have received training on how to use them.",
      "C": "The requirements are available in testable form and the team has agreed on their priorities.",
      "D": "The test environment has been deployed with the build that the team plans to test first."
    },
    "answer": "A",
    "explanation": "Exit criteria judge whether testing can stop, using coverage, defect state and residual risk. Tools, testable requirements and a deployed environment are conditions to begin.",
    "id": 737
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "A smoke test suite passes on a new build, so the team decides that formal system testing may begin. How is the passed smoke test used here?",
    "options": {
      "A": "As an exit criterion that confirms the system test level is complete and can be formally closed and can be signed off by the test manager.",
      "B": "As a configuration item that identifies the version of the build in the repository history.",
      "C": "As a test technique that derives the test cases from the structure of the code in the build.",
      "D": "As an entry criterion that confirms the initial quality of the test object before system testing starts."
    },
    "answer": "D",
    "explanation": "The initial quality of the test object, for example passing smoke tests, is a typical entry criterion. It does not close the level, and it is neither a technique nor a configuration item.",
    "id": 738
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Testing starts although several entry criteria are not met. Which consequence does the syllabus describe as likely?",
    "options": {
      "A": "The test activity is likely to be more difficult, take more time, cost more and be riskier.",
      "B": "The test activity is rated as exploratory, so test cases need no longer be designed beforehand.",
      "C": "The test activity becomes simpler because fewer preconditions have to be checked by the testers.",
      "D": "The test activity is shifted to the next test level, which then inherits the open defects."
    },
    "answer": "A",
    "explanation": "Starting without meeting entry criteria usually makes the work harder, longer, costlier and riskier. It does not simplify testing or move it automatically to another level.",
    "id": 739
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "The planned release date arrives and the exit criteria are not fully met. Which statement matches good practice?",
    "options": {
      "A": "The test manager extends the schedule by decision, because unmet exit criteria forbid release of software.",
      "B": "Testing can end and the product can be released if stakeholders reviewed and accepted the risk of releasing without more testing.",
      "C": "Exit criteria are removed from the plan afterwards so that the report can show that they were met.",
      "D": "The remaining test cases are marked as passed so that the progress metrics stay consistent with the schedule."
    },
    "answer": "B",
    "explanation": "Testing may end under time pressure when stakeholders knowingly accept the residual risk. Changing criteria afterwards or faking results is dishonest, and no rule prohibits release when risk is accepted.",
    "id": 740
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Which of the following is an example of a completion type exit criterion?",
    "options": {
      "A": "The user stories have been refined and each of them contains acceptance criteria.",
      "B": "The test environment has been set up and the test data has been loaded into the database.",
      "C": "All planned tests have been run, and every defect that was found has been reported.",
      "D": "The testers have access to the defect tracking tool and the reporting template."
    },
    "answer": "C",
    "explanation": "Completion criteria state that planned work is done: tests run and defects reported. The others are preparation items that would be checked before testing starts.",
    "id": 741
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "A test lead uses three-point estimation for a test task. The optimistic estimate is 6 hours, the most likely is 9 hours and the pessimistic is 18 hours. What is the estimate E?",
    "options": {
      "A": "9 hours, because E equals the most likely value m that the testers named for the task.",
      "B": "10 hours, because E = (a + 4m + b) / 6 = (6 + 36 + 18) / 6.",
      "C": "11 hours, because E is the simple average of the three values, which is 33 divided by 3.",
      "D": "12 hours, because E is the midpoint of the optimistic and the pessimistic value, 24 divided by 2."
    },
    "answer": "B",
    "explanation": "Three-point estimation uses E = (a + 4m + b) / 6 = 60 / 6 = 10. A plain average, the mode or the midpoint ignore the weighting of the most likely value.",
    "id": 742
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Optimistic effort for a test activity is 10 days, most likely 16 days, pessimistic 34 days. What does three-point estimation give for E?",
    "options": {
      "A": "18 days, from (10 + 4 x 16 + 34) / 6 = 108 / 6.",
      "B": "16 days, from the most likely value because the weighting cancels out the other two values.",
      "C": "22 days, from the midpoint of 10 and 34 which is the usual shortcut for wide ranges.",
      "D": "20 days, from (10 + 16 + 34) / 3 which averages the three values with equal weight."
    },
    "answer": "A",
    "explanation": "E = (a + 4m + b) / 6 = (10 + 64 + 34) / 6 = 18. The other results come from methods the syllabus does not use for this technique.",
    "id": 743
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "For a test task the estimates are a = 8, m = 14 and b = 26 person-days. Which interval do E and the standard deviation SD = (b - a) / 6 describe?",
    "options": {
      "A": "E = 14 and SD = 3, so the task is expected to take about 11 to 17 person-days under the usual project conditions.",
      "B": "E = 16 and SD = 6, so the task is expected to take about 10 to 22 person-days.",
      "C": "E = 15 and SD = 3, so the task is expected to take about 12 to 18 person-days.",
      "D": "E = 15 and SD = 18, so the task is expected to take about 0 to 33 person-days."
    },
    "answer": "C",
    "explanation": "E = (8 + 56 + 26) / 6 = 15 and SD = (26 - 8) / 6 = 3. The interval E plus or minus SD is 12 to 18. Using m as E or taking b minus a without dividing gives wrong values.",
    "id": 744
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Three estimates for a test task are a = 4, m = 10 and b = 16 days. What is E under the three-point technique?",
    "options": {
      "A": "12 days, because E is increased by the spread between the pessimistic and optimistic values and the test manager agreed to it.",
      "B": "9 days, because E is reduced by the weight of the optimistic value in the formula.",
      "C": "8 days, because E is the optimistic value plus one quarter of the total range.",
      "D": "10 days, because the range is symmetric around m and the weighted formula returns the same center."
    },
    "answer": "D",
    "explanation": "E = (4 + 40 + 16) / 6 = 10. When the range is symmetric around m, E equals m. The other answers invent adjustments that are not part of the formula.",
    "id": 745
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Another expert gives a = 12 and b = 30 hours for a task. What is the standard deviation according to the three-point technique?",
    "options": {
      "A": "6 hours, because SD is the difference between b and a divided by 3 for a typical task.",
      "B": "9 hours, because SD is half of the difference between the pessimistic and the optimistic value.",
      "C": "21 hours, because SD is the arithmetic mean of the optimistic and pessimistic values.",
      "D": "3 hours, because SD = (b - a) / 6 = 18 / 6."
    },
    "answer": "D",
    "explanation": "SD = (b - a) / 6 = 18 / 6 = 3 hours. Dividing by 3 or 2 and averaging the extremes are common slips.",
    "id": 746
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Two experts estimate the same task. Expert 1 gives a = 10 and b = 22. Expert 2 gives a = 8 and b = 32. How do their standard deviations compare?",
    "options": {
      "A": "Expert 2 shows less uncertainty, with SD = 4 because a larger SD means more precision.",
      "B": "Expert 1 shows more uncertainty, with SD = 2 compared with SD = 1 for expert 2.",
      "C": "Expert 2 shows more uncertainty, with SD = 4 compared with SD = 2 for expert 1.",
      "D": "Both show the same uncertainty, since the optimistic values differ by two hours."
    },
    "answer": "C",
    "explanation": "SD1 = (22 - 10) / 6 = 2 and SD2 = (32 - 8) / 6 = 4. A wider range gives larger SD and thus larger uncertainty.",
    "id": 747
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "A test task has a = 2, m = 5 and b = 14 days. Which value does three-point estimation return for E?",
    "options": {
      "A": "6 days, since (2 + 20 + 14) / 6 = 6.",
      "B": "7 days, since the average of the three estimates is 21 divided by 3.",
      "C": "5 days, since the pessimistic value is ignored when m is clearly the most probable one.",
      "D": "8 days, since half of the range 2 to 14 is added to the optimistic estimate."
    },
    "answer": "A",
    "explanation": "E = (2 + 4 x 5 + 14) / 6 = 36 / 6 = 6. A simple average gives 7, which is not the technique.",
    "id": 748
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "A test lead estimates a = 20, m = 30 and b = 70 person-hours for a regression run. What does the three-point formula give?",
    "options": {
      "A": "45 person-hours, because the midpoint of the extremes is taken for a skewed range.",
      "B": "35 person-hours, because (20 + 120 + 70) / 6 = 210 / 6.",
      "C": "40 person-hours, because the three values are simply added and divided by three.",
      "D": "30 person-hours, because the most likely value is used when the range is highly skewed."
    },
    "answer": "B",
    "explanation": "E = (20 + 4 x 30 + 70) / 6 = 35. The skew is reflected by the formula, so the result lies above m but below the simple average.",
    "id": 749
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "An organization knows from many past projects that test effort is about two thirds of development effort. Development for the new project is estimated at 90 person-days. Which estimate follows from the ratio-based technique?",
    "options": {
      "A": "30 person-days, because test effort is calculated as one third of the development effort.",
      "B": "45 person-days, because test effort is calculated as half of the development effort.",
      "C": "60 person-days, because test effort = 90 x 2/3.",
      "D": "135 person-days, because test effort is calculated as 1.5 times the development effort."
    },
    "answer": "C",
    "explanation": "Ratio-based estimation applies a historical ratio: 90 x 2/3 = 60. The other values use different ratios from the one stated.",
    "id": 750
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Historic projects show a development to test effort ratio of 5 : 3. The new project has a total effort budget of 160 person-days for both activities. How much is available for testing?",
    "options": {
      "A": "60 person-days, because testing has 3 of the 8 shares.",
      "B": "100 person-days, because testing has 5 of the 8 shares of the budget.",
      "C": "53 person-days, because testing has one third of the whole project budget.",
      "D": "96 person-days, because testing has 3 of the 5 shares of the budget."
    },
    "answer": "A",
    "explanation": "The ratio 5 : 3 splits the budget into 8 shares and 160 / 8 = 20, so testing receives 3 x 20 = 60. Using 5 shares or one third mixes up the parts.",
    "id": 751
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Dev effort of a new project is estimated at 120 person-days. Past projects had a development to test ratio of 3 : 1. What is the ratio-based test estimate?",
    "options": {
      "A": "360 person-days, because test effort = 120 x 3.",
      "B": "40 person-days, because test effort = 120 / 3.",
      "C": "30 person-days, because test effort = 120 / 4.",
      "D": "80 person-days, because test effort = 120 x 2/3."
    },
    "answer": "B",
    "explanation": "A 3 : 1 ratio means test effort is one third of development effort, so 120 / 3 = 40. The other results invert or misread the ratio.",
    "id": 752
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Test effort in the first five iterations was 40, 44, 48, 52 and 56 hours. Which estimate for iteration 6 does extrapolation suggest?",
    "options": {
      "A": "64 hours, because the increase doubles after the fifth iteration without further data.",
      "B": "50 hours, because extrapolation uses the mean of the earlier iterations as the next value.",
      "C": "56 hours, because the latest measured value is taken over unchanged for the next iteration.",
      "D": "60 hours, because the measured values grow by 4 hours each iteration."
    },
    "answer": "D",
    "explanation": "Extrapolation takes measured data from earlier iterations and extends the observed trend. A steady rise of 4 hours leads to 60.",
    "id": 753
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "A project has no historical ratios, the technology is new and five experienced people are available. They estimate independently, discuss the results and repeat until the values converge. Which technique is this?",
    "options": {
      "A": "Three-point estimation, a technique in which one person states a single weighted value.",
      "B": "Wideband Delphi, an expert-based technique in which independent estimates are discussed and refined in rounds.",
      "C": "Ratio-based estimation, a metrics-based technique that applies a past effort ratio to development effort for the planned work of the project.",
      "D": "Extrapolation, a metrics-based technique that extends measured data from earlier iterations."
    },
    "answer": "B",
    "explanation": "Independent estimates followed by discussion and repetition are the Wideband Delphi pattern. Ratio and extrapolation need historical data, and three-point is a formula applied to three values.",
    "id": 754
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "An Agile team plays planning poker, where each member picks a card privately, the cards are revealed together and differences are discussed. Which technique is this a variation of?",
    "options": {
      "A": "Extrapolation, because earlier values are projected to the next story by a fixed formula.",
      "B": "Three-point estimation, because three cards are revealed for each backlog story.",
      "C": "Wideband Delphi, because experts estimate independently and then discuss the differences.",
      "D": "Ratio-based estimation, because story points are derived from a development to test ratio."
    },
    "answer": "C",
    "explanation": "Planning poker is an expert-based, Delphi-style technique with independent estimates and group discussion. It uses no formula, no ratio and no fixed count of cards.",
    "id": 755
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "A company has reliable data from earlier iterations of the same product and wants a fast estimate for the following iteration. Which technique fits best?",
    "options": {
      "A": "Extrapolation, which uses measured data of earlier iterations to project the effort needed.",
      "B": "Error guessing, which estimates effort from a list of typical defects in similar systems.",
      "C": "Wideband Delphi, which relies on expert judgement and therefore suits cases without measured data.",
      "D": "Risk-based testing, which estimates effort from the number of product risks in the register."
    },
    "answer": "A",
    "explanation": "With measured data from earlier iterations extrapolation is the fitting metrics-based method. Delphi is for expert judgement, and risk-based testing and error guessing are not estimation techniques.",
    "id": 756
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Which of the following is a product characteristic that influences test effort?",
    "options": {
      "A": "The skills and experience of the testers with similar products from earlier projects and with the tools that they use today.",
      "B": "The number and severity of defects that were found in the first test cycle.",
      "C": "The time pressure caused by a fixed delivery date set by an external customer.",
      "D": "The quality of the test basis, such as how complete and unambiguous the requirements are."
    },
    "answer": "D",
    "explanation": "Quality of the test basis belongs to product characteristics. Time pressure is a development process factor, skills are people factors and early defect numbers are test results.",
    "id": 757
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Which of the following is a development process characteristic that influences test effort?",
    "options": {
      "A": "The maturity of the organization, the development model in use and the tools that are available.",
      "B": "The complexity of the application domain and the size of the product under test.",
      "C": "The team cohesion and the leadership abilities of the project manager.",
      "D": "The number of defects found in the first cycle and the amount of rework required and the effort to repeat the test cases."
    },
    "answer": "A",
    "explanation": "Organizational maturity, development model, tools and time pressure are process characteristics. Complexity and size are product factors, cohesion is a people factor, and defect numbers are test results.",
    "id": 758
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "A test manager notes that the team has strong cohesion and long experience with similar products. Which influence on test effort is this?",
    "options": {
      "A": "A development process characteristic, which depends on the chosen life cycle model.",
      "B": "A product characteristic, which raises the effort whenever the test basis is of high quality and the people already know the product.",
      "C": "A test results characteristic, which depends on the number of defects found so far.",
      "D": "A people characteristic, which can reduce the effort needed compared with an inexperienced team."
    },
    "answer": "D",
    "explanation": "Skills, experience, cohesion and leadership are people factors. The other categories cover product, results and process.",
    "id": 759
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "In the second test cycle many severe defects appear and each fix requires retesting. Which factor influencing test effort does this represent?",
    "options": {
      "A": "People characteristics, because testers are less skilled when many defects are found.",
      "B": "Product characteristics, because the size of the product grows when defects are corrected and the size of the testing team.",
      "C": "Test results, because the number and severity of defects and the amount of rework raise the effort.",
      "D": "Process characteristics, because the development model changes after the first cycle."
    },
    "answer": "C",
    "explanation": "The amount of defects found and the rework they cause are test results factors. They change the effort without changing the product size, the people or the model.",
    "id": 760
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "A new product has no historic data, an unstable test basis and few experienced testers. Which estimation approach is most appropriate to begin with?",
    "options": {
      "A": "No estimation, since an unstable test basis makes an estimate of effort meaningless.",
      "B": "An expert-based technique such as Wideband Delphi, since no measured data exists to apply a ratio.",
      "C": "Extrapolation, since a trend can be drawn from the first two days of the project.",
      "D": "Ratio-based estimation, since a ratio from some other organization can be used without adjustments."
    },
    "answer": "B",
    "explanation": "Without historical data, expert-based estimation is the practical choice. A foreign ratio or a two-day trend is unreliable, and uncertainty is a reason to estimate with ranges, not to skip estimating.",
    "id": 761
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Which statement best describes risk-based test case prioritization?",
    "options": {
      "A": "Test cases written by the most senior tester are executed before those of junior testers.",
      "B": "Test cases are executed in the order in which they were created in the test management tool.",
      "C": "Test cases with the shortest execution time are executed before the other test cases.",
      "D": "Test cases that cover the product risks with the highest risk level are executed first."
    },
    "answer": "D",
    "explanation": "Risk-based prioritization orders tests by the risk they address, so the most important risks are tested first. Duration, author seniority and creation order are not risk criteria.",
    "id": 762
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Four test cases are traced to risks with likelihood (L) and impact (I) on a 1 to 5 scale. TC1: L3 I2. TC2: L2 I5. TC3: L4 I2. TC4: L1 I5. Which test case runs first under risk-based prioritization (risk = L x I)?",
    "options": {
      "A": "TC3, because it has the highest likelihood and likelihood is more important than impact.",
      "B": "TC1, because it was designed first and its risk level of 6 is above the average.",
      "C": "TC2, because its risk level of 10 is the highest of the four.",
      "D": "TC4, because it has the maximum impact and its likelihood is the lowest of the group."
    },
    "answer": "C",
    "explanation": "Risk levels are TC1 = 6, TC2 = 10, TC3 = 8 and TC4 = 5, so TC2 goes first. Ranking by likelihood alone or impact alone ignores the product.",
    "id": 763
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "TC-B covers a high risk and depends on data created by TC-A, which covers a low risk. Which execution order is sensible?",
    "options": {
      "A": "TC-A first, because the dependency has to be respected even though TC-B has the higher risk.",
      "B": "TC-B first, because risk overrides the technical dependencies between test cases.",
      "C": "TC-B first and TC-A skipped, because the low risk makes TC-A unnecessary for the data.",
      "D": "Both in parallel, because dependencies are ignored in prioritization by the risk level and no ordering is applied in practice."
    },
    "answer": "A",
    "explanation": "Prioritization must take dependencies into account: a test that needs data from another test must wait for it. Skipping TC-A would leave TC-B without its data.",
    "id": 764
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Tests T1 covers statements {1,2,3,4,5}, T2 covers {4,5,6,7}, T3 covers {8,9,10} and T4 covers {1,2}. T1 was run first. Which test is next under coverage-based prioritization that adds the highest additional coverage?",
    "options": {
      "A": "T2, because it covers four statements which is more than T3 covers in total.",
      "B": "T3, because it adds three statements that no executed test has covered.",
      "C": "T4, because it is the smallest test case and finishes the quickest of the tests.",
      "D": "T2, because its overlap with T1 shows that both tests belong to the same feature."
    },
    "answer": "B",
    "explanation": "Additional coverage counts only new statements: T2 adds 2, T3 adds 3 and T4 adds 0. Total size and overlap do not matter for this strategy.",
    "id": 765
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "T1 covers statements {1,2,3}, T2 covers {3,4,5,6}, T3 covers {2,3} and T4 covers {7}. Under coverage-based prioritization with additional coverage, T2 runs first. Which test runs second?",
    "options": {
      "A": "T4, because a test with a single statement is the lowest risk of causing a new failure.",
      "B": "T1, because it adds statements 1 and 2, two new statements.",
      "C": "T1 and T3 together, because both of them share statement 2, which is not yet covered by a test.",
      "D": "T3, because it is the one test case that overlaps the most with the already covered statements."
    },
    "answer": "B",
    "explanation": "After T2 the new statements are: T1 adds 1 and 2, T3 adds 2 alone, T4 adds 7. The highest addition wins, which is T1 with 2 new statements.",
    "id": 766
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Requirements R1 is rated high priority and R2 low priority. TC-1 is traced to R2 and TC-2 to R1. Which order follows requirements-based prioritization?",
    "options": {
      "A": "TC-1 and TC-2 in random order, since requirements are not used to order test cases.",
      "B": "TC-1 first, since low priority requirements are the easiest to verify early.",
      "C": "TC-2 first, since it verifies the requirement with the higher priority.",
      "D": "TC-2 last, since its requirement probably has more defects and will delay the report."
    },
    "answer": "C",
    "explanation": "Requirements-based prioritization orders tests by the priority of the requirements they trace to. High priority requirement R1 means TC-2 is run first.",
    "id": 767
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "A team prioritizes test cases and must also consider that the test tool and a special device are available only on Tuesday. What does this show about prioritization?",
    "options": {
      "A": "Prioritization depends on risk alone, and resource availability is handled by management afterwards and the order stays fixed afterwards.",
      "B": "Prioritization is a task for the developers, who know which devices the program supports.",
      "C": "Prioritization is replaced by random selection whenever a device is not available on some days.",
      "D": "The execution order also depends on the availability of resources such as tools, environments and people."
    },
    "answer": "D",
    "explanation": "Besides risk, coverage and requirements, the availability of resources influences the order of test execution. Tool and device availability cannot be ignored.",
    "id": 768
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Why is the order in which test cases are executed important when time is limited?",
    "options": {
      "A": "The most important tests are executed first, so that critical defects are found as early as possible.",
      "B": "Executing tests in random order is a way to avoid a pesticide effect in the test suite.",
      "C": "Executing tests in design order makes the traceability matrix complete without further updates and no further review of the tests is needed.",
      "D": "Executing the shortest tests first lets the team find most defects in the available time."
    },
    "answer": "A",
    "explanation": "Prioritization places the most important tests first so that valuable information arrives early if time runs out. It gives no guarantees and has nothing to do with traceability updates.",
    "id": 769
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Which statement about test planning in an ongoing project is correct?",
    "options": {
      "A": "Planning is done once by the test manager and later learning is applied to the next project.",
      "B": "Planning ends when the plan is approved, and later changes are made without updating the documents and the plan stays valid until the end.",
      "C": "Planning is continuous, and feedback from monitoring and changing risks is used to adjust the plans.",
      "D": "Planning is a task of the developers who then hand the plan over to the test team."
    },
    "answer": "C",
    "explanation": "Test planning is an ongoing activity throughout the product lifecycle, and monitoring feedback leads to adjusted plans. A frozen plan or a one-time plan does not reflect that.",
    "id": 770
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "During release planning, the team discusses a very large user story. What is a typical tester contribution?",
    "options": {
      "A": "Rewriting the story as a design document so that developers can start coding without questions and to avoid long refinement sessions.",
      "B": "Declining the story until the product owner agrees to remove the non-functional requirements.",
      "C": "Estimating the story in lines of code to compare it with earlier releases of the system.",
      "D": "Helping to split the story into smaller testable stories and defining their acceptance criteria."
    },
    "answer": "D",
    "explanation": "In release planning testers help to refine large stories into smaller testable ones with acceptance criteria. Rewriting designs and counting lines of code are not tester planning tasks.",
    "id": 771
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "A tester joins iteration planning and says that two stories cannot be tested in this iteration because the required test environment will not exist. Which planning contribution is this?",
    "options": {
      "A": "Determining the testability of the stories and identifying testing-related risks and dependencies.",
      "B": "Estimating how many defects the developers will inject into the code of the two stories and to forecast the final release quality.",
      "C": "Creating the test report for the iteration before work on the stories has started.",
      "D": "Approving the Definition of Done on behalf of the Scrum master for the next iteration."
    },
    "answer": "A",
    "explanation": "Testers in iteration planning help to identify testability issues, risks and dependencies such as missing environments. The other options describe tasks that are not part of planning or are impossible at this time.",
    "id": 772
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Which item is typically part of the test approach in a test plan?",
    "options": {
      "A": "The names and salaries of the testers who will join the project from other departments.",
      "B": "Metrics to be collected, test data requirements and the degree of independence of testing.",
      "C": "The release notes that tell the users about new features and the known problems.",
      "D": "The final list of defects with severity and priority as found in the first execution cycle."
    },
    "answer": "B",
    "explanation": "A test approach covers items such as metrics, test data requirements and independence. Salaries, a defect list and release notes are not part of it.",
    "id": 773
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "A team applies an exit criterion of 'all high risk items have at least one passed test and no open defect with severity critical'. Which type of measure does this combine?",
    "options": {
      "A": "A test technique for deriving test cases and a rule for selecting test data.",
      "B": "A measure of thoroughness (risk coverage) and a measure of defect status in one exit criterion.",
      "C": "A configuration management baseline and a rule for naming defect reports.",
      "D": "An entry criterion for the beginning of test execution and a rule for creating the test plan and the criteria for the schedule review."
    },
    "answer": "B",
    "explanation": "Covering high risks with passed tests measures thoroughness, and open critical defects measure defect status. Both are exit criteria. It is not an entry criterion, a technique or a baseline.",
    "id": 774
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "What is the main benefit of agreeing entry criteria for a test activity before it begins?",
    "options": {
      "A": "They make sure that the defects in the test object are found before the activity begins and the testers would not need a plan.",
      "B": "They prove that the test basis was reviewed by an independent external auditor.",
      "C": "They replace the test plan so that test managers no longer have to write one.",
      "D": "They prevent effort being wasted on a test object or environment that is not ready for the activity."
    },
    "answer": "D",
    "explanation": "Entry criteria protect testers from starting under unsuitable conditions. They do not find defects, replace a plan or prove an audit.",
    "id": 775
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "A team's story board has a column for stories that meet the Definition of Ready. What does a story moving to this column signal?",
    "options": {
      "A": "The story has met the entry criteria and may be taken into the iteration for implementation and testing.",
      "B": "The story has been archived in the test management tool as part of the completion report.",
      "C": "The story has been rejected by the tester because its acceptance criteria could not be run.",
      "D": "The story has been tested and accepted by the product owner and is ready for the release."
    },
    "answer": "A",
    "explanation": "Definition of Ready is an entry check before work starts. Acceptance, rejection and archiving relate to the end of work or other states.",
    "id": 776
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Which description fits a test plan best in a project that follows an Agile approach?",
    "options": {
      "A": "A hidden document that the test manager reads to track the work of the team.",
      "B": "A fixed document of at least a hundred pages that is signed once at the project start.",
      "C": "A lightweight plan, often updated every iteration, that is shared with the team and stakeholders.",
      "D": "A set of test scripts that run after each commit in the pipeline."
    },
    "answer": "C",
    "explanation": "Agile plans are short, current and shared, and are revisited each iteration. Large frozen documents, secret plans and automated scripts do not fit the definition.",
    "id": 777
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Which of the following best describes test case prioritization by the 'highest coverage first' idea?",
    "options": {
      "A": "Test cases that cover requirements with the highest business value are executed first.",
      "B": "Test cases that address the product risks with the highest risk level are executed first.",
      "C": "Test cases that can be executed by the least experienced testers are executed first.",
      "D": "Test cases that achieve the highest coverage of a chosen coverage item, such as statements, are executed first."
    },
    "answer": "D",
    "explanation": "Coverage-based prioritization orders tests by achieved coverage of items. The other options describe requirements-based, risk-based and people-based ordering.",
    "id": 778
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "For which purpose does the project manager use the schedule and budget section of a test plan?",
    "options": {
      "A": "To show when test activities take place and what resources they may consume.",
      "B": "To record the actual results of each test case after the last execution cycle.",
      "C": "To describe how testers should name variables inside automated test scripts.",
      "D": "To list the root causes of the defects found by static analysis tools."
    },
    "answer": "A",
    "explanation": "A schedule and budget define timing and resources of test activities. Results, root causes and naming conventions belong elsewhere.",
    "id": 779
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Why does a test plan include assumptions and constraints?",
    "options": {
      "A": "They list the defects the team assumes are in the product based on opinions of developers.",
      "B": "They contain the confidential information about test staff that is hidden from stakeholders.",
      "C": "They record conditions that are expected to hold and limits such as time or resources that affect the testing.",
      "D": "They replace the test objectives with fixed targets that are not expected to change."
    },
    "answer": "C",
    "explanation": "Assumptions and constraints state the expectations and limits within which testing is planned. They are not defect lists, objective replacements or confidential staff data.",
    "id": 780
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "A team wants test results from the previous three iterations to inform how many testers it needs in the next one. Which technique makes direct use of such data?",
    "options": {
      "A": "Wideband Delphi, since it needs measured data from earlier iterations to check each expert estimate and thus needs earlier test data.",
      "B": "Extrapolation, since it projects measured effort data from earlier iterations onto the next iteration.",
      "C": "Exploratory testing, since it needs the numbers of testers per charter from earlier sessions.",
      "D": "Three-point estimation, since it needs the results of the defect density from earlier iterations."
    },
    "answer": "B",
    "explanation": "Extrapolation is a metrics-based technique built on data from earlier iterations. Delphi relies on expert judgement, three-point uses three expert values, and exploratory testing is not an estimation technique.",
    "id": 781
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Which of the following is the best example of an exit criterion in the context of an Agile iteration?",
    "options": {
      "A": "The test data was generated and the build is deployed into the integration environment.",
      "B": "The product owner has ranked the stories and the team has estimated each of them.",
      "C": "All acceptance criteria of the stories are met and the regression tests of the iteration have passed.",
      "D": "The test charter was written and the exploratory testing session is booked in the calendar."
    },
    "answer": "C",
    "explanation": "Meeting acceptance criteria and passing regression tests show that work is done, which is the Definition of Done. Ranking, estimating, charters and deployment are about getting started.",
    "id": 782
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "A tester explains why estimation is part of planning. What is the best reason?",
    "options": {
      "A": "A reliable estimate of test effort helps to plan the schedule and resources and to agree realistic commitments.",
      "B": "An estimate is needed for Waterfall projects because Agile teams do not plan test effort.",
      "C": "An estimate replaces the need for monitoring because results then follow the plan exactly.",
      "D": "An estimate makes sure that the number of defects found equals the number of defects planned."
    },
    "answer": "A",
    "explanation": "Estimates support schedule, resource and commitment decisions. They cannot fix a defect count or replace monitoring, and Agile teams estimate too.",
    "id": 783
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Which statement distinguishes the ratio-based technique from Wideband Delphi?",
    "options": {
      "A": "Both techniques use measured data, but Delphi is applied to test levels and ratios to test types.",
      "B": "Ratio-based estimation uses metrics from earlier projects, while Wideband Delphi uses the judgement of experts.",
      "C": "Ratio-based estimation uses the judgement of experts, while Wideband Delphi uses metrics from earlier projects and both of them are applied just by the test manager.",
      "D": "Both techniques use expert opinion, but ratio-based estimation is applied once per project."
    },
    "answer": "B",
    "explanation": "Ratio-based estimation is metrics-based and uses historical ratios. Wideband Delphi is expert-based. The other statements reverse or blur this distinction.",
    "id": 784
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "A test lead wants to define what a team treats as the test basis for the iteration. Where would this be recorded first?",
    "options": {
      "A": "In the defect report of the first failure found in the iteration under test.",
      "B": "In the test completion report written after the last day of the iteration.",
      "C": "In the version identifier of the build that the CI server created at night.",
      "D": "In the context part of the test plan, together with scope, objectives and constraints."
    },
    "answer": "D",
    "explanation": "The context section of the plan holds scope, objectives, constraints and test basis. A defect report, a completion report and a build identifier are produced later or serve other purposes.",
    "id": 785
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Which of the following describes a typical use of the Definition of Done in test management?",
    "options": {
      "A": "It gives the team a template for writing the test objectives of the next release.",
      "B": "It gives the team a way to assign severity and priority to defects found during testing.",
      "C": "It gives the team a measure of the size of each story used to forecast the delivery date.",
      "D": "It gives the team shared exit criteria that must be satisfied before work on an item is reported as finished."
    },
    "answer": "D",
    "explanation": "The Definition of Done is a shared checklist of exit criteria. Severity and priority, story size and objective templates are separate topics.",
    "id": 786
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "A team estimates test effort for a feature at 24 person-days using extrapolation. Later a metrics-based ratio gives 30 person-days. What is a sensible next step?",
    "options": {
      "A": "Compare the assumptions behind both estimates and discuss the difference with the team before fixing the plan.",
      "B": "Add the two values together so that the plan has a safety buffer for the unknown work.",
      "C": "Discard both values and ask the developers to give a single estimate without discussion.",
      "D": "Take the lower value as the plan since the sooner delivery is better for the stakeholders."
    },
    "answer": "A",
    "explanation": "Different techniques rest on different assumptions, so the sensible step is to examine and discuss them. Choosing the lower value, dropping both or adding them has no basis.",
    "id": 787
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "Which of the following belongs to the stakeholders part of a test plan?",
    "options": {
      "A": "The list of the test cases that are traced to the risks of high impact in the product and in the release plan.",
      "B": "The people and roles with an interest in the testing, such as the product owner, users and operations staff.",
      "C": "The coverage figures of the white-box tests that were measured by the coverage tool.",
      "D": "The sequence of build numbers that were delivered to the test environment last week."
    },
    "answer": "B",
    "explanation": "Stakeholders are the parties with an interest in testing, such as owners, users and operations. Test cases, build numbers and coverage figures are not stakeholder information.",
    "id": 788
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "A tester proposes that the exit criteria of a release include 'decision coverage of at least 80 percent for new code'. How should this criterion be classified?",
    "options": {
      "A": "As a risk mitigation, since it states how severe the impact of a failure would be.",
      "B": "As an entry criterion, since it states what the code has to satisfy before testing starts.",
      "C": "As a measure of thoroughness, since it states a coverage level that testing has to reach.",
      "D": "As a completion criterion, since it states that the planned tests were run and reported."
    },
    "answer": "C",
    "explanation": "A required coverage level is a measure of thoroughness. Completion criteria say planned work is done, entry criteria describe preconditions, and mitigation is a risk response.",
    "id": 789
  },
  {
    "domain": "ch5_planung_schaetzung",
    "question": "The Definition of Ready for a story requires acceptance criteria written by the product owner. A story arrives without them. What is the best tester reaction in iteration planning?",
    "options": {
      "A": "Remove the story from the backlog and report the product owner for violating the process.",
      "B": "Start designing tests from the title of the story and add the acceptance criteria after the test execution with the owner.",
      "C": "Point out that the entry criteria are not met and help the team to add acceptance criteria before the story is taken in.",
      "D": "Accept the story and mark the missing criteria as a defect found by static analysis tools."
    },
    "answer": "C",
    "explanation": "Missing acceptance criteria mean the entry criteria are not met, and the tester helps to remedy that during planning. Designing tests from a title is guesswork, and deleting the story or filing a defect is not the right planning step.",
    "id": 790
  },
  {
    "domain": "ch5_risiko",
    "question": "In risk-based testing, how is the level of a risk usually determined?",
    "options": {
      "A": "By combining the likelihood of the risk occurring with the impact if it does",
      "B": "By combining the effort to test the area with the number of testers available",
      "C": "By combining the age of the feature with the number of changes made to it",
      "D": "By combining the cost of the tool with the time needed to automate the tests"
    },
    "answer": "A",
    "explanation": "A risk is characterized by its likelihood and its impact. Effort, age and tooling cost do not define risk level.",
    "id": 791
  },
  {
    "domain": "ch5_risiko",
    "question": "A feature has likelihood 4 and impact 5 on a scale from 1 to 5. A second feature has likelihood 3 and impact 4. Multiplying likelihood by impact, which statement is correct?",
    "options": {
      "A": "The first feature scores 9 and the second scores 7, so the first is tested with higher priority",
      "B": "The first feature scores 20 and the second scores 12, so the first is tested with higher priority",
      "C": "The first feature scores 20 and the second scores 12, so the second is tested with higher priority",
      "D": "Both features score 20 and 12 but their order of testing has no effect on risk"
    },
    "answer": "B",
    "explanation": "4 times 5 is 20 and 3 times 4 is 12. A higher risk level leads to earlier and more thorough testing.",
    "id": 792
  },
  {
    "domain": "ch5_risiko",
    "question": "Three features have these ratings (likelihood, impact) on a 1 to 5 scale: login (2, 5), search (4, 2), payment (3, 4). Which order of testing priority does risk level suggest?",
    "options": {
      "A": "Login (10), then payment (12), then search (8)",
      "B": "Payment (12), then login (10), then search (8)",
      "C": "Payment (12), then search (8), then login (10)",
      "D": "Search (8), then login (10), then payment (12)"
    },
    "answer": "B",
    "explanation": "Risk levels are 2 times 5 which gives 10 for login, 4 times 2 which gives 8 for search and 3 times 4 which gives 12 for payment. Descending order is payment, login, search.",
    "id": 793
  },
  {
    "domain": "ch5_risiko",
    "question": "Which of the following is a product risk?",
    "options": {
      "A": "The supplier of an external library may deliver late",
      "B": "The key test analyst may leave the company during the project",
      "C": "The test environment will not be delivered before the planned start",
      "D": "The software may compute premiums wrongly in rare cases"
    },
    "answer": "D",
    "explanation": "Product risks concern the quality of the work product itself. The others threaten the project's ability to meet its goals.",
    "id": 794
  },
  {
    "domain": "ch5_risiko",
    "question": "Which of the following is a project risk?",
    "options": {
      "A": "The mobile app may drain the battery of users too fast",
      "B": "The software may leak personal data through an unprotected interface",
      "C": "The test environment may not be ready when execution starts",
      "D": "The reporting function may not meet the needs of its users"
    },
    "answer": "C",
    "explanation": "Project risks are related to management and control of the project, such as late delivery of an environment. The other items concern product quality.",
    "id": 795
  },
  {
    "domain": "ch5_risiko",
    "question": "A tester notes that two experienced team members will be on leave during the test phase. How should this item be classified?",
    "options": {
      "A": "As a product risk concerning the performance efficiency of the software",
      "B": "As a product risk concerning the functional suitability of the software",
      "C": "As a technical risk concerning the quality of the design documents",
      "D": "As a project risk of the people type, concerning staffing"
    },
    "answer": "D",
    "explanation": "Staff availability is a people issue, which is one of the categories of project risk. It does not concern the quality of the software itself.",
    "id": 796
  },
  {
    "domain": "ch5_risiko",
    "question": "The requirements are vague and keep changing, which makes test design difficult. How is this risk classified?",
    "options": {
      "A": "As a project risk, since it threatens planning and testing work",
      "B": "As a product risk, because unclear requirements make the product unreliable",
      "C": "As a residual risk, because the test activities are already complete",
      "D": "As a product risk, because vague requirements reduce the usability"
    },
    "answer": "A",
    "explanation": "Vague or changing requirements are a project (technical) risk since they affect how well the team can plan and test.",
    "id": 797
  },
  {
    "domain": "ch5_risiko",
    "question": "A third-party payment library is delivered four weeks late and delays integration testing. Which kind of risk has occurred?",
    "options": {
      "A": "A product risk related to the security of the payment function",
      "B": "A residual risk related to the completeness of the exit criteria",
      "C": "A project risk related to a supplier",
      "D": "A product risk related to the maintainability of the library"
    },
    "answer": "C",
    "explanation": "Late delivery by a supplier affects the schedule and is a supplier-related project risk.",
    "id": 798
  },
  {
    "domain": "ch5_risiko",
    "question": "Which activity belongs to risk analysis in risk-based testing?",
    "options": {
      "A": "Choosing the tools to automate the regression suite",
      "B": "Identifying risks and assessing their likelihood and impact",
      "C": "Deciding who will approve the final test completion report",
      "D": "Updating the baseline of the configuration items"
    },
    "answer": "B",
    "explanation": "Risk analysis consists of risk identification and risk assessment. Mitigation and monitoring are part of risk control.",
    "id": 799
  },
  {
    "domain": "ch5_risiko",
    "question": "Which action is an example of risk mitigation?",
    "options": {
      "A": "Moving the high-risk function to the end of the test schedule",
      "B": "Adding a second reviewer and extra tests for the riskiest function",
      "C": "Removing the high-risk function from the requirements specification",
      "D": "Recording the risk in the report without taking action"
    },
    "answer": "B",
    "explanation": "Mitigation reduces likelihood or impact, for example through additional reviews and tests targeted at the risky area.",
    "id": 800
  },
  {
    "domain": "ch5_risiko",
    "question": "What is the purpose of risk monitoring?",
    "options": {
      "A": "To select the test tools that will be bought for the project",
      "B": "To estimate the effort of testing by comparing similar projects",
      "C": "To check whether mitigation works and to find new or changed risks",
      "D": "To decide which defects have to be fixed before the next release"
    },
    "answer": "C",
    "explanation": "Risk monitoring tracks effectiveness of mitigation and detects new or changing risks during the project.",
    "id": 801
  },
  {
    "domain": "ch5_risiko",
    "question": "How can the results of a product risk assessment influence test planning?",
    "options": {
      "A": "They fix the final delivery date that the customer has requested",
      "B": "They guide how much testing each area gets",
      "C": "They determine the number of defects that will be found in each area",
      "D": "They replace the need to write entry and exit criteria for the test"
    },
    "answer": "B",
    "explanation": "Risk-based testing uses risk levels to decide the extent of testing, techniques, and the order of test activities.",
    "id": 802
  },
  {
    "domain": "ch5_risiko",
    "question": "Which statement about risk-based testing is correct?",
    "options": {
      "A": "It aims to reduce the risk to zero before the software is released",
      "B": "It tests the features at the same depth, with risk used for reporting",
      "C": "It uses risk to prioritize tests so high-risk areas are tested first",
      "D": "It replaces test techniques with a list of the features that are new"
    },
    "answer": "C",
    "explanation": "Risk-based testing guides priority and depth. It reduces risk levels but cannot remove risk altogether.",
    "id": 803
  },
  {
    "domain": "ch5_risiko",
    "question": "A product risk analysis rates the 'file export' function as low impact and low likelihood. What is a sensible consequence for testing?",
    "options": {
      "A": "Skip it altogether because low risk equals no risk",
      "B": "Test it first because it is the simplest function to check",
      "C": "Give it the same depth as the highest-risk function to stay fair",
      "D": "Give it light coverage and spend more effort on higher-risk areas"
    },
    "answer": "D",
    "explanation": "Low risk justifies reduced effort, but not zero effort. Higher-risk areas get more attention.",
    "id": 804
  },
  {
    "domain": "ch5_risiko",
    "question": "Which input can be used to identify product risks during risk analysis?",
    "options": {
      "A": "The names of the testers who will run the test cases later",
      "B": "The final defect counts reported after the release date",
      "C": "Stakeholder workshops, past experience and the requirements",
      "D": "The number of test tools licensed by the company this year"
    },
    "answer": "C",
    "explanation": "Product risks are identified with stakeholders, based on experience, requirements and domain knowledge.",
    "id": 805
  },
  {
    "domain": "ch5_risiko",
    "question": "Why should several stakeholders take part in a product risk assessment?",
    "options": {
      "A": "Different people see different likelihoods and impacts",
      "B": "It lets the test team avoid responsibility for the final decisions",
      "C": "It shortens the test execution phase to a few hours",
      "D": "It ensures that the identified risks do not occur"
    },
    "answer": "A",
    "explanation": "Business, development and operations views differ, so a joint assessment gives a more realistic rating of risks.",
    "id": 806
  },
  {
    "domain": "ch5_risiko",
    "question": "During a project, a new risk emerges: a regulation changes and affects the billing function. According to good practice, what should the test manager do?",
    "options": {
      "A": "Delete the billing function from the scope of the test",
      "B": "Continue with the original plan because the risk analysis was approved earlier",
      "C": "Stop the test activities until the new regulation has been published",
      "D": "Reassess risks and adjust test priorities and plans accordingly"
    },
    "answer": "D",
    "explanation": "Risk analysis is repeated as conditions change, and test priorities follow the updated risk picture.",
    "id": 807
  },
  {
    "domain": "ch5_risiko",
    "question": "Which of the following is a typical product risk?",
    "options": {
      "A": "The test manager may lack the authority to stop a release",
      "B": "Testers may not receive training on the test tool",
      "C": "The project budget may be cut during the second quarter",
      "D": "The software may have poor data integrity"
    },
    "answer": "D",
    "explanation": "Data integrity problems are failures of the product to meet needs. The other items are project risks.",
    "id": 808
  },
  {
    "domain": "ch5_risiko",
    "question": "A hospital app displays a wrong medicine dose with low likelihood but severe patient harm. How does this affect the risk level?",
    "options": {
      "A": "The impact is irrelevant because likelihood alone determines the risk level",
      "B": "High impact keeps testing thorough despite low likelihood",
      "C": "The low likelihood makes the risk negligible, so little testing is needed",
      "D": "The risk can be ignored once the developers promise it is rare"
    },
    "answer": "B",
    "explanation": "Risk level combines likelihood and impact, so a severe consequence keeps the priority high even when the failure is unlikely.",
    "id": 809
  },
  {
    "domain": "ch5_risiko",
    "question": "Which of these is a technical project risk?",
    "options": {
      "A": "A third-party library supplier may go out of business during the project",
      "B": "The software may calculate interest rates incorrectly",
      "C": "The testers may disagree with the product owner about priorities",
      "D": "Requests for extra features keep growing the scope during the iteration"
    },
    "answer": "D",
    "explanation": "Scope creep is a technical issue among the project risks. A supplier failure is a supplier issue, a disagreement is a people issue, and a calculation error is a product risk.",
    "id": 810
  },
  {
    "domain": "ch5_risiko",
    "question": "What is a residual risk?",
    "options": {
      "A": "The risk that was removed from the register by management",
      "B": "The risk of exceeding the budget for testing activities",
      "C": "The risk left after testing and mitigation",
      "D": "The risk that was found after the release date"
    },
    "answer": "C",
    "explanation": "Residual risk is what is left after mitigation. It is reported in the test completion report so stakeholders can make release decisions.",
    "id": 811
  },
  {
    "domain": "ch5_risiko",
    "question": "Why is a reasoned selection of test techniques part of product risk control?",
    "options": {
      "A": "Techniques give coverage matched to risk level",
      "B": "Techniques remove the need to measure a coverage figure",
      "C": "Techniques decide the exact release date of the product",
      "D": "Techniques decide who is permitted to run the tests"
    },
    "answer": "A",
    "explanation": "Selecting techniques and coverage levels per risk level lets effort match the risk of each area.",
    "id": 812
  },
  {
    "domain": "ch5_risiko",
    "question": "A test manager prioritizes test cases so that tests linked to the highest-risk items run first. What is the main benefit?",
    "options": {
      "A": "Important problems are found early, leaving time to fix them",
      "B": "The testers need no further coordination with the developers",
      "C": "The defects in the product are found before the first release",
      "D": "Fewer test cases need to be written for lower-risk items"
    },
    "answer": "A",
    "explanation": "Early execution of high-risk tests gives the team more time to fix serious problems.",
    "id": 813
  },
  {
    "domain": "ch5_risiko",
    "question": "Which statement about project risks is correct?",
    "options": {
      "A": "They can affect test activities and the ability to meet project objectives",
      "B": "They are handled by the developers and are not a concern of the test manager",
      "C": "They describe the quality of the delivered software and its users",
      "D": "They disappear once the test plan has been approved"
    },
    "answer": "A",
    "explanation": "Project risks relate to management and control of the project, including testing, and persist throughout the project.",
    "id": 814
  },
  {
    "domain": "ch5_risiko",
    "question": "A team lists 'testers lack knowledge of the domain' as a risk. Which response is a mitigation?",
    "options": {
      "A": "Hide the issue from the stakeholders until the end of the project",
      "B": "Reduce the number of test cases without looking at the risk",
      "C": "Arrange domain training and pair testers with business experts",
      "D": "Add more defects to the report to increase attention"
    },
    "answer": "C",
    "explanation": "Training and pairing address the cause of the risk, which reduces its likelihood or impact.",
    "id": 815
  },
  {
    "domain": "ch5_risiko",
    "question": "Which pair correctly matches a risk type with its example?",
    "options": {
      "A": "Project risk and a software error that corrupts customer data",
      "B": "Project risk and a function that does not meet its users' needs",
      "C": "Product risk and a supplier that delivers a tool late",
      "D": "Product risk and a function that does not meet its users' needs"
    },
    "answer": "D",
    "explanation": "A function not meeting users' needs is a product risk. Late delivery by a supplier is a project risk.",
    "id": 816
  },
  {
    "domain": "ch5_risiko",
    "question": "A project plan states that testing of the payment module starts after the high-risk security checks are finished. What does this ordering show?",
    "options": {
      "A": "Risk is used to decide the sequence of test activities",
      "B": "Defects are being prioritized by their severity labels",
      "C": "Entry criteria are being replaced by exit criteria",
      "D": "Coverage is being measured at the level of statements"
    },
    "answer": "A",
    "explanation": "Sequencing tests by risk is a typical use of risk-based testing.",
    "id": 817
  },
  {
    "domain": "ch5_risiko",
    "question": "In the test completion report, the test manager lists which risks are still open after testing. Why is this useful?",
    "options": {
      "A": "The customer can cancel the contract without a notice period",
      "B": "Stakeholders can decide on release knowing the remaining risk",
      "C": "Developers can skip the remaining defects because they are documented",
      "D": "Testers can claim that the product is free of defects"
    },
    "answer": "B",
    "explanation": "Reporting residual risk gives stakeholders the information needed for a release decision.",
    "id": 818
  },
  {
    "domain": "ch5_risiko",
    "question": "Which of the following can be a test-related benefit of using risk-based testing?",
    "options": {
      "A": "Test documentation is no longer needed",
      "B": "The number of testers can be reduced to one",
      "C": "Every possible input combination can be tested",
      "D": "Effort goes where failures would hurt most"
    },
    "answer": "D",
    "explanation": "Risk-based testing focuses limited effort on the highest risks. Exhaustive testing remains impossible.",
    "id": 819
  },
  {
    "domain": "ch5_risiko",
    "question": "The impact of a failure in the invoicing function is rated 5, the likelihood is rated 2. Which statement about likelihood and impact is correct?",
    "options": {
      "A": "Likelihood is how probable a failure is, and impact is how serious its consequences are",
      "B": "Both terms describe the cost of the test tool needed to find a failure",
      "C": "Likelihood describes how serious a failure is, and impact describes how probable it is",
      "D": "Both terms describe how many testers are needed to find a failure"
    },
    "answer": "A",
    "explanation": "Likelihood is the probability of occurrence and impact is the harm if the risk becomes real.",
    "id": 820
  },
  {
    "domain": "ch5_risiko",
    "question": "Which of these is a qualitative way to assess risk?",
    "options": {
      "A": "Rating likelihood and impact as high, medium or low",
      "B": "Measuring the elapsed time of each test run",
      "C": "Counting the number of test cases already automated",
      "D": "Counting the lines of code in the module"
    },
    "answer": "A",
    "explanation": "Qualitative assessment uses descriptive levels such as high, medium and low. Quantitative assessment uses numbers such as probabilities and costs.",
    "id": 821
  },
  {
    "domain": "ch5_risiko",
    "question": "A stakeholder asks why the testers spent less time on a function that rarely changes and has minimal business impact. What is the best answer?",
    "options": {
      "A": "Its risk rating was low, so effort went to riskier areas",
      "B": "The testers had no time because defects were still open",
      "C": "Testing is not possible for stable functions",
      "D": "The function was not important enough to be released"
    },
    "answer": "A",
    "explanation": "Risk-based allocation of effort is the reasoning behind giving less attention to low-risk areas.",
    "id": 822
  },
  {
    "domain": "ch5_risiko",
    "question": "Which statement describes an advantage of identifying risks early in the project?",
    "options": {
      "A": "Risks identified early are removed from the project by the plan",
      "B": "The testers can avoid contact with the product owner afterwards",
      "C": "Mitigation can be planned early with risk in mind",
      "D": "The project no longer needs a test plan or a test strategy"
    },
    "answer": "C",
    "explanation": "Early identification gives time to plan mitigation, and it guides test analysis and design.",
    "id": 823
  },
  {
    "domain": "ch5_risiko",
    "question": "A product risk is assessed as 'high' for the performance of a search function. Which test activity fits best as a response?",
    "options": {
      "A": "Plan performance tests for the search function early on",
      "B": "Skip performance tests because the search function is stable",
      "C": "Measure statement coverage of the search class",
      "D": "Write a static test of the user manual for the search function"
    },
    "answer": "A",
    "explanation": "A performance-related product risk calls for performance testing, scheduled early because the risk is high.",
    "id": 824
  },
  {
    "domain": "ch5_risiko",
    "question": "Which list contains only product risks?",
    "options": {
      "A": "Late delivery of the build, poor usability, insecure data transfer",
      "B": "Wrong calculation results, poor usability, insecure data transfer",
      "C": "Unclear requirements, late delivery of the build, insecure data transfer",
      "D": "Wrong calculation results, unavailable test environment, poor usability"
    },
    "answer": "B",
    "explanation": "Wrong results, poor usability and insecure data transfer concern product quality. Late builds, test environments and unclear requirements are project matters.",
    "id": 825
  },
  {
    "domain": "ch5_risiko",
    "question": "A test lead uses the formula 'risk level equals likelihood times impact' with scores from 1 to 4. A function scores likelihood 3 and impact 4. What is the risk level and what does 16 mean on this scale?",
    "options": {
      "A": "The risk level is 12, and 16 would be the lowest possible level",
      "B": "The risk level is 7, and 16 would be the highest possible level",
      "C": "The risk level is 7, and 16 would be the lowest possible level",
      "D": "The risk level is 12, and 16 would be the highest possible level"
    },
    "answer": "D",
    "explanation": "3 times 4 equals 12. On a 1 to 4 scale the highest possible product is 4 times 4, which equals 16.",
    "id": 826
  },
  {
    "domain": "ch5_risiko",
    "question": "Which statement distinguishes risk mitigation from risk monitoring?",
    "options": {
      "A": "Mitigation is done by customers, while monitoring is done by developers",
      "B": "Mitigation lowers likelihood or impact, while monitoring tracks the risk",
      "C": "Mitigation watches how the risk develops, while monitoring lowers its impact",
      "D": "Mitigation is done after release, while monitoring is done before the plan"
    },
    "answer": "B",
    "explanation": "Mitigation takes action to reduce a risk, and monitoring checks the effect and detects new risks. Both belong to risk control.",
    "id": 827
  },
  {
    "domain": "ch5_risiko",
    "question": "Tests for a high-risk feature found three serious defects. What should the test manager consider regarding the risk assessment?",
    "options": {
      "A": "Whether the testers should stop reporting defects to avoid alarm",
      "B": "Whether the likelihood rating should rise and more testing is needed",
      "C": "Whether the feature should be removed from the risk register",
      "D": "Whether the severity labels should be changed to look smaller"
    },
    "answer": "B",
    "explanation": "Defect findings feed back into the risk assessment, which can increase the likelihood rating and justify more testing.",
    "id": 828
  },
  {
    "domain": "ch5_risiko",
    "question": "A company decides to reduce the extent of regression testing because of schedule pressure. Which approach is consistent with risk-based testing?",
    "options": {
      "A": "Drop the tests that found no defects in the past without checking risk",
      "B": "Cut the same number of tests from every function",
      "C": "Keep regression tests for high-risk functions and trim the low-risk ones",
      "D": "Keep the tests that are fastest to run and drop the rest"
    },
    "answer": "C",
    "explanation": "Risk-based testing guides trade-offs by keeping coverage where risk is highest.",
    "id": 829
  },
  {
    "domain": "ch5_risiko",
    "question": "Which of the following is a people-related project risk?",
    "options": {
      "A": "The user interface is difficult to learn for new users",
      "B": "Conflicts between developers and testers delay defect fixes",
      "C": "The database encryption algorithm is considered weak",
      "D": "The calculation module produces wrong totals in some cases"
    },
    "answer": "B",
    "explanation": "Conflicts and communication problems are people issues, which belong to the project risks. The remaining items are product risks.",
    "id": 830
  },
  {
    "domain": "ch5_risiko",
    "question": "Why is a risk register useful for the test team?",
    "options": {
      "A": "It lists the defects together with their repair status",
      "B": "It records risks with their ratings and mitigations",
      "C": "It replaces the test plan for small projects and teams",
      "D": "It stores the source code of the test objects and tools"
    },
    "answer": "B",
    "explanation": "A risk register keeps risk information, ratings and actions in one place so that risks can be monitored.",
    "id": 831
  },
  {
    "domain": "ch5_risiko",
    "question": "A customer wants 'zero risk' before release. How should the test manager respond?",
    "options": {
      "A": "Refuse to give information about risk until the release",
      "B": "Promise that sufficient testing will remove every risk",
      "C": "Explain that testing reduces risk but cannot remove all risk",
      "D": "Agree and delay the release until no defects are found"
    },
    "answer": "C",
    "explanation": "Testing cannot prove absence of defects. It provides information about risk so stakeholders can decide.",
    "id": 832
  },
  {
    "domain": "ch5_risiko",
    "question": "The product owner and the testers argue about which feature to test first. Which input from risk analysis resolves the discussion?",
    "options": {
      "A": "The ranking of features by risk level from the assessment",
      "B": "The alphabetical order of the feature names in the backlog",
      "C": "The developer who created each feature",
      "D": "The size of the code of each feature in lines"
    },
    "answer": "A",
    "explanation": "A shared ranking by risk level provides an objective basis for test prioritization.",
    "id": 833
  },
  {
    "domain": "ch5_risiko",
    "question": "Which situation describes a risk that has become an issue?",
    "options": {
      "A": "A mitigation plan is written for the data migration",
      "B": "A list of possible supplier delays is added to the risk register",
      "C": "The test team reviews the likelihood of staff turnover",
      "D": "The test environment was not ready, so execution began late"
    },
    "answer": "D",
    "explanation": "A risk is a possible future event. When it actually happens, as with the late environment, it becomes an issue that needs management.",
    "id": 834
  },
  {
    "domain": "ch5_risiko",
    "question": "Which factor increases the likelihood of failure in a component and so influences risk?",
    "options": {
      "A": "A short name given to the component by the developers",
      "B": "A low cost of the licenses used by the component",
      "C": "A complex design by a team new to the technology",
      "D": "A small number of users expected to use the component"
    },
    "answer": "C",
    "explanation": "Complexity and inexperience raise the probability of defects, which raises the likelihood part of the risk.",
    "id": 835
  },
  {
    "domain": "ch5_risiko",
    "question": "In which part of the test process are product risks typically used to decide the test conditions and their priority?",
    "options": {
      "A": "Defect reporting, where risks replace the severity of defects",
      "B": "Test completion, where risks are added for the first time",
      "C": "Test planning, analysis and design, where risk sets priority",
      "D": "Configuration management, where risks define baselines"
    },
    "answer": "C",
    "explanation": "Risk-based testing influences planning, analysis and design, and also execution order and reporting.",
    "id": 836
  },
  {
    "domain": "ch5_risiko",
    "question": "A project risk is 'test data conversion will be late'. Which action is a sensible response?",
    "options": {
      "A": "Ignore the risk since test data is the developers' task",
      "B": "Cancel the integration tests and release without them",
      "C": "Execute the tests without data and report them as passed",
      "D": "Agree a delivery date and prepare fallback test data"
    },
    "answer": "D",
    "explanation": "Contingency planning with a fallback reduces the impact if the late conversion occurs.",
    "id": 837
  },
  {
    "domain": "ch5_risiko",
    "question": "What does a risk-based test strategy decide in addition to priority?",
    "options": {
      "A": "How thorough the test coverage is per risk level",
      "B": "Which programming language the product uses",
      "C": "How many days of vacation the testers receive",
      "D": "Which defects will be accepted without a repair"
    },
    "answer": "A",
    "explanation": "Risk levels drive coverage depth, test techniques and the order of testing.",
    "id": 838
  },
  {
    "domain": "ch5_risiko",
    "question": "A risk workshop rates the 'password reset' feature with likelihood 2 and impact 4, and the 'report export' feature with likelihood 3 and impact 2, on a 1 to 5 scale. Which feature should be tested first?",
    "options": {
      "A": "Password reset, since its risk level of 6 is higher than 8",
      "B": "Password reset, since its risk level of 8 is higher than 6",
      "C": "Report export, since its risk level of 6 is higher than 8",
      "D": "Report export, since its likelihood of 3 is higher than 2"
    },
    "answer": "B",
    "explanation": "Risk levels are 2 times 4, which gives 8, and 3 times 2, which gives 6. The higher level goes first.",
    "id": 839
  },
  {
    "domain": "ch5_risiko",
    "question": "A test manager sets coverage targets: 100 percent of high-risk requirements, 60 percent of medium-risk and 20 percent of low-risk requirements. Which principle is applied?",
    "options": {
      "A": "Test depth is scaled to the number of users who like each area",
      "B": "Test depth is scaled to the age of the code for each area",
      "C": "Test depth is scaled to the size of the team for each area",
      "D": "Test depth is scaled to the risk level of each area"
    },
    "answer": "D",
    "explanation": "Different coverage targets for different risk levels are a direct use of risk-based testing.",
    "id": 840
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "Which statement describes test monitoring?",
    "options": {
      "A": "Guiding corrective actions when the collected information shows a deviation from the plan",
      "B": "Collecting and consolidating testware at a project milestone for later reuse",
      "C": "Ongoing comparison of actual progress with the test plan using its defined metrics",
      "D": "Estimating the remaining test effort once the first test level has been completed"
    },
    "answer": "C",
    "explanation": "Monitoring gathers information and assesses progress against the plan. Taking corrective actions is test control, consolidating testware belongs to test completion, and estimation is a planning activity.",
    "id": 841
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "A risk that was rated low occurs during system testing and threatens the release date. The test manager reorders the remaining tests so that the riskiest areas run first. Which activity is this?",
    "options": {
      "A": "Test monitoring",
      "B": "Test control",
      "C": "Test completion",
      "D": "Test analysis"
    },
    "answer": "B",
    "explanation": "Control means taking guidance or corrective action based on monitoring information, such as re-prioritizing tests when a risk occurs. Monitoring only collects and evaluates information, and completion happens at a milestone.",
    "id": 842
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "Which of the following is a typical test completion activity?",
    "options": {
      "A": "Archiving the testware and handing it over to the maintenance team",
      "B": "Updating a burn-down chart each morning during the iteration",
      "C": "Re-checking a reworked item against its entry criteria",
      "D": "Estimating the effort for the remaining test cases of the iteration"
    },
    "answer": "A",
    "explanation": "Completion collects data at milestones and finalizes and hands over testware. The burn-down update is monitoring, the entry criteria check is control, and estimating remaining effort is a planning or monitoring task.",
    "id": 843
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "A test plan contains 240 test cases. So far 156 have been executed: 120 passed, 24 failed and 12 are blocked or skipped but counted as run. What percentage of the planned test cases has been executed?",
    "options": {
      "A": "65 percent",
      "B": "50 percent",
      "C": "77 percent",
      "D": "85 percent"
    },
    "answer": "A",
    "explanation": "Execution progress is executed cases divided by planned cases, which is 156 out of 240 or 65 percent. The value 50 divides only the passed cases by the plan, and 77 is the pass rate of the executed tests.",
    "id": 844
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "Of 156 executed test cases, 120 passed. What is the pass rate of the executed tests?",
    "options": {
      "A": "65 percent",
      "B": "77 percent",
      "C": "81 percent",
      "D": "50 percent"
    },
    "answer": "B",
    "explanation": "The pass rate is passed over executed, which is 120 out of 156, about 77 percent. Using the planned total instead would give 50 percent for a different measure, and 65 percent is the execution progress.",
    "id": 845
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "A component of 30,000 lines of code (30 KLOC) has 45 defects reported during testing. What is the defect density?",
    "options": {
      "A": "0.67 defects per KLOC",
      "B": "15 defects per KLOC",
      "C": "75 defects per KLOC",
      "D": "1.5 defects per KLOC"
    },
    "answer": "D",
    "explanation": "Defect density is the number of defects divided by the size, so 45 divided by 30 gives 1.5. The value 0.67 inverts the division, and the others do not follow from the numbers.",
    "id": 846
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "Which information belongs in a test progress report but not necessarily in a test completion report?",
    "options": {
      "A": "Lessons learned that improve the test process",
      "B": "Testing that is planned for the next reporting period",
      "C": "An evaluation of product quality against the exit criteria",
      "D": "Deviations from the test plan and the reasons for them"
    },
    "answer": "B",
    "explanation": "A progress report looks ahead to the next period of testing. Lessons learned, the exit criteria evaluation and plan deviations are typical for the final summary of a completed test level or project.",
    "id": 847
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "Which information is typical for a test completion report?",
    "options": {
      "A": "Planned testing activities for the next reporting period",
      "B": "Impediments that currently block the execution of tests",
      "C": "A daily list of the tests run during the last week without a conclusion",
      "D": "Unmitigated product risks and defects that were not fixed"
    },
    "answer": "D",
    "explanation": "The completion report summarizes the testing performed, product quality against the exit criteria, residual risks and open defects. Next-period planning and current impediments belong to progress reports, and a raw list adds no evaluation.",
    "id": 848
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "A project manager wants a quick overview of the test status every morning without reading reports. Which way of communicating fits this need best?",
    "options": {
      "A": "A dashboard with a few key metrics fed by the test tools",
      "B": "A detailed test completion report prepared at the end of every month",
      "C": "A meeting at the end of the project with the raw execution logs",
      "D": "A written summary that repeats the full test plan for each reporting period"
    },
    "answer": "A",
    "explanation": "Test status should be communicated in a form that suits the audience, and a dashboard gives a fast and regular view. A monthly completion report, an end-of-project meeting or a repeated plan arrive too late or contain too much.",
    "id": 849
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "Which of the following is a product quality metric?",
    "options": {
      "A": "Mean time between failures of the system in operation",
      "B": "Test effort in person-hours spent per iteration",
      "C": "Percentage of planned test cases that were executed",
      "D": "Number of requirements covered by at least one test case"
    },
    "answer": "A",
    "explanation": "Product quality is measured by attributes such as availability, response time or mean time between failures. Effort, execution progress and requirements coverage describe the project and the testing, not the product.",
    "id": 850
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "In an agile team a burn-down chart is shown on the task board. What does it display?",
    "options": {
      "A": "The number of defects found in each module over the iteration",
      "B": "The trend of code coverage reached by the automated tests",
      "C": "The cumulative number of test cases that passed since the project began",
      "D": "The amount of work that remains in the iteration plotted against time"
    },
    "answer": "D",
    "explanation": "A burn-down chart tracks remaining work during an iteration or release against the time left. Defects per module, coverage trends and cumulative passes are different charts.",
    "id": 851
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "The exit criteria for a test level are: at least 95 percent of the planned tests executed and no open critical defects. At the planned end date 98 percent of tests were executed and three critical defects are open. What is the correct conclusion?",
    "options": {
      "A": "The exit criteria are met, because the execution percentage exceeds the target by a safe margin",
      "B": "The exit criteria are not met, because the execution percentage is below the target",
      "C": "The exit criteria are met, because open critical defects are reported separately from exit criteria",
      "D": "Not met, because the critical defect criterion fails although the execution target is reached"
    },
    "answer": "D",
    "explanation": "All stated criteria have to be satisfied, and three open critical defects violate one of them. Good execution progress does not offset a failed criterion, and the execution target itself is met.",
    "id": 852
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "The test environment for the integration tests is delivered three days late. The test manager moves tests that do not need that environment forward and asks for another tester. Which activity does this describe?",
    "options": {
      "A": "Test planning",
      "B": "Test completion",
      "C": "Test design",
      "D": "Test control"
    },
    "answer": "D",
    "explanation": "The manager reacts to a deviation found by monitoring and changes the schedule and resources, which is test control. Planning sets up the approach beforehand, and completion occurs at the end of a milestone.",
    "id": 853
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "Monitoring shows that test execution is 30 percent behind the plan. What is a sensible next step in test control?",
    "options": {
      "A": "Wait for the next progress report to see whether the gap closes by itself",
      "B": "Delete the delayed tests from the plan so that the execution metric shows full progress again",
      "C": "Lower the planned coverage target in the test plan without informing anyone",
      "D": "Choose a corrective action such as more testers or a smaller scope and agree it with stakeholders"
    },
    "answer": "D",
    "explanation": "Control turns monitoring findings into decisions on actions, and deviations that touch scope or risk go to the stakeholders. Waiting, deleting tests or silently adjusting targets hides the problem.",
    "id": 854
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "Which pair of metrics shows whether defect fixing keeps pace with defect finding?",
    "options": {
      "A": "Test cases passed and test cases failed per day",
      "B": "Defects found and defects fixed, plotted over time",
      "C": "Requirements covered and requirements still open",
      "D": "Planned effort and actual effort in person-hours"
    },
    "answer": "B",
    "explanation": "The relation between found and fixed defects is a defect-related metric that reveals a growing backlog. Passed and failed tests, requirement coverage and effort describe other aspects.",
    "id": 855
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "The test effort planned for a release is 400 hours. After 300 hours only about half of the test cases have been executed. What does the comparison indicate?",
    "options": {
      "A": "The effort used is ahead of the progress, so the budget is at risk",
      "B": "The team is ahead of schedule, because the effort is mostly spent",
      "C": "The progress is on plan, because half of the tests need half of the effort",
      "D": "The effort data are not useful, because defect counts measure test progress better"
    },
    "answer": "A",
    "explanation": "Effort usage of 75 percent against about 50 percent progress means the remaining work may exceed the estimate. This comparison is a normal monitoring use of effort and execution metrics.",
    "id": 856
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "A product has 80 requirements. 60 of them are covered by at least one executed test case. What is the requirements coverage?",
    "options": {
      "A": "60 percent",
      "B": "75 percent",
      "C": "80 percent",
      "D": "25 percent"
    },
    "answer": "B",
    "explanation": "Requirements coverage is covered requirements divided by all requirements, which is 60 out of 80 or 75 percent. The values 60 and 80 are the raw counts, and 25 percent is the uncovered share.",
    "id": 857
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "A test level has 200 test cases. 160 were run, and 40 were not run, of which 20 are blocked. What is the execution progress?",
    "options": {
      "A": "90 percent",
      "B": "60 percent",
      "C": "70 percent",
      "D": "80 percent"
    },
    "answer": "D",
    "explanation": "Blocked tests were not executed, so the executed share is 160 out of 200, or 80 percent. Counting blocked tests as run would give 90 percent, which overstates progress.",
    "id": 858
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "At the end of a release, five defects remain open that the team decided not to fix. Which test completion activity deals with them?",
    "options": {
      "A": "Closing the defect reports so that the completion report shows no open items",
      "B": "Re-running the failing tests until they pass to remove the entries",
      "C": "Creating change requests or product backlog items for them",
      "D": "Lowering their severity until they fit within the exit criteria"
    },
    "answer": "C",
    "explanation": "Unresolved defects are handed on, for example as change requests or backlog items, so that they are not lost. Closing, re-running or downgrading them would misstate the product quality.",
    "id": 859
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "What is the difference between test progress reports and test completion reports in terms of timing?",
    "options": {
      "A": "Progress reports are produced once after release, and the completion report is produced every week",
      "B": "Both are produced at the end of the project, but they use different templates",
      "C": "Progress reports appear regularly during testing, the completion report at a milestone",
      "D": "Progress reports are written by developers, and the completion report is written by the product owner"
    },
    "answer": "C",
    "explanation": "Progress reports support monitoring and control during testing. The completion report summarizes the testing at a milestone. The other statements invent timings or roles that the syllabus does not define.",
    "id": 860
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "Why are lessons learned collected as part of test completion?",
    "options": {
      "A": "To improve the maturity of the test process in later projects",
      "B": "To replace the exit criteria that were not met in this project",
      "C": "To show that the test plan was followed without deviation",
      "D": "To give developers a list of the testers who found the most defects"
    },
    "answer": "A",
    "explanation": "Analyzing lessons learned and improvement points is an activity of test completion and supports process improvement. It does not replace exit criteria, and it is not meant to rank people.",
    "id": 861
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "A manager wants to rate the testers by the number of defects each one reports. What is the main danger of this?",
    "options": {
      "A": "The count is too precise, so management cannot interpret it",
      "B": "The metric lowers the number of defects found, because testers report less",
      "C": "People adapt their behaviour to the metric, for example by logging trivial defects",
      "D": "Defect counts cannot be collected from a defect management tool"
    },
    "answer": "C",
    "explanation": "Metrics that are linked to personal rewards change behaviour and can distort the data, inflating the count with minor findings. The count is not too precise, and tools do provide it.",
    "id": 862
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "In week 5 the number of new defects drops from 25 to 3, while test execution is stuck at 40 percent because the environment is down. How should the drop be read?",
    "options": {
      "A": "As proof that the quality of the product has improved quickly in the last week of testing",
      "B": "As a sign that the testers are no longer needed in the project",
      "C": "As a misleading signal, since fewer tests were run and fewer defects could be found",
      "D": "As evidence that the remaining tests will find almost no defects"
    },
    "answer": "C",
    "explanation": "Defect trends only mean something relative to the test activity behind them. With execution stalled, a low defect count says little about quality, and nothing can be inferred about the remaining tests.",
    "id": 863
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "Which of the following is an example of test control?",
    "options": {
      "A": "Creating a test progress report for the steering committee",
      "B": "Calculating the defect density of each module",
      "C": "Re-checking a reworked item against its entry criteria",
      "D": "Archiving the test scripts at the end of the iteration"
    },
    "answer": "C",
    "explanation": "Examples of control include changing the schedule, re-prioritizing tests and re-evaluating entry or exit criteria after rework. Reporting and calculating metrics belong to monitoring, and archiving belongs to completion.",
    "id": 864
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "Where are the metrics for test monitoring and the exit criteria normally defined?",
    "options": {
      "A": "In the test plan",
      "B": "In the test completion report",
      "C": "In the individual defect reports",
      "D": "In the test procedures for each test case"
    },
    "answer": "A",
    "explanation": "The test plan states which information is collected during monitoring and the criteria that signal completion. The completion report presents results afterwards, and defect reports and procedures do not define these items.",
    "id": 865
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "A team executes 25 test cases per day. 175 test cases remain and the average rate stays the same. How many working days are needed to finish them?",
    "options": {
      "A": "7 days",
      "B": "5 days",
      "C": "6 days",
      "D": "9 days"
    },
    "answer": "A",
    "explanation": "Dividing 175 remaining tests by 25 per day gives 7 days. Five and six days assume a higher rate, and nine adds time that the numbers do not support.",
    "id": 866
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "Module A has 12 defects in 4 KLOC. Module B has 15 defects in 10 KLOC. Which statement about their defect densities is correct?",
    "options": {
      "A": "Module B has the higher density, because it has more defects in total",
      "B": "Module A has the higher density, at 3.0 against 1.5 defects per KLOC",
      "C": "Both modules have the same density, because the totals are close",
      "D": "Module B has the higher density, at 3.0 against 1.5 defects per KLOC"
    },
    "answer": "B",
    "explanation": "Density divides defects by size, giving 3.0 for module A and 1.5 for module B. The raw total misleads because module B is much larger. The last option assigns the right numbers to the wrong module.",
    "id": 867
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "40 test cases failed during a test cycle, and the defects were fixed. After confirmation testing 28 of them pass. What is the confirmation pass rate?",
    "options": {
      "A": "28 percent",
      "B": "70 percent",
      "C": "60 percent",
      "D": "85 percent"
    },
    "answer": "B",
    "explanation": "The confirmation pass rate is the number of retests that pass divided by the number retested, so 28 out of 40 or 70 percent. The other values do not follow from these counts.",
    "id": 868
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "By Wednesday the plan says 60 test cases should be done, but 45 are done. How far behind the plan is the execution?",
    "options": {
      "A": "15 percent",
      "B": "25 percent",
      "C": "33 percent",
      "D": "75 percent"
    },
    "answer": "B",
    "explanation": "The shortfall is 15 test cases out of 60 planned, which is 25 percent. The value 75 is the share that has been completed, and 33 divides the gap by the actual value.",
    "id": 869
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "A progress report lists that the test database is down and that the team tests against a copy of last week's data meanwhile. Which report element is this?",
    "options": {
      "A": "A new product risk with a mitigation",
      "B": "A lesson learned for the next project",
      "C": "An impediment together with its workaround",
      "D": "A deviation from the exit criteria"
    },
    "answer": "C",
    "explanation": "Progress reports state impediments to testing and the workarounds used. A risk, a lesson or an exit criterion deviation would be described differently.",
    "id": 870
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "Test completion is to be started after the release of version 3.2. Which of the following is a typical input for deciding that the testing may be closed?",
    "options": {
      "A": "A decision that every defect found so far has been fixed in the code",
      "B": "A request from the developers to stop testing after the next build",
      "C": "A rule that every test case ever written was executed at least once",
      "D": "A check that the planned tests were run and the exit criteria were evaluated"
    },
    "answer": "D",
    "explanation": "Completion follows once planned tests are executed and the exit criteria are checked against the results. Not every defect has to be fixed, and executing every existing test case is not a requirement.",
    "id": 871
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "Which monitoring information would help the test manager judge whether test design is on schedule?",
    "options": {
      "A": "The mean time between failures of the delivered system",
      "B": "The defect density of the modules under test",
      "C": "The number of change requests created at completion",
      "D": "Test case implementation progress against the plan"
    },
    "answer": "D",
    "explanation": "Progress of test case design and implementation is a test progress metric. Mean time between failures and defect density describe the product, and change requests arise later.",
    "id": 872
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "Stakeholders of a safety-related project ask for a status in business terms. Which approach to a test status report suits them?",
    "options": {
      "A": "Summarize progress, quality and remaining risks in terms of business impact",
      "B": "List every executed test case with its ID and result in a table sorted by the test level",
      "C": "Show the code coverage figures for each source file",
      "D": "Describe the test tool configuration used for the executions"
    },
    "answer": "A",
    "explanation": "Status reporting should fit its audience, so business stakeholders need progress, quality and risks in language they use. Case lists, file-level coverage and tool setup help the test team more than them.",
    "id": 873
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "The test manager notes that the target of 90 percent branch coverage for the unit tests is reached. Which kind of metric is this?",
    "options": {
      "A": "A defect metric that shows the number of defects found per unit",
      "B": "A cost metric that shows the money spent on the unit tests",
      "C": "A coverage metric that shows how much of the test basis or code was exercised",
      "D": "A project metric that shows the tasks completed by the developers"
    },
    "answer": "C",
    "explanation": "Coverage metrics measure what share of requirements, risks or code structure the tests have exercised. They are neither defect counts nor cost or task measures.",
    "id": 874
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "Test execution has stalled, because 30 tests are blocked by a single open defect. How should this be shown to stay accurate in the test status?",
    "options": {
      "A": "Count the blocked tests as passed, because the defect is expected to be fixed soon",
      "B": "Report them as not executed and name the defect as an impediment",
      "C": "Remove the blocked tests from the plan until the defect is fixed",
      "D": "Hide the blocked tests in the execution metric and mention them at completion"
    },
    "answer": "B",
    "explanation": "Blocked tests have not been executed, so counting them as passed or removing them would overstate progress. The defect is an impediment to report so that action can be taken now.",
    "id": 875
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "When the exit criteria of a test level cannot be met by the planned date, which action is appropriate for the test manager?",
    "options": {
      "A": "Discuss with stakeholders whether to extend testing or accept the remaining risk",
      "B": "Reduce the severity of the open defects so that the exit criteria are met",
      "C": "Stop reporting open defects until the fixes arrive from development",
      "D": "Change the exit criteria in the plan and continue without telling the stakeholders"
    },
    "answer": "A",
    "explanation": "Meeting exit criteria is a stakeholder decision, and any change to scope, time or accepted risk needs their agreement. The other choices misstate quality or hide the deviation.",
    "id": 876
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "What is the purpose of test monitoring in relation to test control?",
    "options": {
      "A": "Monitoring replaces control when a project follows an agile approach",
      "B": "Monitoring supplies the information that control uses for corrective actions",
      "C": "Monitoring begins after control has finished its corrective actions",
      "D": "Monitoring decides on the actions, and control reports them to management"
    },
    "answer": "B",
    "explanation": "Monitoring collects and evaluates progress data, and control acts on it. In practice the two form a feedback loop in any life cycle model, and control is the decision step.",
    "id": 877
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "A test completion report is prepared for a release. Which statement about its main content is correct?",
    "options": {
      "A": "It lists the tests planned for the next release with an estimate of their effort",
      "B": "It contains the individual defect reports in full, with the attachments and the logs of the test runs of the team",
      "C": "It summarizes testing performed, plan deviations, quality evaluation, residual risks and unfixed defects",
      "D": "It describes the design of the test cases with their preconditions and steps"
    },
    "answer": "C",
    "explanation": "The report condenses the testing outcome for stakeholders at the end of a milestone. Next-release plans, full defect reports and test case design belong to different work products.",
    "id": 878
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "Which task belongs to the monitoring and control of testing rather than to planning?",
    "options": {
      "A": "Choosing the test techniques and the test environments for the test level",
      "B": "Defining the entry and exit criteria for the test level",
      "C": "Estimating the test effort before the project starts",
      "D": "Comparing the executed tests with the plan and adjusting the schedule when they diverge"
    },
    "answer": "D",
    "explanation": "Monitoring and control run in parallel with the test activities and react to actual progress. Choosing techniques, defining criteria and initial estimation are planning decisions made beforehand.",
    "id": 879
  },
  {
    "domain": "ch5_ueberwachung_berichte",
    "question": "Which of the following is a cost metric that a test manager can monitor?",
    "options": {
      "A": "The defect density of the modules under test in the last test cycle of the project",
      "B": "The share of requirements covered by executed tests",
      "C": "The cost of testing, such as the budget spent on test activities so far",
      "D": "The failure rate of the system in operation"
    },
    "answer": "C",
    "explanation": "Cost metrics compare the money or effort spent on testing with the plan. Defect density, requirements coverage and failure rate measure product quality and test coverage, not cost.",
    "id": 880
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "What is the purpose of configuration management in testing, according to the syllabus?",
    "options": {
      "A": "To estimate the time needed for regression testing in the next iteration",
      "B": "To decide which defects get fixed first according to business priority",
      "C": "To ensure that test items and testware are uniquely identified, version-controlled, tracked and related to each other",
      "D": "To calculate the number of defects that remain in the test object after release"
    },
    "answer": "C",
    "explanation": "Configuration management keeps items identified and versioned so traceability is maintained. Defect counts, fix priority and estimation are other topics.",
    "id": 881
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "A tester finds that two team members ran their tests on different builds without noticing, and results cannot be compared. Which configuration management practice would have prevented this?",
    "options": {
      "A": "Uniquely identifying each build and recording the version in the test documentation",
      "B": "Using a risk matrix to select the features to be tested in the next iteration of the project",
      "C": "Increasing the number of test cases in the nightly run",
      "D": "Having the developers review each test case before it is run"
    },
    "answer": "A",
    "explanation": "Unambiguous identification of the build and its recording in the documentation makes results comparable. More cases, risk matrices and reviews do not fix version confusion.",
    "id": 882
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "Which of the following is an example of an item that is typically placed under configuration management in a test project?",
    "options": {
      "A": "Private notes that a tester keeps in a notebook for personal use",
      "B": "Printouts of meeting invitations sent to the test team last month",
      "C": "The holiday calendar of the test team for the current year",
      "D": "Test scripts, test data and the test environment description"
    },
    "answer": "D",
    "explanation": "Testware such as scripts, data and environment descriptions needs identification and version control. Personal notes, salary lists and tool themes are not testware.",
    "id": 883
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "What does a baseline represent in configuration management?",
    "options": {
      "A": "The lowest number of defects that a release may contain when it is shipped",
      "B": "The set of tests that each release should pass in the smoke test",
      "C": "The estimated effort for the first iteration of the project",
      "D": "An agreed version of an item that serves as a basis for further work and can be changed only through a controlled process"
    },
    "answer": "D",
    "explanation": "A baseline is a formally agreed state of an item, changed through a controlled process, which lets the team return to or compare against it. It is not a quality threshold or an estimate.",
    "id": 884
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "Why is it important that all items referenced in test documentation are unambiguously identified?",
    "options": {
      "A": "So that the number of printed pages in the documentation is reduced for the audit of the project team",
      "B": "So that developers no longer need to read the defect reports",
      "C": "So that anyone reading the documentation can find the exact versions used and reproduce the test",
      "D": "So that the test manager can stop monitoring the process"
    },
    "answer": "C",
    "explanation": "Clear references make results reproducible and traceable. They do not shorten documents or replace reports and monitoring.",
    "id": 885
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "A continuous integration pipeline automatically builds, tags and stores every version of the software and the test scripts. Which area does this mainly support?",
    "options": {
      "A": "Defect management",
      "B": "Test estimation",
      "C": "Risk management",
      "D": "Configuration management"
    },
    "answer": "D",
    "explanation": "Pipelines typically automate building and versioning, which supports configuration management. They do not by themselves manage defects, risks or estimates.",
    "id": 886
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "A tester wants to know whether a defect found in version 2.3 also appears in the baseline for version 2.1. Which supporting practice is needed?",
    "options": {
      "A": "An increased severity classification for most defects",
      "B": "Version control of the software and the test items so older baselines can be rebuilt and retested",
      "C": "A bigger test team to run most older versions in parallel according to typical team conventions",
      "D": "A faster test execution tool that skips preconditions"
    },
    "answer": "B",
    "explanation": "Rebuilding or accessing older baselines requires versioning. Speed, team size or severity values do not provide that ability.",
    "id": 887
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "Which statement about configuration management and traceability is correct?",
    "options": {
      "A": "Configuration management replaces traceability, since the versions already show most links",
      "B": "Configuration management enables traceability by keeping the relations between items and their versions intact",
      "C": "Traceability is needed for software items, but configuration management is for hardware",
      "D": "The two are unrelated, as one concerns tools and the other concerns people"
    },
    "answer": "B",
    "explanation": "Keeping items identified and linked is what lets traceability work across versions. They are complementary, not interchangeable.",
    "id": 888
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "During a release, a test script is edited in place by two people, and the change history is lost. Which consequence is most likely?",
    "options": {
      "A": "The release date is moved forward by the amount of the lost time, since the team saves the effort",
      "B": "The product then becomes free of defects in the edited area",
      "C": "The script is then converted into a manual test case",
      "D": "Results cannot be reliably linked to the script version, which weakens reproducibility"
    },
    "answer": "D",
    "explanation": "Without version control it is unclear which script version produced which result. The other outcomes have no basis.",
    "id": 889
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "In which situation is configuration management most valuable for a test team?",
    "options": {
      "A": "A single developer writes a one-off script and discards it immediately",
      "B": "A tester notes down an idea for an exploratory session",
      "C": "The team runs a single manual test once and rarely revisits it",
      "D": "Several builds and test script versions exist at the same time and results must be tied to the correct ones"
    },
    "answer": "D",
    "explanation": "Control matters when many versions coexist and results must be tied to exact items. One-off throwaway work needs far less.",
    "id": 890
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "Which of the following belongs to defect management rather than to configuration management?",
    "options": {
      "A": "Assigning unique identifiers to builds of the software",
      "B": "Defining baselines for the requirements document",
      "C": "A workflow for handling anomalies from discovery to closure with defined classification rules",
      "D": "Keeping test scripts in a version control system"
    },
    "answer": "C",
    "explanation": "Defect management is the workflow and classification for anomalies. The remaining items concern identification and versioning of items.",
    "id": 891
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "What is one of the objectives of a defect report according to the syllabus?",
    "options": {
      "A": "To prove that the tester has performed enough testing in the iteration",
      "B": "To provide developers and others with information that enables them to identify and resolve the issue",
      "C": "To record the personal performance of the developer who introduced the fault",
      "D": "To replace the test plan during the execution phase"
    },
    "answer": "B",
    "explanation": "Defect reports are meant to give enough information for identification and resolution, and they also help track quality and suggest process improvements. They are not performance records.",
    "id": 892
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "Which of the following is typically included in a defect report?",
    "options": {
      "A": "The names of all developers who reviewed the affected code last year",
      "B": "The detailed project budget with the cost of each test phase",
      "C": "The expected result and the actual result observed when the test ran",
      "D": "The test manager's forecast of the release date for the product"
    },
    "answer": "C",
    "explanation": "Expected and actual results are core content, because they show the failure. The other items have no place in a defect report.",
    "id": 893
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "A defect report says: 'Search is broken.' The developer cannot reproduce it. Which missing information would help most?",
    "options": {
      "A": "The steps to reproduce, the test environment and the observed against expected result",
      "B": "The tester's estimate of how long the fix will take",
      "C": "The list of most other defects of the project",
      "D": "The name of the project sponsor"
    },
    "answer": "A",
    "explanation": "Reproduction steps, environment and the expected versus actual result let the developer observe the failure. Effort estimates and unrelated lists do not.",
    "id": 894
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "What is the difference between severity and priority of a defect?",
    "options": {
      "A": "They are two names for the same attribute, so one is usually equal to the other",
      "B": "Severity is set by the developer, and priority is set by the tester for the same defect",
      "C": "Severity indicates when the defect was found, and priority indicates who found it",
      "D": "Severity is the degree of impact on the interests of stakeholders, and priority is the urgency of fixing it"
    },
    "answer": "D",
    "explanation": "Severity measures impact and priority measures how soon to fix, and they can differ. The two are not identical and are not defined by who sets them.",
    "id": 895
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "A spelling mistake in the company name on the home page of a flagship site is found. Which classification is most plausible?",
    "options": {
      "A": "High severity and high priority, because the entire database is corrupted",
      "B": "High severity and low priority, because the system crashes mainly for a few users",
      "C": "Low severity but high priority, because the visibility damages the brand",
      "D": "Low severity and low priority, because the text can be changed at some time"
    },
    "answer": "C",
    "explanation": "A cosmetic error is low in technical impact but can be urgent due to visibility. The other combinations describe different situations.",
    "id": 896
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "A rarely used export function crashes the application for a small admin group, and a workaround exists. Which classification is most plausible?",
    "options": {
      "A": "High severity but low priority, because few users are affected and a workaround exists",
      "B": "Low severity and high priority, because the crash affects the whole company",
      "C": "High severity and high priority, because export is the core feature of the product",
      "D": "Low severity and low priority, because crashes are normally harmless"
    },
    "answer": "A",
    "explanation": "A crash is serious in impact, but narrow use and a workaround may defer the fix. The other options contradict the described facts.",
    "id": 897
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "Which defect status would typically be set after a developer says the fix is ready, but before the tester has verified it?",
    "options": {
      "A": "Closed",
      "B": "Awaiting confirmation testing",
      "C": "Duplicate",
      "D": "Rejected"
    },
    "answer": "B",
    "explanation": "After the fix, the defect waits for confirmation testing and is closed only after it passes. Closed, rejected and duplicate do not describe that stage.",
    "id": 898
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "A tester reports a defect that is already recorded under another identifier. What status is appropriate for the new report?",
    "options": {
      "A": "Duplicate",
      "B": "Re-opened",
      "C": "Awaiting confirmation testing",
      "D": "Deferred"
    },
    "answer": "A",
    "explanation": "A report describing the same defect as an existing one is marked duplicate. Deferred means the fix is postponed and re-opened means a fix failed.",
    "id": 899
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "After a developer deploys a fix, the tester re-runs the case and the same failure occurs. What is the appropriate defect status?",
    "options": {
      "A": "Re-opened",
      "B": "Duplicate",
      "C": "Closed",
      "D": "Rejected"
    },
    "answer": "A",
    "explanation": "A failed confirmation test means the defect is not resolved, so it is re-opened. Closing would hide the open problem.",
    "id": 900
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "A developer shows that the reported behavior is described correctly in the approved requirements and is not a defect. Which status fits?",
    "options": {
      "A": "Re-opened",
      "B": "Deferred",
      "C": "Rejected",
      "D": "Awaiting confirmation testing"
    },
    "answer": "C",
    "explanation": "A report that describes expected behavior is rejected, since it is not a defect, sometimes called a false positive. Deferred postpones a real defect.",
    "id": 901
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "A defect is real but the business decides to fix it in a future release due to low impact. Which status is appropriate?",
    "options": {
      "A": "Closed",
      "B": "Deferred",
      "C": "Rejected",
      "D": "Duplicate"
    },
    "answer": "B",
    "explanation": "Real defects whose fix is postponed are deferred. Rejection is for non-defects and closure follows a verified fix.",
    "id": 902
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "A defect report contains the field 'Context of the defect'. Which information belongs there?",
    "options": {
      "A": "A comparison with competitor products in line with common practice",
      "B": "The name of the developer who wrote the faulty code",
      "C": "The sales forecast for the product in the first year under typical project conditions",
      "D": "The test case being run, the activity being performed and the test technique or data used"
    },
    "answer": "D",
    "explanation": "The context describes what the tester was doing, such as case, activity, SDLC phase and technique. Developer names and business forecasts do not belong there.",
    "id": 903
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "Which information in a defect report helps the test manager to track the quality of the work product?",
    "options": {
      "A": "The number of comments colleagues posted about the report in the wiki",
      "B": "The severity, the status and the references to the test cases",
      "C": "The department to which the author of the report belongs",
      "D": "The length of the session in which the tester wrote the report"
    },
    "answer": "B",
    "explanation": "Severity, status and references let managers analyze quality and impact on testing. The other items carry no quality information.",
    "id": 904
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "An anomaly is observed during a review of a requirement document. How should it be handled?",
    "options": {
      "A": "It can be recorded through the defect management process like any other defect",
      "B": "It is reported after the document has been released to customers",
      "C": "It is kept in private notes by the reviewer",
      "D": "It is ignored, because mainly failures of running software are defects"
    },
    "answer": "A",
    "explanation": "Defects can be found by static testing as well, and the same workflow can handle them. Waiting or hiding the finding loses the benefit of early detection.",
    "id": 905
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "A defect report was rejected, yet the tester believes the behavior is wrong because the requirement is ambiguous. What is the best next step?",
    "options": {
      "A": "Discuss with the product owner and, if needed, report the ambiguity as a defect in the requirement",
      "B": "Remove the test case from the suite and continue",
      "C": "Change the status to closed and drop the matter",
      "D": "Ask the developer to change the code without some further information"
    },
    "answer": "A",
    "explanation": "An ambiguous requirement is itself a defect in the test basis that should be clarified with the owner. Dropping the matter or removing the case leaves the risk.",
    "id": 906
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "What does the 'identifier' field in a defect report provide?",
    "options": {
      "A": "A unique reference by which the defect can be tracked and referred to",
      "B": "A summary of the steps taken to reproduce the failure",
      "C": "A rating of how severe the failure is for end users",
      "D": "A statement of who is responsible for paying for the fix"
    },
    "answer": "A",
    "explanation": "The identifier is a unique key for tracking. Severity, steps and responsibility are separate fields or unrelated.",
    "id": 907
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "A defect report lists: title, date, author, expected result and actual result, but no environment information. Why can this be a problem?",
    "options": {
      "A": "The developer may not be able to reproduce the failure without knowing the environment and version",
      "B": "The defect will be treated as a duplicate of an older defect",
      "C": "The report will be then closed by the tool because of the missing field",
      "D": "The severity of the defect will be set to the lowest value"
    },
    "answer": "A",
    "explanation": "Environment and version details are needed to reproduce many failures. Tools do not close reports for this reason, and severity is not derived from missing fields.",
    "id": 908
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "Which of the following is a goal of defect management stated in the syllabus?",
    "options": {
      "A": "To measure the developers' productivity per day",
      "B": "To provide ideas for improvement of the test process",
      "C": "To replace test planning in short projects",
      "D": "To keep the number of defect reports as low as possible, despite defects found"
    },
    "answer": "B",
    "explanation": "Defect data can show patterns that suggest process improvements. Hiding reports or measuring developer output is not a goal.",
    "id": 909
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "A tester wants to reference the failed test case in a defect report. Which field serves this purpose?",
    "options": {
      "A": "Severity",
      "B": "References",
      "C": "Priority level",
      "D": "Status"
    },
    "answer": "B",
    "explanation": "The references field points to related items such as the test case or the specification. Status, severity and priority describe other attributes.",
    "id": 910
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "What does the 'description of the failure' in a defect report enable?",
    "options": {
      "A": "The decision whether the product can be sold abroad",
      "B": "The calculation of the project's earned value",
      "C": "Reproduction and resolution of the defect, using steps, logs or screenshots",
      "D": "The final approval of the test plan by the sponsor"
    },
    "answer": "C",
    "explanation": "A good description includes steps, logs and screenshots so others can reproduce and fix the failure. It is not a financial or commercial figure.",
    "id": 911
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "A tester wants to describe the actual result of a failure. Which statement is best suited for a defect report?",
    "options": {
      "A": "Payment testing is not finished and the results look bad",
      "B": "The developer has again forgotten to handle empty carts",
      "C": "After clicking Pay with an empty cart, the page shows error 500 instead of the message 'Cart is empty'",
      "D": "The payment seems rather unstable and often fails in odd ways"
    },
    "answer": "C",
    "explanation": "A precise, factual statement of what happened against what was expected helps reproduction. Vague or personal comments carry no usable information.",
    "id": 912
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "Which of the following defect report fields is set to show how soon a fix is wanted?",
    "options": {
      "A": "Author",
      "B": "Priority",
      "C": "Identifier",
      "D": "Date of report"
    },
    "answer": "B",
    "explanation": "Priority expresses the urgency of the fix. The identifier, date and author record administrative details.",
    "id": 913
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "In a defect workflow, who usually confirms that a fixed defect can be closed?",
    "options": {
      "A": "The tester who runs the confirmation test and sees the failure no longer occurs",
      "B": "The sponsor after reading the weekly status email",
      "C": "The tool, which closes defects after 30 days of inactivity",
      "D": "The developer who wrote the fix after reviewing his own code"
    },
    "answer": "A",
    "explanation": "Closure follows a successful confirmation test by a tester or the reporter. Self-approval, status emails and timeouts do not verify the fix.",
    "id": 914
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "A test lead reviews defect reports and notices that many are rejected because the described behavior matches the requirements. Which action is most suitable?",
    "options": {
      "A": "Increase the severity of most rejected defects in the tool at the end of each iteration cycle",
      "B": "Ask developers to execute most test cases instead of testers",
      "C": "Stop recording rejected defects in the tool",
      "D": "Check whether testers understand the requirements and arrange clarification and training"
    },
    "answer": "D",
    "explanation": "Many false positives suggest misunderstanding of the test basis, so clarification and training help. Hiding or reclassifying reports does not address the cause.",
    "id": 915
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "Which of the following can be derived from defect data to support test process improvement?",
    "options": {
      "A": "Which tester logged the largest number of reports last month",
      "B": "How many test cases each tester executed per week",
      "C": "Where in the lifecycle most defects are introduced and where they are found",
      "D": "How many hours the team spent in status meetings"
    },
    "answer": "C",
    "explanation": "Defect data can show injection and detection phases and clusters, which guides prevention and earlier testing. Meeting hours or typing speed carry no such information.",
    "id": 916
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "A defect is reported with the status 'open'. Which of these best describes the next typical step?",
    "options": {
      "A": "The defect is removed from the tool after three days",
      "B": "The defect is copied into the test plan as a new requirement for the next release of the product",
      "C": "The defect is closed at once, since it has been recorded",
      "D": "The defect is analyzed and assigned, then fixed and set to awaiting confirmation"
    },
    "answer": "D",
    "explanation": "A typical workflow moves from open through analysis and assignment to fix and verification. Immediate closure or removal skips the resolution.",
    "id": 917
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "A tester found a defect during a test of a legacy module and reported it, but nobody is assigned to fix it. Which part of defect management is missing?",
    "options": {
      "A": "A risk matrix for the legacy module",
      "B": "A traceability link to the project charter",
      "C": "A clear workflow with responsibilities for analyzing and assigning defects",
      "D": "A three-point estimate for the fix"
    },
    "answer": "C",
    "explanation": "Defect management defines a workflow from discovery to closure, including who handles each step. The other items do not address the stalled report.",
    "id": 918
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "Which of the following is a typical reason for a defect report to be classified as a false positive?",
    "options": {
      "A": "The tester used a black-box technique to derive the case",
      "B": "The failure was caused by an error in the test environment configuration, not by the test object",
      "C": "The defect has the highest severity in the project",
      "D": "The defect was found during a review instead of dynamic testing"
    },
    "answer": "B",
    "explanation": "A false positive is a report that does not reflect a real defect of the test object, for example one caused by the environment. The other facts do not make a report false.",
    "id": 919
  },
  {
    "domain": "ch5_konfig_fehler",
    "question": "A tester updates a test script but forgets to store the new version in the shared repository, so colleagues keep running the old one. Which practice would prevent this?",
    "options": {
      "A": "Adding a three-point estimate for each scripted case",
      "B": "Increasing the severity of defects found with the old script",
      "C": "Asking the sponsor to approve each script change by email",
      "D": "Controlled check-in of testware into version control with unique identifiers"
    },
    "answer": "D",
    "explanation": "Version control with identifiers ensures everyone works from the current testware. Severity, estimates and emails do not keep scripts in sync.",
    "id": 920
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "In the test pyramid, which statement describes the tests in the bottom layer?",
    "options": {
      "A": "They are large and slow, so a few of them give reasonable coverage of functions",
      "B": "They are small, isolated and fast, so many of them are needed for good coverage overall",
      "C": "They are slow and complex, and they check whole business processes",
      "D": "They are manual and exploratory, and they depend on tester skill"
    },
    "answer": "B",
    "explanation": "The bottom layer holds small, isolated, fast tests that each check a small piece of functionality, so usually many are needed. The top layer holds slow, high-level tests that cover a large part of the functionality.",
    "id": 921
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "In the test pyramid, which statement describes the tests in the top layer?",
    "options": {
      "A": "They are complex end-to-end tests that run slowly, so only a few are needed",
      "B": "They are tiny unit tests that run in milliseconds, so thousands are needed in total",
      "C": "They are isolated component tests written by the developers",
      "D": "They are static reviews of the requirements and design documents"
    },
    "answer": "A",
    "explanation": "The top layer represents complex, high-level end-to-end tests. They check large pieces of functionality and are slower than the lower layers, so usually few of them are needed.",
    "id": 922
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "How do test granularity, test isolation and execution time change as you move up the layers of the test pyramid?",
    "options": {
      "A": "Granularity and isolation increase and execution gets faster as the layer gets higher",
      "B": "Granularity decreases while isolation and speed both increase upward",
      "C": "Granularity, isolation and speed stay the same because layers differ by name",
      "D": "Granularity and isolation decrease and execution gets slower as the layer gets higher"
    },
    "answer": "D",
    "explanation": "The higher the layer, the lower the test granularity, the lower the isolation and the slower the execution. A high-level end-to-end test is coarse, depends on many parts and takes longer to run.",
    "id": 923
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "The original test pyramid model defines three layers. Which list names them from bottom to top?",
    "options": {
      "A": "UI tests, service tests and unit tests",
      "B": "Component tests, acceptance tests and performance tests",
      "C": "Unit tests, service tests and UI tests",
      "D": "Smoke tests, regression tests and exploratory tests"
    },
    "answer": "C",
    "explanation": "The original pyramid has unit tests at the base, service tests in the middle and UI tests at the top. Another popular model uses unit, integration and end-to-end tests.",
    "id": 924
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "A team has 1,200 UI tests that take nine hours to run and only 80 unit tests. Developers wait a day for feedback. Which change is most consistent with the test pyramid?",
    "options": {
      "A": "Add many fast unit and component tests and reduce the number of slow UI tests over time",
      "B": "Add more UI tests so that every feature has its own end-to-end check in the pipeline",
      "C": "Remove the unit tests because the UI tests already cover them",
      "D": "Run the UI tests once a month to save time on the build server"
    },
    "answer": "A",
    "explanation": "The pyramid suggests many fast, isolated tests at the bottom and few slow tests at the top. Moving checks down gives faster feedback and easier fault location.",
    "id": 925
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "A suite has 800 unit tests of 0.05 seconds each and 40 UI tests of 90 seconds each. What is the total run time?",
    "options": {
      "A": "3,600 seconds, of which the unit tests take most",
      "B": "3,640 seconds, of which the UI tests take most",
      "C": "440 seconds, of which the UI tests take most",
      "D": "3,640 seconds, of which the unit tests take most"
    },
    "answer": "B",
    "explanation": "Unit tests: 800 x 0.05 = 40 seconds. UI tests: 40 x 90 = 3,600 seconds. Total 3,640 seconds, so the 40 slow UI tests account for almost all of the time, which is the point of the pyramid.",
    "id": 926
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "Which testing quadrant contains component and component integration tests that should be automated and included in the continuous integration process?",
    "options": {
      "A": "Quadrant Q1, technology-facing tests that support the team",
      "B": "Quadrant Q2, business-facing tests that support the team",
      "C": "Quadrant Q3, business-facing tests that critique the product",
      "D": "Quadrant Q4, technology-facing tests that critique the product"
    },
    "answer": "A",
    "explanation": "Q1 is technology-facing and supports the team, containing component and component integration tests that are automated and run in the CI process.",
    "id": 927
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "Which testing quadrant holds functional tests, examples, user story tests and API testing that check acceptance criteria?",
    "options": {
      "A": "Quadrant Q2, business-facing tests that support the team",
      "B": "Quadrant Q1, technology-facing tests that support the team",
      "C": "Quadrant Q3, business-facing tests that critique the product",
      "D": "Quadrant Q4, technology-facing tests that critique the product"
    },
    "answer": "A",
    "explanation": "Q2 is business-facing and supports the team. It contains functional tests, examples, user story tests, prototypes and API testing, which can be manual or automated.",
    "id": 928
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "Which testing quadrant includes exploratory testing, usability testing and user acceptance testing?",
    "options": {
      "A": "Quadrant Q1, technology-facing tests that support the team",
      "B": "Quadrant Q2, business-facing tests that support the team",
      "C": "Quadrant Q3, business-facing tests that critique the product",
      "D": "Quadrant Q4, technology-facing tests that critique the product"
    },
    "answer": "C",
    "explanation": "Q3 is business-facing and critiques the product. Its tests are user-oriented and often manual, such as exploratory, usability and user acceptance testing.",
    "id": 929
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "Which testing quadrant includes smoke tests and non-functional tests other than usability tests?",
    "options": {
      "A": "Quadrant Q1, technology-facing tests that support the team",
      "B": "Quadrant Q4, technology-facing tests that critique the product",
      "C": "Quadrant Q2, business-facing tests that support the team",
      "D": "Quadrant Q3, business-facing tests that critique the whole product"
    },
    "answer": "B",
    "explanation": "Q4 is technology-facing and critiques the product, with smoke tests and non-functional tests such as performance and security tests. These tests are usually automated.",
    "id": 930
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "A team plans a load test to check response times under 2,000 concurrent users. In which testing quadrant does this belong?",
    "options": {
      "A": "Q1, because it is a technology-facing test that supports the team",
      "B": "Q2, because it is a business-facing test that supports the team",
      "C": "Q3, because it is a business-facing test that critiques the whole product",
      "D": "Q4, because it is a technology-facing test that critiques the product"
    },
    "answer": "D",
    "explanation": "Performance and load tests are non-functional tests, and non-functional tests other than usability belong in Q4. Component-level checks belong in Q1 instead.",
    "id": 931
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "A tester spends 90 minutes exploring a new checkout flow without scripts, looking for confusing behavior. Which quadrant best matches this activity?",
    "options": {
      "A": "Q1, technology-facing tests that support the team",
      "B": "Q2, business-facing tests that support the team",
      "C": "Q3, business-facing tests that critique the product",
      "D": "Q4, technology-facing tests that critique the product"
    },
    "answer": "C",
    "explanation": "Exploratory testing is a business-facing activity that critiques the product, so it sits in Q3. Q2 checks agreed examples and acceptance criteria rather than exploring for the unexpected.",
    "id": 932
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "A developer writes a component test that runs in the build pipeline on every commit. Which quadrant is this test in?",
    "options": {
      "A": "Q2",
      "B": "Q1",
      "C": "Q3",
      "D": "Q4"
    },
    "answer": "B",
    "explanation": "Component tests are technology-facing and support the team, which is quadrant Q1. They are automated and run in continuous integration.",
    "id": 933
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "A team verifies the acceptance criteria of a user story through automated API tests. Which quadrant does this activity fit?",
    "options": {
      "A": "Q1",
      "B": "Q3",
      "C": "Q4",
      "D": "Q2"
    },
    "answer": "D",
    "explanation": "Checking acceptance criteria with functional or API tests is business-facing and supports the team, so it belongs to Q2.",
    "id": 934
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "A group of real users tries the new application for two days and reports whether it supports their daily work. Which quadrant is this?",
    "options": {
      "A": "Q1",
      "B": "Q3",
      "C": "Q2",
      "D": "Q4"
    },
    "answer": "B",
    "explanation": "User acceptance testing is a business-facing test that critiques the product, which is quadrant Q3. It is user-oriented and often manual.",
    "id": 935
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "Which two dimensions separate the four quadrants of the testing quadrants model?",
    "options": {
      "A": "Manual versus automated, and white-box versus black-box",
      "B": "Static versus dynamic testing, and functional versus non-functional test objectives",
      "C": "Business-facing or technology-facing, and supporting or critiquing the product",
      "D": "Early versus late, and inexpensive versus costly"
    },
    "answer": "C",
    "explanation": "The model classifies tests by whether they face the business or the technology, and whether they support the team or critique the product. The other pairs describe other test classifications.",
    "id": 936
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "In which type of project are the testing quadrants most relevant?",
    "options": {
      "A": "Safety-critical projects that need regulatory approval to be released",
      "B": "Projects that follow a strictly sequential life cycle model of delivery",
      "C": "Projects run without a dedicated test team or professional testers",
      "D": "Agile projects, where they help teams cover all kinds of tests"
    },
    "answer": "D",
    "explanation": "The quadrants help teams in agile development decide which test types to use and who is concerned with each. They are not restricted to a life cycle model or team structure.",
    "id": 937
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "Which quadrant typically contains tests that are most often executed manually?",
    "options": {
      "A": "Q3, which holds exploratory, usability and user acceptance tests",
      "B": "Q1, which holds component and integration tests",
      "C": "Q2, which holds business-facing functional tests and API test checks",
      "D": "Q4, which holds smoke and non-functional tests"
    },
    "answer": "A",
    "explanation": "Q3 tests rely on human judgment about the product and are often manual. Q1 and Q4 are usually automated, and Q2 can be either manual or automated.",
    "id": 938
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "A team has no tests in the quadrant that critiques the product from a technology viewpoint. Which risk does this gap most clearly create?",
    "options": {
      "A": "Component logic errors may escape to the integration environment",
      "B": "Acceptance criteria may be interpreted differently by the testers",
      "C": "Usability problems may remain unreported after the release",
      "D": "Performance and security problems may reach production unnoticed"
    },
    "answer": "D",
    "explanation": "Q4 holds non-functional tests such as performance and security tests. If none are planned, such problems are likely to be found only by users in production.",
    "id": 939
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "A project has strong unit tests and acceptance tests but never performs exploratory sessions or user trials. Which quadrant is missing?",
    "options": {
      "A": "Q1, because component tests are missing from the plan for this team's product",
      "B": "Q3, because business-facing tests that critique the product are absent",
      "C": "Q2, because acceptance criteria are not checked",
      "D": "Q4, because smoke tests are not part of the plan"
    },
    "answer": "B",
    "explanation": "Exploratory testing and user trials are Q3 activities. The team already covers Q1 with unit tests and Q2 with acceptance tests.",
    "id": 940
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "Which statement correctly relates the test pyramid and the testing quadrants?",
    "options": {
      "A": "The pyramid classifies tests as business-facing or technology-facing in nature",
      "B": "The quadrants describe test execution speed from fast to slow",
      "C": "The pyramid concerns test granularity, the quadrants classify test purpose",
      "D": "The pyramid and quadrants are two names for the same model"
    },
    "answer": "C",
    "explanation": "The test pyramid is about how many tests of which granularity to use, while the testing quadrants group test types by audience and purpose. They complement each other.",
    "id": 941
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "A smoke test suite checks that the main functions of each new build start correctly. Which quadrant is it assigned to?",
    "options": {
      "A": "Q1",
      "B": "Q2",
      "C": "Q3",
      "D": "Q4"
    },
    "answer": "D",
    "explanation": "Smoke tests are placed in Q4 in the testing quadrants model, together with non-functional tests, and are normally automated.",
    "id": 942
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "Why does the test pyramid recommend relatively few tests in the top layer?",
    "options": {
      "A": "They cover so little functionality that more tests give no benefit",
      "B": "They are less reliable than unit tests because they run on real hardware setups",
      "C": "They are slow and check large parts, so each costs more to run and maintain over time",
      "D": "They require test cases to be written before the requirements exist"
    },
    "answer": "C",
    "explanation": "Top-layer tests check a large piece of functionality, run slowly and are costly to maintain, so a few of them are enough for reasonable coverage. The lower layers carry most of the checks.",
    "id": 943
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "Which of the following is a typical reason to have many tests in the bottom layer of the test pyramid?",
    "options": {
      "A": "They are fast and isolated, so a failure points to a small area of code",
      "B": "They are the sole tests that can run without prepared test data",
      "C": "They are the sole tests that business stakeholders can understand easily",
      "D": "They remove the need for tests in the upper layers of the pyramid"
    },
    "answer": "A",
    "explanation": "Small, isolated, fast tests give quick feedback and easy fault location, which is why many of them are used. They do not replace higher-level tests.",
    "id": 944
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "The number and naming of layers in a test pyramid can differ between organizations. Which pair of layers is part of another popular model?",
    "options": {
      "A": "Integration tests (component integration) and end-to-end tests",
      "B": "Smoke tests of the build and exploratory tests of the user interface",
      "C": "Usability tests and security tests of the product",
      "D": "Static analysis and code review"
    },
    "answer": "A",
    "explanation": "Another popular model uses unit (component), integration (component integration) and end-to-end tests. Other test levels can be used as layers too.",
    "id": 945
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "A team runs 5,000 unit tests in 4 minutes and 25 end-to-end tests in 50 minutes. Which conclusion about the pyramid shape is reasonable?",
    "options": {
      "A": "The suite is upside down because the unit tests clearly outnumber the others",
      "B": "The suite has too many unit tests and should drop most of them",
      "C": "The suite cannot be judged without knowing the quadrant of each test",
      "D": "The suite has many fast tests at the bottom and few slow tests at the top"
    },
    "answer": "D",
    "explanation": "Many fast low-level tests with few slow high-level tests is the shape the test pyramid recommends, which supports quick feedback.",
    "id": 946
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "Which quadrant would a tester use to place a test of a user experience prototype that checks an agreed example with the product owner?",
    "options": {
      "A": "Q1, because it is technology-facing and supports the team",
      "B": "Q2, because it is business-facing and supports the team",
      "C": "Q3, because it is business-facing and critiques the product",
      "D": "Q4, because it is technology-facing and critiques the product"
    },
    "answer": "B",
    "explanation": "Q2 includes examples, user story tests, user experience prototypes and simulations that support the team in checking acceptance criteria.",
    "id": 947
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "A team wants a model that helps it decide which kinds of tests to perform in an iteration and who is concerned with each. Which model supports this?",
    "options": {
      "A": "The test pyramid of layers",
      "B": "The testing quadrants",
      "C": "The V-model",
      "D": "The risk matrix"
    },
    "answer": "B",
    "explanation": "The testing quadrants group test types by purpose and audience and help agile teams make sure all kinds of tests are considered. The pyramid concerns granularity and how many tests to write.",
    "id": 948
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "A tester says: \"All our tests are in Q1 and Q2, so we have complete coverage of every kind of test.\" What is the most accurate response?",
    "options": {
      "A": "Q3 and Q4 are missing, so exploratory and non-functional tests are not covered",
      "B": "Nothing is missing because Q1 and Q2 contain every type of test",
      "C": "Just Q3 is missing, as Q4 tests are covered by the unit tests",
      "D": "The model is fine because a quadrant may stay empty"
    },
    "answer": "A",
    "explanation": "A balanced approach considers all four quadrants. Without Q3 and Q4 the team misses exploratory and user-oriented testing and non-functional testing such as performance and security.",
    "id": 949
  },
  {
    "domain": "ch5_pyramide_quadranten",
    "question": "Which quadrant does a security penetration test of a web application belong to?",
    "options": {
      "A": "Q1, technology-facing tests that support the team",
      "B": "Q2, business-facing tests that support the team",
      "C": "Q4, technology-facing tests that critique the product",
      "D": "Q3, business-facing tests that critique the whole product"
    },
    "answer": "C",
    "explanation": "Security tests are non-functional tests other than usability, which the quadrants place in Q4. They look at the product from a technology viewpoint and critique it.",
    "id": 950
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "A team keeps requirements, test cases, test results and defects together and wants to see which requirements have no test case yet. Which category of test tool supports this need?",
    "options": {
      "A": "Performance testing tools",
      "B": "Static analysis tools",
      "C": "Coverage tools",
      "D": "Test management tools"
    },
    "answer": "D",
    "explanation": "Test management tools, including requirements and defect management, link work products and report on status. Static analysis, performance and coverage tools address different needs.",
    "id": 951
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "A developer runs a tool that scans the source code for unused variables, possible null dereferences and violations of coding rules, without running the program. Which type of tool is this?",
    "options": {
      "A": "A test execution tool",
      "B": "A DevOps tool",
      "C": "A test data preparation tool",
      "D": "A static analysis tool"
    },
    "answer": "D",
    "explanation": "Static analysis tools find defects in code without executing it. Execution, data preparation and pipeline tools have other purposes.",
    "id": 952
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "A QA lead wants to know how many statements and branches of a component were run during the unit tests. Which tool category provides this information?",
    "options": {
      "A": "Test execution and coverage tools",
      "B": "Collaboration tools",
      "C": "Test design tools",
      "D": "Static analysis and testing tools for the source code"
    },
    "answer": "A",
    "explanation": "Coverage tools instrument the code and report which parts were executed by tests. The other categories do not measure executed code.",
    "id": 953
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "A project introduces a tool that generates large amounts of virtual user traffic to see how the web shop behaves with 5,000 concurrent customers. Which category does this tool belong to?",
    "options": {
      "A": "Test execution tools, specifically for regression testing",
      "B": "Test management tools, specifically for defect tracking",
      "C": "Non-functional testing tools",
      "D": "Static testing tools, specifically for review support"
    },
    "answer": "C",
    "explanation": "Load and stress generators are non-functional test tools. The team's goal is to measure response under load, not to repeat functional checks.",
    "id": 954
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "Which of the following is a typical example of a DevOps tool in a testing context?",
    "options": {
      "A": "A spreadsheet that holds manual test results",
      "B": "A requirements tool that stores acceptance criteria",
      "C": "A chat tool in which the testers discuss the defect reports and the results of the nightly build runs",
      "D": "A continuous integration server that builds the software and starts automated tests after each commit"
    },
    "answer": "D",
    "explanation": "CI/CD tools automate builds, tests and deployments in the pipeline, and so are DevOps tools. The other examples are management or collaboration support.",
    "id": 955
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "A team uses a shared wiki, a chat channel and a kanban board to coordinate testing work across locations. Which category of tools is this?",
    "options": {
      "A": "Test design tools",
      "B": "Test management tools",
      "C": "Collaboration tools",
      "D": "Static testing tools"
    },
    "answer": "C",
    "explanation": "Wikis, chat tools and boards help people communicate and share information, so they belong to collaboration tools.",
    "id": 956
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "Testers use virtual machines and containers to create a test environment quickly that matches production, and to throw it away afterward. What do such tools mainly support?",
    "options": {
      "A": "Scalability and standardization of deployment",
      "B": "Review of the requirements before development starts",
      "C": "Measurement of structural coverage of the test object",
      "D": "Static analysis of the configuration files for coding rule violations"
    },
    "answer": "A",
    "explanation": "Virtualization and containerization tools help scale environments and standardize deployment. They do not analyze code or measure coverage.",
    "id": 957
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "A spreadsheet is used by a tester to record and calculate test metrics. How does the syllabus view a tool like this?",
    "options": {
      "A": "As a non-tool",
      "B": "As a static testing tool",
      "C": "As a test management tool",
      "D": "As a test tool"
    },
    "answer": "D",
    "explanation": "The syllabus includes any other tool that assists in testing, with a spreadsheet as an example. It is not a dedicated test management product.",
    "id": 958
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "A tool takes a model of the system, for instance a state diagram, and creates test cases from it. In which tool category does it fall?",
    "options": {
      "A": "Test management tools",
      "B": "Test design and test implementation tools",
      "C": "Non-functional and performance testing tools",
      "D": "DevOps tools"
    },
    "answer": "B",
    "explanation": "Tools that generate test cases or test data from models, or that support the writing of tests for development approaches, are test design and implementation tools.",
    "id": 959
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "A team wants to run 2,000 regression tests every night without human involvement and compare results with expected outcomes. Which benefit of test automation is most relevant?",
    "options": {
      "A": "Elimination of the need to maintain test scripts",
      "B": "Time and effort saved on repetitive manual work",
      "C": "Removal of the defects from the test object",
      "D": "Assured coverage of the possible inputs"
    },
    "answer": "B",
    "explanation": "Running repetitive regression tests is where automation saves time. It does not remove maintenance work, and it cannot prove the absence of defects.",
    "id": 960
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "After switching from manual to automated execution of a payment test, the results no longer depend on who ran the test, and typing errors disappeared. Which benefit does this illustrate?",
    "options": {
      "A": "Greater consistency and repeatability",
      "B": "Earlier involvement of testers in the development cycle",
      "C": "Better test design because the tool chooses the data",
      "D": "Lower cost of the tool compared with manual testing"
    },
    "answer": "A",
    "explanation": "Automated scripts execute the same steps every time, avoiding mistakes such as typos. The benefit concerns execution quality, not tool costs.",
    "id": 961
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "A manager expects that buying a record-and-playback tool will let the team automate the whole regression suite in two weeks with no further effort. Which risk of test automation does this expectation show?",
    "options": {
      "A": "Unrealistic expectations about the benefits of the tool and the ease of use",
      "B": "A tool that does not meet the regulatory requirements of the industry the product is sold in",
      "C": "A tool that is not compatible with the development platform",
      "D": "Dependence on the tool vendor for upgrades and support"
    },
    "answer": "A",
    "explanation": "Expecting quick, effortless results is a typical unrealistic expectation. The other risks concern vendors, compatibility and regulation.",
    "id": 962
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "The project plan allows one week for introducing a test automation framework, but the team later spends two months creating scripts and adapting the process. Which risk has materialized?",
    "options": {
      "A": "Reliance on the tool without critical human thinking",
      "B": "A tool vendor that has gone out of business",
      "C": "Use of open-source software that is no longer maintained",
      "D": "Inaccurate estimation of the time"
    },
    "answer": "D",
    "explanation": "Underestimating effort to introduce a tool and maintain test scripts is a known risk. The scenario shows a planning problem, not a vendor or tool-quality issue.",
    "id": 963
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "The tool vendor of a test execution product announces that it will retire the product and stop providing upgrades next year. Which risk of test automation is this an example of?",
    "options": {
      "A": "Using a tool where manual testing would be more appropriate",
      "B": "Dependency on the tool vendor, who may retire the tool",
      "C": "Unrealistic expectations about what the tool can do",
      "D": "Inaccurate estimation of the test effort"
    },
    "answer": "B",
    "explanation": "A vendor going out of business or retiring a product is the classic dependency risk. It is separate from planning or expectation issues.",
    "id": 964
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "An open-source test framework chosen by the team has not received an update in three years, and the browser versions it supports are outdated. Which risk is this?",
    "options": {
      "A": "Use of open-source software that may be abandoned or need frequent updates",
      "B": "Overreliance on the objectivity of the tool",
      "C": "Underestimating the effort to train testers",
      "D": "Dependence on a vendor who charges high licence fees for the support of the tool"
    },
    "answer": "A",
    "explanation": "The syllabus lists open-source tools that are abandoned or need frequent updates as a risk. A paid vendor is not involved here.",
    "id": 965
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "A test lead decides to automate a test for a feature that will be run exactly once, for a screen that is changing every week. Which risk does this decision describe?",
    "options": {
      "A": "Using an open-source tool without updates",
      "B": "Using a tool that is not compatible with the platform",
      "C": "Depending on a vendor that provides poor support",
      "D": "Using a test tool when manual testing would be more appropriate"
    },
    "answer": "D",
    "explanation": "Automating a one-off test on an unstable screen costs more than it saves. This is the risk of using a tool where manual testing fits better.",
    "id": 966
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "A team stops reviewing the results of the automated suite because all runs have been green for months, even though the test data changed and some checks no longer verify anything meaningful. Which risk is this?",
    "options": {
      "A": "Unrealistic expectations about the tool's features",
      "B": "Dependence on a vendor who provides poor support",
      "C": "Relying on the tool too much",
      "D": "Choosing a tool that does not match safety standards"
    },
    "answer": "C",
    "explanation": "Tools do not replace judgment. Stale checks that always pass can hide problems when nobody reviews them critically.",
    "id": 967
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "A company in the medical-device sector selects a test tool whose output cannot be shown to comply with the safety standards the auditors require. Which risk has occurred?",
    "options": {
      "A": "Relying on the tool vendor for training",
      "B": "Using manual testing in places where automation would be more appropriate",
      "C": "Choosing a tool that does not comply with regulatory requirements or safety standards",
      "D": "Underestimating the maintenance of test scripts"
    },
    "answer": "C",
    "explanation": "The syllabus names regulatory or safety-standard non-compliance as a tool selection risk. The other options concern effort and approach.",
    "id": 968
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "A team is surprised to find that its new automation tool cannot interact with the custom controls used in its development platform. Which risk is this?",
    "options": {
      "A": "Reduced objectivity of test results",
      "B": "Unrealistic expectations about the test coverage that the tool can reach in the first month",
      "C": "Dependency on the vendor's response time",
      "D": "The test automation tool may be incompatible with the development platform"
    },
    "answer": "D",
    "explanation": "Compatibility between the tool and the platform under test is a known risk and should be checked before selection.",
    "id": 969
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "Which of the following is a benefit of test automation named in the syllabus?",
    "options": {
      "A": "More objective assessment",
      "B": "Proof that the test object contains no defects",
      "C": "Fewer testers needed for exploratory testing",
      "D": "Complete elimination of test maintenance work"
    },
    "answer": "A",
    "explanation": "Automation allows objective measurement and complex statistics. It does not remove maintenance, prove defect-free software or replace exploratory testing.",
    "id": 970
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "Tool-generated dashboards show the pass rate, defect trends and execution times of the last ten builds. Which benefit of test tools does this represent?",
    "options": {
      "A": "Reduction of the number of test levels",
      "B": "Easier access to information about testing",
      "C": "Greater independence of the tester from the project team",
      "D": "Removal of the need for a test plan"
    },
    "answer": "B",
    "explanation": "Tools can collect and present aggregated testing data, which supports decisions. They do not change the test levels or replace planning.",
    "id": 971
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "Automated tests now run in 20 minutes instead of 2 days of manual work, so developers receive feedback shortly after committing. Which benefit does this illustrate?",
    "options": {
      "A": "Higher maintenance effort for test scripts over time",
      "B": "Reduced test execution time",
      "C": "A broader range of exploratory sessions in the test plan",
      "D": "Reduced dependence on the vendor for support"
    },
    "answer": "B",
    "explanation": "Faster execution is one of the benefits listed. Maintenance and vendor aspects are risks or unrelated points.",
    "id": 972
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "Because the team automated its repetitive checks, testers now spend their time designing new tests that dig deeper into the product. Which benefit does this describe?",
    "options": {
      "A": "More time for testers to design new and deeper tests",
      "B": "Higher licence income for the tool vendor",
      "C": "Lower requirements for the quality of test data",
      "D": "Better static analysis of the source code"
    },
    "answer": "A",
    "explanation": "A listed benefit is that automation frees testers from repetitive work so they can create better tests.",
    "id": 973
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "Which tool type would a team use mainly to create realistic but anonymized customer records for a test environment?",
    "options": {
      "A": "A defect management tool",
      "B": "A continuous integration server",
      "C": "A test data preparation tool",
      "D": "A static analysis tool"
    },
    "answer": "C",
    "explanation": "Tools that prepare and generate test data support test implementation. The other categories do not create data.",
    "id": 974
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "Which tool would a reviewer use to annotate a requirements document, record comments and track the resolution of findings during a review?",
    "options": {
      "A": "A load generator",
      "B": "A coverage tool",
      "C": "A virtual machine platform",
      "D": "A review support tool"
    },
    "answer": "D",
    "explanation": "Static testing tools include tools that support reviews. The others work on running software or environments.",
    "id": 975
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "A tool records the steps a tester performs on a web page, replays them in later builds and compares the output with expected results. Which category is this?",
    "options": {
      "A": "A collaboration tool",
      "B": "A test management tool",
      "C": "A test execution tool",
      "D": "A static analysis tool"
    },
    "answer": "C",
    "explanation": "Tools that run tests, replay scripts and compare actual to expected results are test execution tools. Management, static analysis and collaboration tools do not execute tests.",
    "id": 976
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "A security team uses a tool that probes the running web application for vulnerabilities such as injection flaws. In which category is this tool?",
    "options": {
      "A": "Static testing tools",
      "B": "Non-functional testing tools",
      "C": "Test management and reporting tools",
      "D": "Collaboration tools"
    },
    "answer": "B",
    "explanation": "Tools that test security of a running system address non-functional characteristics. A scanner that probes a running application is not a static code review.",
    "id": 977
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "A defect management tool lets testers log a defect, assign it, set severity and priority, and follow its status until it is closed. Which category is this?",
    "options": {
      "A": "DevOps tools",
      "B": "Test execution tools",
      "C": "Test management tools",
      "D": "Static testing tools"
    },
    "answer": "C",
    "explanation": "Defect management is one of the areas covered by test management tools.",
    "id": 978
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "An accessibility checker is used on the running application to find pages without alternative text for images. Which category does it belong to?",
    "options": {
      "A": "Non-functional testing tools",
      "B": "Static testing tools, as it analyzes the page without execution",
      "C": "Test management tools, as it reports the results",
      "D": "Test design tools, as it creates new test cases"
    },
    "answer": "A",
    "explanation": "Accessibility and usability testing tools address non-functional characteristics, and this checker runs against the live application.",
    "id": 979
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "Which statement about test automation is consistent with the syllabus?",
    "options": {
      "A": "Automation is the best option for each test whatever its stability",
      "B": "Automation brings benefits without risks when a commercial tool is used",
      "C": "Automation brings benefits and also needs effort and carries risks",
      "D": "Automation makes the test process independent from the quality of test cases"
    },
    "answer": "C",
    "explanation": "The syllabus presents benefits and risks together. Automation is not suitable for everything, and a commercial tool does not remove the risks.",
    "id": 980
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "A tester wants to compare the cost of two possible test tools. Which of the following should be part of the evaluation besides the licence price?",
    "options": {
      "A": "The number of defects the tool will find in the first month",
      "B": "The effort to introduce the tool, train testers and maintain scripts",
      "C": "The number of users of the tool in other industries",
      "D": "The size of the vendor's marketing budget for the current year"
    },
    "answer": "B",
    "explanation": "The real cost includes introduction, maintenance, training and process change. Defect counts cannot be promised, and cosmetic points are minor.",
    "id": 981
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "A continuous integration pipeline fails a build when more than 5 automated component tests fail. Which tool category contains the pipeline software?",
    "options": {
      "A": "DevOps tools",
      "B": "Collaboration tools",
      "C": "Static testing tools",
      "D": "Test design tools"
    },
    "answer": "A",
    "explanation": "CI/CD pipelines are DevOps tools. They start tests but are not themselves the tests.",
    "id": 982
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "A test lead is asked why not all test types in the project are automated. Which answer reflects the syllabus view?",
    "options": {
      "A": "Some tests are more appropriate for manual execution",
      "B": "Automation is limited to non-functional tests",
      "C": "The tools cannot execute tests on more than one platform",
      "D": "Manual tests are more reliable than automated ones"
    },
    "answer": "A",
    "explanation": "A tool is not suitable for every test, and effort and risks must be weighed. Automation is not restricted to non-functional tests.",
    "id": 983
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "A new tool is evaluated by one team member who runs it for a day and then buys licenses for the whole department. Which risk is most likely to materialize?",
    "options": {
      "A": "Loss of traceability between requirements and tests",
      "B": "Excess coverage of non-functional characteristics",
      "C": "Dependence on collaboration tools for communication",
      "D": "Inaccurate estimates and unrealistic expectations"
    },
    "answer": "D",
    "explanation": "A one-day trial does not show maintenance and integration effort. A pilot project would be a more reliable evaluation.",
    "id": 984
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "Which of these is the best reason to run a pilot project before rolling out a new test tool?",
    "options": {
      "A": "To avoid the need for training and documentation later",
      "B": "To see how well the tool fits the process and estimate effort realistically",
      "C": "To prove that the tool will find the defects in the test object before release",
      "D": "To remove the need to choose a tool vendor"
    },
    "answer": "B",
    "explanation": "A pilot gives practical experience with the tool in the context of the team, and lets the team check expectations.",
    "id": 985
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "A team lets testers run a code-quality tool in the IDE so that developers see warnings about possible defects while they type. When in the lifecycle does this tool find defects?",
    "options": {
      "A": "After release, when users start reporting failures",
      "B": "At system test level, once the whole system is integrated",
      "C": "During acceptance testing, when business users run the scenarios",
      "D": "Very early, before the code is executed"
    },
    "answer": "D",
    "explanation": "Static analysis tools find defects without executing code, which supports early detection.",
    "id": 986
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "Which type of tool would help a team keep track of which version of the test scripts belongs to which version of the test object?",
    "options": {
      "A": "Load generators",
      "B": "Load and stress generation tools",
      "C": "Configuration management tools",
      "D": "Mutation tools"
    },
    "answer": "C",
    "explanation": "Version control and configuration management support traceability of testware to the test object and are covered by test management tools.",
    "id": 987
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "What is the main point of keeping automated test scripts under version control together with the test object?",
    "options": {
      "A": "The scripts can find defects in the version control system",
      "B": "Scripts and software versions stay aligned",
      "C": "The tester can skip confirmation testing after a fix",
      "D": "The scripts no longer need to be maintained after a change"
    },
    "answer": "B",
    "explanation": "Aligned versions make results meaningful. Maintenance is still needed, and version control does not replace confirmation testing.",
    "id": 988
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "After a user interface redesign, 70 percent of the recorded UI test scripts fail although the application works correctly. Which risk of test automation does this show?",
    "options": {
      "A": "Underestimating the effort needed to maintain the test scripts as the test object changes",
      "B": "Depending on a vendor that provides poor support for the tool and delays the fixes for the team",
      "C": "Overestimating the objectivity of manual testing",
      "D": "Using a tool that does not comply with regulations"
    },
    "answer": "A",
    "explanation": "Scripts tightly bound to the interface break when the interface changes, so maintenance is a recurring cost.",
    "id": 989
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "A tester says that the automation tool will find all defects in the system because it executes thousands of checks. What is wrong with this statement?",
    "options": {
      "A": "Thousands of checks cause false positives that hide defects",
      "B": "Automated checks only verify what has been scripted",
      "C": "Automation tools find defects in the database layer",
      "D": "Automation tools cannot detect failures in the user interface"
    },
    "answer": "B",
    "explanation": "A tool executes the checks it is given and nothing more. The statement confuses the number of checks with their coverage of risks.",
    "id": 990
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "The syllabus lists the benefit of reduced human error through test tools. Which situation illustrates this best?",
    "options": {
      "A": "A manager approves the release based on the test report",
      "B": "A script is rewritten each night because the test data changed and the old script no longer runs",
      "C": "A tester reads the log and decides which defects to report",
      "D": "A script copies the same 500 input values correctly every night, which a person might mistype"
    },
    "answer": "D",
    "explanation": "Repetitive data entry is the kind of task where machines are more consistent than humans. The other cases involve human judgment or maintenance.",
    "id": 991
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "A team uses a tool to generate test cases from a model of the system. Which statement describes a typical consequence?",
    "options": {
      "A": "The tests are only as good as the model",
      "B": "The tool replaces the need to review the requirements",
      "C": "The tool produces tests that need no expected results",
      "D": "The tests are independent of the model and find its errors"
    },
    "answer": "A",
    "explanation": "Model-based test generation depends on a correct model, and flaws carry over. Expected results still come from the model.",
    "id": 992
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "Why does the syllabus describe a unit test framework as a tool for test execution and not as a test management tool?",
    "options": {
      "A": "Because it runs the tests and reports results rather than managing the testware",
      "B": "Because it stores requirements and links them to defect reports and to the test results",
      "C": "Because it measures response times under simulated user load",
      "D": "Because it supports communication between team members"
    },
    "answer": "A",
    "explanation": "Execution frameworks run tests and compare results. Management tools organize testware, traceability and reporting.",
    "id": 993
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "In a Kanban board shared by a distributed team, each test task moves from To do to In progress to Done. What type of tool is the board?",
    "options": {
      "A": "A test execution tool",
      "B": "A collaboration tool",
      "C": "A static testing tool",
      "D": "A performance testing tool"
    },
    "answer": "B",
    "explanation": "Task boards help people coordinate their work, which is the role of collaboration tools.",
    "id": 994
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "Which situation is the best candidate for test automation?",
    "options": {
      "A": "A one-time check of a layout that is about to be redesigned",
      "B": "An exploratory session to learn an unknown feature",
      "C": "A stable regression suite that has to be executed on every build and every supported browser",
      "D": "A usability session in which real users comment on a new layout and the tester takes the notes by hand"
    },
    "answer": "C",
    "explanation": "Stable, repetitive tests that run often give the most return on the automation effort. Exploration and usability depend on human judgment.",
    "id": 995
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "A project must choose between two tools: one works only with the programming language currently in use, and one supports several languages and is better documented. Which consideration is relevant for the team's decision?",
    "options": {
      "A": "The number of marketing slides the vendor can provide",
      "B": "The quantity of test cases the tool shows on its home screen",
      "C": "The speed at which the tool installs on a single workstation",
      "D": "The long-term fit with the technology stack"
    },
    "answer": "D",
    "explanation": "Compatibility with the platform and long-term support are practical selection factors named as risks in the syllabus.",
    "id": 996
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "What is the typical purpose of a test harness or framework that tests call into when an automated suite is run?",
    "options": {
      "A": "To write the requirements the tests are based on",
      "B": "To provide the structure for executing tests",
      "C": "To estimate the testing effort for the next iteration",
      "D": "To approve defect reports on behalf of the test manager"
    },
    "answer": "B",
    "explanation": "Execution frameworks organize the running of test scripts and the reporting. They do not write requirements or manage defects.",
    "id": 997
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "A bank wants to document which tools support which test activity. Which assignment is correct?",
    "options": {
      "A": "Test management tools for code checks, execution tools for traceability, and static analysis tools for load generation",
      "B": "Test management tools for load generation, execution tools for reviews, and static analysis tools for deployment",
      "C": "Test management tools for traceability, execution tools for running scripts, and static analysis tools for code checks",
      "D": "Test management tools for container creation, execution tools for chat, and static analysis tools for coverage"
    },
    "answer": "C",
    "explanation": "Each tool category supports a specific activity: management and traceability, execution of tests, and static checks of work products. The other lists mix the roles up.",
    "id": 998
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "A pipeline step uses a tool that sends a set of HTTP requests to a service interface after each build and compares the responses with expected values. Which category does the tool belong to?",
    "options": {
      "A": "Static testing tools, used in a review meeting",
      "B": "Test execution tools",
      "C": "Collaboration tools, used for status meetings",
      "D": "Test management tools, used for estimation"
    },
    "answer": "B",
    "explanation": "Tools that run tests and compare actual and expected results are test execution tools, even when a pipeline starts them.",
    "id": 999
  },
  {
    "domain": "ch6_testwerkzeuge",
    "question": "Which statement is NOT a benefit of test automation named in the syllabus?",
    "options": {
      "A": "Faster feedback through shorter execution times of the regression suite after each build",
      "B": "Reduction of simple human errors through repetition",
      "C": "Removal of the effort to maintain test scripts when the test object changes",
      "D": "More objective measurement of coverage"
    },
    "answer": "C",
    "explanation": "Script maintenance is a continuing cost of automation and a risk. The other statements are named benefits.",
    "id": 1000
  }
];
