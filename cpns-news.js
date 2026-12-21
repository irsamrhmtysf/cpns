(function () {
  const feed = document.querySelector("#newsFeed");
  const feedStatus = document.querySelector("#newsFeedStatus");
  const submitCheckDate = document.querySelector("#newsSubmitCheckDate");
  const filterButtons = [...document.querySelectorAll("[data-news-filter]")];
  const fallbackNews = [
    {
      date: "2026-12-15T20:24:44",
      link: "https://www.bkn.go.id/bkn-tegaskan-tidak-ada-bimbel-cpns-yang-terkait-dengan-bkn-jangan-percaya-janji-kelulusan/",
      title: "BKN tegaskan: tidak ada bimbel CPNS yang terkait dengan BKN",
      excerpt: "BKN mengingatkan pelamar agar waspada terhadap pihak yang mengaku berafiliasi, menjanjikan kelulusan, atau menawarkan bocoran. Jaga data pribadi dan kredensial SSCASN.",
      sourceType: "official",
    },
    {
      date: "2026-11-25T17:06:00",
      link: "https://www.bkn.go.id/dimulai-27-november-bkn-siapkan-proses-pendaftaran-casn-2026-2027-yang-lebih-sederhana-mudah-dan-transparan/",
      title: "BKN siapkan proses pendaftaran CASN 2026–2027",
      excerpt: "BKN melaporkan kebutuhan ASN, penyederhanaan dokumen, dan rencana tahapan seleksi. Jadwal SKD/SKB Januari–Maret 2027 pada berita tersebut adalah rencana, bukan jadwal sesi final.",
      sourceType: "official",
    },
  ];
  let visibleItems = [];
  let currentFilter = "all";

  function plainText(value) {
    const parsed = new DOMParser().parseFromString(String(value || ""), "text/html");
    return (parsed.body.textContent || "").replace(/\s+/g, " ").trim();
  }

  function formatDate(value) {
    const datePart = String(value || "").slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(datePart)) return "Tanggal sumber tidak tersedia";
    const date = new Date(`${datePart}T12:00:00Z`);
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Asia/Jakarta",
    }).format(date);
  }

  function getNewsType(item) {
    if (item.category === "social") return "Isu media sosial";
    if (item.sourceType === "media") return "Laporan media";
    const title = item.title;
    if (/waspada|hoaks|bimbel|janji|bocoran|penipuan/i.test(title)) return "Imbauan";
    if (/jadwal|skd|skb/i.test(title)) return "Jadwal";
    return "Pendaftaran";
  }

  function renderNewsCard(item) {
    const card = document.createElement("article");
    card.className = "news-card";
    const metadata = document.createElement("div");
    metadata.className = "news-card-meta";
    const type = document.createElement("span");
    type.className = "news-type";
    type.textContent = getNewsType(item);
    const date = document.createElement("time");
    date.dateTime = String(item.date || "").slice(0, 10);
    date.textContent = formatDate(item.date);
    metadata.append(type, date);
    const title = document.createElement("h4");
    title.textContent = item.title;
    const excerpt = document.createElement("p");
    excerpt.textContent = item.excerpt.length > 260 ? `${item.excerpt.slice(0, 257).trimEnd()}…` : item.excerpt;
    const source = document.createElement("p");
    source.className = "news-verification";
    source.textContent = `${item.source} · ${item.verification}`;
    const link = document.createElement("a");
    link.href = item.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = `Baca di ${item.source}`;
    link.setAttribute("aria-label", `Baca sumber ${item.source}: ${item.title}`);
    card.append(metadata, title, excerpt, source, link);
    return card;
  }

  function matchesFilter(item, filter) {
    if (filter === "all") return true;
    if (filter === "social") return item.category === "social";
    if (filter === "official") return item.sourceType === "official" && item.category !== "social";
    return item.sourceType === filter;
  }

  function renderFilteredNews() {
    feed.replaceChildren();
    const items = visibleItems.filter((item) => matchesFilter(item, currentFilter));
    if (!items.length) {
      const empty = document.createElement("p");
      empty.className = "news-feed-empty";
      empty.textContent = "Belum ada item terverifikasi untuk filter ini. Buka kanal sumber untuk melihat pembaruan terbaru.";
      feed.appendChild(empty);
    }

    items.forEach((item) => {
      feed.appendChild(renderNewsCard(item));
    });
  }

  function selectNewsFilter(filter) {
    if (!["all", "official", "media", "social"].includes(filter)) return;
    currentFilter = filter;
    filterButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.newsFilter === filter));
    });
    renderFilteredNews();
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => selectNewsFilter(button.dataset.newsFilter));
  });

  function renderNews(items, state) {
    visibleItems = items;
    selectNewsFilter(currentFilter);
    feedStatus.dataset.state = state.kind;
    feedStatus.textContent = state.label;
  }

  function normalizeItem(item, defaultSourceType = "official") {
    if (!item || typeof item !== "object") return null;
    const title = plainText(item.title);
    const excerpt = plainText(item.excerpt);
    const sourceType = item.sourceType || defaultSourceType;
    let url;
    try {
      url = new URL(item.link);
    } catch {
      return null;
    }
    const allowedHosts = new Map([
      ["official", ["www.bkn.go.id"]],
      ["media", ["www.cnnindonesia.com"]],
    ]);
    const hosts = allowedHosts.get(sourceType);
    if (!hosts || url.protocol !== "https:" || !hosts.includes(url.hostname)) return null;
    if (!title || !excerpt || !/^\d{4}-\d{2}-\d{2}/.test(String(item.date || ""))) return null;
    const category = item.category || (sourceType === "media"
      ? "media"
      : /waspada|hoaks|bimbel|janji|bocoran|penipuan/i.test(title) ? "social" : "official");
    if (!["official", "media", "social"].includes(category)) return null;
    return {
      title,
      excerpt,
      date: item.date,
      link: url.href,
      sourceType,
      category,
      source: sourceType === "media" ? "CNN Indonesia" : "BKN",
      verification: item.verification || (category === "social"
        ? "Klarifikasi resmi BKN"
        : sourceType === "media" ? "Laporan media bertanggal" : "Sumber resmi"),
    };
  }

  function formatCheckedAt(value) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(String(value || ""))) return formatDate(value);
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return null;
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Jakarta",
    }).format(date) + " WIB";
  }

  function renderCpnsNews(snapshot) {
    const checkedAt = snapshot && formatCheckedAt(snapshot.checked_at);
    const officialItems = snapshot && Array.isArray(snapshot.items)
      ? snapshot.items.map((item) => normalizeItem(item)).filter(Boolean).slice(0, 6)
      : [];
    const curatedSnapshot = window.CPNS_CURATED_NEWS;
    const curatedItems = curatedSnapshot && Array.isArray(curatedSnapshot.items)
      ? curatedSnapshot.items.map((item) => normalizeItem(item, "media")).filter(Boolean)
      : [];
    const items = [...officialItems, ...curatedItems];
    const curatedCheckedAt = curatedSnapshot && formatCheckedAt(curatedSnapshot.checked_at);
    submitCheckDate.textContent = "Laporan media mengutip data BKN per 14 Desember 2026 pukul 14.30 WIB; bukan angka real-time.";
    if (checkedAt && officialItems.length) {
      renderNews(items, {
        kind: "snapshot",
        label: `BKN diperiksa ${checkedAt}${curatedCheckedAt ? ` · kurasi media ${curatedCheckedAt}` : ""}; bukan feed real-time.`,
      });
      return { kind: "snapshot", count: items.length };
    }

    renderNews([...fallbackNews.map((item) => normalizeItem(item)).filter(Boolean), ...curatedItems], {
      kind: "fallback",
      label: `Snapshot BKN belum tersedia; ${curatedCheckedAt ? `kurasi media diperiksa ${curatedCheckedAt}` : "kurasi media tidak tersedia"}; rujukan tersimpan ditampilkan.`,
    });
    return { kind: "fallback", count: visibleItems.length };
  }

  window.selectCpnsNewsFilter = selectNewsFilter;
  window.renderCpnsNews = renderCpnsNews;
  renderCpnsNews(window.CPNS_BKN_NEWS_SNAPSHOT);
})();
