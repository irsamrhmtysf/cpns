window.runSkdCatBrowserTests = function () {
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const categories = ["TWK", "TIU", "TKP"];
  const mapButton = (index) => document.querySelector(`#questionMap [data-question-index="${index}"]`);
  const optionIndexForScore = (question, score) => question.points.indexOf(score);

  assert(questions.length === 110, "The active practice set must contain 110 questions.");
  assert(questions.slice(0, 30).every((question) => question.category === "TWK"), "Questions 1–30 must be TWK.");
  assert(questions.slice(30, 65).every((question) => question.category === "TIU"), "Questions 31–65 must be TIU.");
  assert(questions.slice(65, 110).every((question) => question.category === "TKP"), "Questions 66–110 must be TKP.");
  assert(JSON.stringify(expectedCounts) === JSON.stringify({ TWK: 30, TIU: 35, TKP: 45 }), "Category question counts should match the published SKD structure.");
  assert(durationSelect.value === "100" && activeDurationMinutes === 100, "The general duration should default to 100 minutes.");
  const extendedOption = durationSelect.querySelector('option[value="130"]');
  assert(extendedOption.disabled, "The 130-minute option should be unavailable until the eligibility declaration is checked.");

  durationSelect.value = "130";
  startQuiz();
  assert(activeDurationMinutes === 100, "The start handler must not allow 130 minutes without the eligibility declaration.");
  duration130Eligibility.checked = true;
  duration130Eligibility.dispatchEvent(new Event("change"));
  assert(!extendedOption.disabled, "The eligible candidate should be able to select the extended duration.");
  durationSelect.value = "130";
  startQuiz();
  assert(activeDurationMinutes === 130, "The eligible duration should run for 130 minutes.");
  assert(Math.abs(quizDeadline - performance.now() - 130 * 60 * 1000) < 1000, "The extended deadline should use 130 minutes.");
  duration130Eligibility.checked = false;
  duration130Eligibility.dispatchEvent(new Event("change"));
  assert(extendedOption.disabled && durationSelect.value === "100", "Revoking the declaration should disable and reset the extended duration.");

  startQuiz();
  assert(activeDurationMinutes === 100, "The general duration should run for 100 minutes.");
  assert(Math.abs(quizDeadline - performance.now() - 100 * 60 * 1000) < 1000, "The general deadline should use 100 minutes.");
  questionMap.scrollTop = questionMap.scrollHeight;
  startQuiz();
  assert(questionMap.scrollTop === 0, "A new simulation should reset the question map to its first category.");
  assert(questionMap.querySelectorAll(".question-map-group").length === 3, "The question map should group navigation by category.");
  assert(questionMap.querySelector('[data-category="TWK"] .question-map-group-heading').textContent.includes("1–30"), "The TWK map should show questions 1–30.");
  assert(questionMap.querySelector('[data-category="TIU"] .question-map-group-heading').textContent.includes("31–65"), "The TIU map should show questions 31–65.");
  assert(questionMap.querySelector('[data-category="TKP"] .question-map-group-heading').textContent.includes("66–110"), "The TKP map should show questions 66–110.");

  optionsEl.querySelector(".option").click();
  const firstAnswer = answers[0];
  assert(firstAnswer !== null && mapButton(0).classList.contains("answered"), "Choosing an option should mark the question as answered.");
  document.querySelector("#toggleQuestionFlag").click();
  assert(questionFlags[0] && mapButton(0).classList.contains("flagged"), "The question flag should be represented in the navigator.");
  assert(mapButton(0).getAttribute("aria-label").includes("ditandai ragu"), "The flagged state should be announced accessibly.");
  document.querySelector("#nextQuestion").click();
  assert(currentIndex === 1, "The next control should move one question forward.");
  document.querySelector("#prevQuestion").click();
  assert(currentIndex === 0 && answers[0] === firstAnswer, "Previous navigation should preserve the selected answer.");
  assert(document.querySelector("#toggleQuestionFlag").getAttribute("aria-pressed") === "true", "The flagged state should persist when returning to the question.");
  [29, 30, 64, 65, 109].forEach((index) => {
    mapButton(index).click();
    assert(currentIndex === index, `Question map navigation should open item ${index + 1}.`);
    const expectedCategory = index < 30 ? "TWK" : index < 65 ? "TIU" : "TKP";
    assert(document.querySelector("#questionCategory").textContent === expectedCategory, `Question ${index + 1} should show the correct category.`);
  });

  document.querySelector("#finishEarly").click();
  const dialog = document.querySelector("#finishConfirmDialog");
  assert(dialog.open, "Ending early should require a confirmation dialog.");
  assert(document.querySelector("#finishConfirmMessage").textContent.includes("109 soal"), "The confirmation should report unanswered questions.");
  document.querySelector("#cancelFinish").click();
  assert(!dialog.open && !quizFinished, "Cancel should return to the active simulation.");
  startQuiz();
  document.querySelector("#finishEarly").click();
  quizDeadline = performance.now() - 1;
  updateTimer();
  assert(quizFinished && !dialog.open, "Timer expiry should close an open finish confirmation before showing results.");
  startQuiz();
  document.querySelector("#finishEarly").click();
  document.querySelector("#confirmFinish").click();
  assert(quizFinished && !dialog.open && quizShell.hidden && !resultShell.hidden, "Confirming should finish the simulation and show results.");

  answers = questions.map((question, index) => {
    if (question.category === "TWK") return index < 13 ? question.answer : (question.answer + 1) % question.options.length;
    if (question.category === "TIU") return index < 46 ? question.answer : (question.answer + 1) % question.options.length;
    return index < 95 ? optionIndexForScore(question, 5)
      : index === 95 ? optionIndexForScore(question, 2) : optionIndexForScore(question, 1);
  });
  renderResults();
  const cards = [...document.querySelectorAll("#resultBreakdown .breakdown-card")];
  assert(cards.length === 3, "Results should show one score card per category.");
  assert(cards[0].querySelector(".breakdown-score b").textContent === "65 / 150", "TWK should score exactly its 65-point general threshold.");
  assert(cards[1].querySelector(".breakdown-score b").textContent === "80 / 175", "TIU should score exactly its 80-point general threshold.");
  assert(cards[2].querySelector(".breakdown-score b").textContent === "166 / 225", "TKP should score exactly its 166-point general threshold.");
  cards.forEach((card, index) => {
    assert(card.querySelector(".breakdown-threshold").textContent.endsWith(String(generalSkdThresholds[categories[index]])), `${categories[index]} should display its official general threshold.`);
    assert(card.querySelector(".breakdown-status").textContent.includes("Ambang batas umum tercapai"), `${categories[index]} should pass at its threshold in the practice comparison.`);
    assert(card.dataset.thresholdMet === "true", `${categories[index]} should color the threshold indicator as met at the boundary.`);
  });
  assert(document.querySelector("#resultScorePanel").dataset.band === "practice", "Overall score styling should not imply invented official result bands.");
  assert(!document.querySelector("#resultScorePanel").textContent.includes("Piagam"), "Results should not display invented certificate bands.");

  answers[0] = (questions[0].answer + 1) % questions[0].options.length;
  renderResults();
  assert(document.querySelector("#resultBreakdown .breakdown-card .breakdown-score b").textContent === "60 / 150", "One fewer correct TWK response should lower the result below threshold.");
  assert(document.querySelector("#resultBreakdown .breakdown-card .breakdown-status").textContent.includes("Belum mencapai"), "A below-threshold result should not be marked as meeting the threshold.");
  assert(document.querySelector("#resultBreakdown .breakdown-card").dataset.thresholdMet === "false", "A below-threshold score should not use the threshold-met color.");

  answers = questions.map((question) => question.category === "TKP" ? optionIndexForScore(question, 5) : question.answer);
  renderResults();
  assert(document.querySelector("#scoreValue").textContent === "550 / 550", "Maximum general practice points should total 550.");
  assert(document.querySelectorAll("#resultBreakdown .breakdown-status").length === 3, "All category comparisons should remain visible at maximum score.");
  document.querySelector("#backToSetup").click();
  return {
    questionCount: questions.length,
    categoryCounts: expectedCounts,
    durationMinutes: [100, 130],
    thresholds: generalSkdThresholds,
    flagsAndConfirmation: true,
    maxScore: document.querySelector("#scoreValue").textContent,
  };
};
