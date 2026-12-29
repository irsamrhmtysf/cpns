window.runPageViewBrowserTests = async function () {
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const pageIds = ["beranda", "kabar", "formasi", "simulasi", "sumber"];
  const waitForRoute = () => new Promise((resolve) => window.setTimeout(resolve, 0));
  const visiblePage = () => document.querySelector(".page-view:not([hidden])");

  assert(document.querySelectorAll("main > .page-view").length === pageIds.length, "Each major topic should have its own page view.");
  for (const pageId of pageIds) {
    window.location.hash = `#${pageId}`;
    await waitForRoute();
    assert(visiblePage()?.id === pageId, `Direct navigation should display only the ${pageId} page.`);
    assert(document.querySelectorAll(".page-view:not([hidden])").length === 1, "Only one topic page should be visible at a time.");
    assert(document.querySelector(`[data-page-link="${pageId}"]`)?.getAttribute("aria-current") === "page", "Navigation should mark the active page accessibly.");
    assert(document.querySelector(`#${pageId} h1`), `The ${pageId} page should have a clear primary heading.`);
  }

  document.querySelector('[data-page-link="formasi"]').click();
  await waitForRoute();
  assert(visiblePage()?.id === "formasi", "The main navigation should open the selected page.");
  assert(document.querySelector("#formationFilters") && document.querySelector("#formationSortOrder"), "The formation page should retain its finder and sort controls.");
  assert(document.querySelector("#formationDetailPanel"), "The formation page should retain its accessible detail panel.");

  document.querySelector('[data-page-link="kabar"]').click();
  await waitForRoute();
  assert(visiblePage()?.id === "kabar", "News navigation should open the dedicated news page.");
  assert(document.querySelector("#newsFeed") && document.querySelector("#newsFeedStatus"), "The news page should retain dated-feed content and freshness status.");

  window.location.hash = "#simulasi";
  await waitForRoute();
  assert(visiblePage()?.id === "simulasi", "Direct tryout navigation should open its dedicated page.");
  assert(document.querySelector("#setupPanel") && document.querySelector("#startQuiz"), "The tryout setup should remain available on its page.");
  assert(typeof window.runSkdCatBrowserTests === "function", "The CAT regression test should be loaded.");
  const catResults = window.runSkdCatBrowserTests();
  assert(catResults.questionCount === 110 && catResults.maxScore === "550 / 550", "The existing CAT exam-flow regression should continue to pass.");

  document.querySelector("#startQuiz").click();
  window.location.hash = "#kabar";
  await waitForRoute();
  assert(window.location.hash === "#simulasi" && !document.querySelector("#quizShell").hidden, "An active timed tryout should stay on-screen rather than disappear during navigation.");

  document.querySelector("#finishEarly").click();
  document.querySelector("#confirmFinish").click();
  document.querySelector("#backToSetup").click();
  window.location.hash = "#beranda";
  await waitForRoute();
  assert(visiblePage()?.id === "beranda", "The home page should remain reachable after completing a tryout.");

  const mobileNavRule = [...document.styleSheets]
    .flatMap((sheet) => [...sheet.cssRules])
    .find((rule) => rule.conditionText === "(max-width: 520px)");
  const mobileNav = mobileNavRule && [...mobileNavRule.cssRules].find((rule) => rule.selectorText === ".topbar nav");
  assert(mobileNav?.style.overflowX === "auto", "Narrow screens should keep all navigation links reachable through horizontal scrolling.");
  const frame = document.createElement("iframe");
  frame.title = "Responsive layout test";
  frame.style.cssText = "position:fixed;left:-10000px;top:0;width:320px;height:760px;visibility:hidden;border:0";
  const frameLoaded = new Promise((resolve, reject) => {
    frame.addEventListener("load", resolve, { once: true });
    frame.addEventListener("error", reject, { once: true });
  });
  frame.src = `${window.location.origin}/#beranda`;
  document.body.appendChild(frame);
  try {
    await frameLoaded;
    const mobileDocument = frame.contentDocument;
    const mobileNavigation = mobileDocument.querySelector(".topbar nav");
    const mobileCards = mobileDocument.querySelector(".home-tools");
    assert(mobileDocument.querySelector(".page-view:not([hidden])")?.id === "beranda", "The narrow-screen home page should render its active view.");
    assert(mobileDocument.querySelectorAll("[data-page-link]").length === pageIds.length, "Every topic should remain present in narrow-screen navigation.");
    assert(frame.contentWindow.getComputedStyle(mobileNavigation).overflowX === "auto", "Narrow-screen navigation should be horizontally scrollable.");
    assert(frame.contentWindow.getComputedStyle(mobileCards).gridTemplateColumns.split(" ").length === 2, "Home topic cards should use a two-column narrow-screen layout.");
    assert(mobileDocument.documentElement.scrollWidth <= mobileDocument.documentElement.clientWidth + 1, "The narrow-screen landing page should not cause horizontal page overflow.");
  } finally {
    frame.remove();
  }

  return { pages: pageIds, singlePageVisible: true, activeQuizProtected: true, catQuestionCount: catResults.questionCount };
};
