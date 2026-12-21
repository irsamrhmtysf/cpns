window.runCpnsNewsRegressionTests = async function () {
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const feed = document.querySelector("#newsFeed");
  const status = document.querySelector("#newsFeedStatus");
  const submitCheckDate = document.querySelector("#newsSubmitCheckDate");
  const filterButtons = [...document.querySelectorAll("[data-news-filter]")];
  const originalFeed = feed.innerHTML;
  const originalStatus = status.textContent;
  const originalState = status.dataset.state;
  const originalCheckDate = submitCheckDate.textContent;
  const originalPressed = filterButtons.map((button) => button.getAttribute("aria-pressed"));

  try {
    const savedSnapshotResult = window.renderCpnsNews(window.CPNS_BKN_NEWS_SNAPSHOT);
    assert(savedSnapshotResult.kind === "snapshot" && savedSnapshotResult.count === 7, "The page should combine six BKN snapshot entries with one curated media report.");
    assert(status.dataset.state === "snapshot" && status.textContent.includes("21 Des"), "The saved snapshot should show when BKN and media sources were checked.");
    assert(document.querySelector("#newsSubmitCheckDate").textContent.includes("14 Desember"), "The application figures should retain the date of the underlying BKN data.");
    assert([...feed.querySelectorAll(".news-card a")].every((link) => ["www.bkn.go.id", "www.cnnindonesia.com"].includes(link.hostname)), "Every item should link to its source's approved official or media host.");
    const mediaCard = [...feed.querySelectorAll(".news-card")].find((card) => card.querySelector(".news-verification").textContent.startsWith("CNN Indonesia"));
    assert(mediaCard && mediaCard.querySelector("time").dateTime === "2026-12-15", "The dated CNN report should display its publication date and source.");
    assert(mediaCard.textContent.includes("736.506") && mediaCard.textContent.includes("bukan jumlah terkini"), "The reported submission figure should be visibly caveated as historical.");
    assert(document.querySelector('nav a[href="#kabar"]').textContent === "News", "The top navigation should expose the News link.");

    window.selectCpnsNewsFilter("media");
    assert(feed.querySelectorAll(".news-card").length === 1 && feed.textContent.includes("CNN Indonesia"), "The media filter should show only the curated media item.");
    window.selectCpnsNewsFilter("social");
    const socialItemCount = feed.querySelectorAll(".news-card").length;
    assert(socialItemCount > 0 && feed.textContent.includes("Isu media sosial"), "The social filter should show BKN clarifications about circulating claims.");
    assert(feed.textContent.includes("Klarifikasi resmi BKN"), "Social-media issues should visibly carry the official verification status.");
    window.selectCpnsNewsFilter("official");
    assert(feed.querySelectorAll(".news-card").length === savedSnapshotResult.count - 1 - socialItemCount, "The official filter should exclude media and social-issue classifications.");
    window.selectCpnsNewsFilter("all");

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
        {
          date: "2026-12-19T09:00:00",
          link: "https://evil.example/berita",
          title: "Media palsu",
          excerpt: "Tautan luar yang tidak diizinkan.",
          sourceType: "media",
        },
      ],
    });

    assert(snapshotResult.kind === "snapshot" && snapshotResult.count === 2, "A dated snapshot should reject unapproved domains and retain the curated report.");
    assert(feed.querySelector(".news-card h4").textContent === "Pendaftaran CPNS 2026", "Snapshot titles should be rendered as text, not markup.");
    assert(!feed.querySelector("img"), "Untrusted feed HTML must not be injected into the page.");
    assert([...feed.querySelectorAll(".news-card a")].every((link) => ["www.bkn.go.id", "www.cnnindonesia.com"].includes(link.hostname)), "Every displayed article should use an approved source domain.");
    assert(status.dataset.state === "snapshot" && status.textContent.includes("21 Des"), "The snapshot state should show when its source was checked.");

    const fallbackResult = window.renderCpnsNews({
      checked_at: "invalid date",
      items: [],
    });
    assert(fallbackResult.kind === "fallback", "A missing or invalid snapshot date should use the static fallback.");
    assert(feed.querySelectorAll(".news-card").length === 3, "Fallback mode should render official references and the dated media item.");
    assert(status.dataset.state === "fallback" && status.textContent.includes("belum tersedia"), "Fallback mode should clearly identify the missing snapshot.");
    assert([...feed.querySelectorAll(".news-card a")].every((link) => ["www.bkn.go.id", "www.cnnindonesia.com"].includes(link.hostname)), "Fallback cards should retain approved source links.");

    const submitNotice = document.querySelector(".news-report-status").textContent;
    assert(submitNotice.includes("736.506") && submitNotice.includes("bukan total terkini"), "The submission count should be attributed and clearly labeled as historical.");
    assert(document.querySelector(".news-fact").textContent.includes("154.052"), "The dated BKN staffing figure should remain visible as a source-reported fact.");
    assert(new URL(document.querySelector(".news-report-source a").href).hostname === "www.bkn.go.id", "The dated staffing figures should link directly to their BKN report.");
    assert(document.querySelector(".news-social-note").textContent.includes("@bkngoid") && document.querySelector(".news-social-note").textContent.includes("@bkngoidofficial"), "The social-channel links should name the BKN profiles and explain their provenance.");
    assert(document.querySelector(".news-feed-source").textContent.includes("bukan kutipan satu unggahan"), "The page should not imply that an official issue summary is a specific social post.");
    return { savedItems: savedSnapshotResult.count, mediaFilter: 1, socialFilter: socialItemCount, renderedItems: snapshotResult.count, fallbackItems: fallbackResult.count };
  } finally {
    feed.innerHTML = originalFeed;
    status.textContent = originalStatus;
    submitCheckDate.textContent = originalCheckDate;
    filterButtons.forEach((button, index) => button.setAttribute("aria-pressed", originalPressed[index]));
    if (originalState) status.dataset.state = originalState;
    else delete status.dataset.state;
  }
};
