window.runCpnsNewsRegressionTests = async function () {
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const feed = document.querySelector("#newsFeed");
  const status = document.querySelector("#newsFeedStatus");
  const submitCheckDate = document.querySelector("#newsSubmitCheckDate");
  const originalFeed = feed.innerHTML;
  const originalStatus = status.textContent;
  const originalState = status.dataset.state;
  const originalCheckDate = submitCheckDate.textContent;

  try {
    const savedSnapshotResult = window.renderCpnsNews(window.CPNS_BKN_NEWS_SNAPSHOT);
    assert(savedSnapshotResult.kind === "snapshot" && savedSnapshotResult.count === 6, "The checked BKN snapshot should render all six current relevant items.");
    assert(status.dataset.state === "snapshot" && status.textContent.includes("21 Des"), "The saved snapshot should show its checked date.");
    assert(document.querySelector("#newsSubmitCheckDate").textContent.includes("21 Des"), "The unavailable submission-count check should show its own checked date.");
    assert([...feed.querySelectorAll(".news-card a")].every((link) => link.hostname === "www.bkn.go.id"), "All saved items should link only to official BKN pages.");

    const snapshotResult = window.renderCpnsNews({
      checked_at: "2026-12-21T14:00:00+07:00",
      items: [
        {
          date: "2026-12-20T09:00:00",
          link: "https://www.bkn.go.id/berita-cpns-terbaru/",
          title: "<img src=x onerror=alert(1)> Pendaftaran CPNS 2026",
          excerpt: "<p>Periksa <strong>pengumuman</strong> resmi.</p>",
        },
        {
          date: "2026-12-19T09:00:00",
          link: "https://example.com/fake-cpns",
          title: "Pengumuman CPNS 2026",
          excerpt: "<p>Domain bukan BKN.</p>",
        },
      ],
    });

    assert(snapshotResult.kind === "snapshot" && snapshotResult.count === 1, "A dated snapshot should show only valid official BKN items.");
    assert(feed.querySelector(".news-card h4").textContent === "Pendaftaran CPNS 2026", "Snapshot titles should be rendered as text, not markup.");
    assert(!feed.querySelector("img"), "Untrusted feed HTML must not be injected into the page.");
    assert(feed.querySelector(".news-card a").hostname === "www.bkn.go.id", "Every displayed article should link to the official BKN domain.");
    assert(status.dataset.state === "snapshot" && status.textContent.includes("21 Des"), "The snapshot state should show when its source was checked.");

    const fallbackResult = window.renderCpnsNews({
      checked_at: "invalid date",
      items: [],
    });
    assert(fallbackResult.kind === "fallback", "A missing or invalid snapshot date should use the static fallback.");
    assert(feed.querySelectorAll(".news-card").length === 2, "Fallback mode should render dated official reference items.");
    assert(status.dataset.state === "fallback" && status.textContent.includes("belum tersedia"), "Fallback mode should clearly identify the missing snapshot.");
    assert(document.querySelector("#newsSubmitCheckDate").textContent.includes("Tanggal pemeriksaan feed tidak tersedia"), "Fallback mode should not imply a current count check.");
    assert([...feed.querySelectorAll(".news-card a")].every((link) => link.hostname === "www.bkn.go.id"), "Fallback cards should retain official source links.");

    const submitNotice = document.querySelector(".news-report-status").textContent;
    assert(submitNotice.includes("Belum ada angka submit terverifikasi"), "The page should not fabricate a live application-submission count.");
    assert(document.querySelector(".news-fact").textContent.includes("154.052"), "The dated BKN staffing figure should remain visible as a source-reported fact.");
    assert(new URL(document.querySelector(".news-report-source a").href).hostname === "www.bkn.go.id", "The dated staffing figures should link directly to their BKN report.");
    return { savedItems: savedSnapshotResult.count, renderedItems: snapshotResult.count, fallbackItems: fallbackResult.count, submitCountInvented: false };
  } finally {
    feed.innerHTML = originalFeed;
    status.textContent = originalStatus;
    submitCheckDate.textContent = originalCheckDate;
    if (originalState) status.dataset.state = originalState;
    else delete status.dataset.state;
  }
};
