(function () {
  const feed = document.querySelector("#newsFeed");
  const feedStatus = document.querySelector("#newsFeedStatus");
  const submitCheckDate = document.querySelector("#newsSubmitCheckDate");
  const fallbackNews = [
    {
      date: "2026-12-15T20:24:44",
      link: "https://www.bkn.go.id/bkn-tegaskan-tidak-ada-bimbel-cpns-yang-terkait-dengan-bkn-jangan-percaya-janji-kelulusan/",
      title: "BKN tegaskan: tidak ada bimbel CPNS yang terkait dengan BKN",
      excerpt: "BKN mengingatkan pelamar agar waspada terhadap pihak yang mengaku berafiliasi, menjanjikan kelulusan, atau menawarkan bocoran. Jaga data pribadi dan kredensial SSCASN.",
    },
    {
      date: "2026-11-25T17:06:00",
      link: "https://www.bkn.go.id/dimulai-27-november-bkn-siapkan-proses-pendaftaran-casn-2026-2027-yang-lebih-sederhana-mudah-dan-transparan/",
      title: "BKN siapkan proses pendaftaran CASN 2026–2027",
      excerpt: "BKN melaporkan kebutuhan ASN, penyederhanaan dokumen, dan rencana tahapan seleksi. Jadwal SKD/SKB Januari–Maret 2027 pada berita tersebut adalah rencana, bukan jadwal sesi final.",
    },
  ];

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

  function getNewsType(title) {
    if (/waspada|hoaks|bimbel|janji|bocoran|penipuan/i.test(title)) return "Imbauan";
    if (/jadwal|skd|skb/i.test(title)) return "Jadwal";
    return "Pendaftaran";
  }

  function renderNews(items, state) {
    feed.replaceChildren();
    if (!items.length) {
      const empty = document.createElement("p");
      empty.className = "news-feed-empty";
      empty.textContent = "Belum ada kabar CPNS 2026 yang cocok pada hasil feed ini. Lihat semua berita BKN.";
      feed.appendChild(empty);
    }

    items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "news-card";
      const metadata = document.createElement("div");
      metadata.className = "news-card-meta";
      const type = document.createElement("span");
      type.className = "news-type";
      type.textContent = getNewsType(item.title);
      const date = document.createElement("time");
      date.dateTime = String(item.date || "").slice(0, 10);
      date.textContent = formatDate(item.date);
      metadata.append(type, date);
      const title = document.createElement("h4");
      title.textContent = item.title;
      const excerpt = document.createElement("p");
      excerpt.textContent = item.excerpt.length > 260 ? `${item.excerpt.slice(0, 257).trimEnd()}…` : item.excerpt;
      const link = document.createElement("a");
      link.href = item.link;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Baca sumber BKN";
      link.setAttribute("aria-label", `Baca sumber BKN: ${item.title}`);
      card.append(metadata, title, excerpt, link);
      feed.appendChild(card);
    });

    feedStatus.dataset.state = state.kind;
    feedStatus.textContent = state.label;
  }

  function normalizeItem(item) {
    if (!item || typeof item !== "object") return null;
    const title = plainText(item.title);
    const excerpt = plainText(item.excerpt);
    let url;
    try {
      url = new URL(item.link);
    } catch {
      return null;
    }
    if (url.protocol !== "https:" || url.hostname !== "www.bkn.go.id") return null;
    if (!title || !String(item.date || "").startsWith("2026-")) return null;
    return { title, excerpt, date: item.date, link: url.href };
  }

  function formatCheckedAt(value) {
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
    const items = snapshot && Array.isArray(snapshot.items)
      ? snapshot.items.map(normalizeItem).filter(Boolean).slice(0, 6)
      : [];
    if (checkedAt && items.length) {
      submitCheckDate.textContent = `Pemeriksaan sumber publik terakhir: ${checkedAt}.`;
      renderNews(items, {
        kind: "snapshot",
        label: `Snapshot BKN diperiksa ${checkedAt}; bukan feed real-time.`,
      });
      return { kind: "snapshot", count: items.length };
    }

    submitCheckDate.textContent = "Tanggal pemeriksaan feed tidak tersedia; gunakan tautan SSCASN untuk informasi terkini.";
    renderNews(fallbackNews, {
      kind: "fallback",
      label: "Snapshot berita belum tersedia atau tanggalnya tidak valid; menampilkan rujukan BKN tersimpan.",
    });
    return { kind: "fallback", count: fallbackNews.length };
  }

  window.renderCpnsNews = renderCpnsNews;
  renderCpnsNews(window.CPNS_BKN_NEWS_SNAPSHOT);
})();
