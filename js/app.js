(() => {
  const CFG = window.SITE_CONFIG || {};
  const FOLDER_TO_CATEGORY = CFG.categories || {
    "dark-art": "Dark Art",
    "logo": "Logo",
    "graphic": "Graphic Design",
    "animation": "Visual Animation"
  };

  let works = [];
  let activeCategory = "All";
  let searchQuery = "";
  let selectedWork = null;

  const $ = (id) => document.getElementById(id);
  const isVideo = (p) => /\.(mp4|webm|mov)$/i.test(p);
  const humanize = (p) => p.split("/").pop().replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  const detectCategory = (p) => FOLDER_TO_CATEGORY[p.split("/")[1]] || "Dark Art";

  function applyBrandingAndBackgrounds() {
    const assets = CFG.assets || {};
    const root = document.documentElement;
    if (assets.pageBackground) root.style.setProperty("--page-bg-img", `url("../${assets.pageBackground}")`);
    if (assets.sidebarBackground) root.style.setProperty("--sidebar-bg-img", `url("../${assets.sidebarBackground}")`);
    if (assets.heroBackground) root.style.setProperty("--hero-bg-img", `url("../${assets.heroBackground}")`);
    if (assets.overlayGrain) root.style.setProperty("--grain-img", `url("../${assets.overlayGrain}")`);

    const bindOptionalImg = (imgId, boxId, src) => {
      const img = $(imgId), box = $(boxId);
      if (!img || !box || !src) return;
      img.onload = () => box.classList.add("has-img");
      img.onerror = () => box.classList.remove("has-img");
      img.src = src;
    };
    bindOptionalImg("emblemLogoImg", "brandEmblem", assets.emblemLogo);
    bindOptionalImg("heroLogoImg", "heroCrest", assets.heroLogo);

    const services = (CFG.booking && CFG.booking.services) || [];
    const sel = $("bookingService");
    const tl = $("servicesTimeline");
    if (sel && services.length) {
      sel.innerHTML = services.map((s) => `<option value="${s.value}">${s.label}</option>`).join("");
    }
    if (tl && services.length) {
      tl.innerHTML = services.map((s) => `
        <div class="tl-item">
          <div class="tl-dot">${s.step}</div>
          <div class="tl-head"><h3>${s.label}</h3><button class="btn crimson" data-book="${s.value}" type="button">Pesan</button></div>
          <p>${s.desc}</p>
        </div>
      `).join("");
      tl.querySelectorAll("[data-book]").forEach((b) => b.addEventListener("click", () => openBooking(b.dataset.book)));
    }
  }

  async function loadManifest() {
    const ts = Date.now();
    let manifest = null, captions = {}, source = "manifest.json";
    try { const r = await fetch(`assets/manifest.json?t=${ts}`, { cache: "no-store" }); if (r.ok) manifest = await r.json(); } catch (_) {}
    if (!manifest) { try { const r = await fetch(`scan-assets.php?t=${ts}`, { cache: "no-store" }); if (r.ok) { manifest = await r.json(); source = "scan-assets.php"; } } catch (_) {} }
    try { const r = await fetch(`assets/captions.json?t=${ts}`, { cache: "no-store" }); if (r.ok) captions = await r.json(); } catch (_) {}

    if (!manifest || !Array.isArray(manifest.files) || manifest.files.length === 0) {
      works = [];
      $("syncStatus").textContent = "Manifest kosong — upload karya ke assets/* lalu perbarui assets/manifest.json.";
      renderHeroPanels();
      renderGrid();
      return;
    }

    const metaMap = { ...(manifest.meta || {}), ...(manifest.items || {}), ...(captions || {}) };
    works = manifest.files.map((path, i) => {
      const m = metaMap[path] || {};
      return {
        id: i,
        path,
        category: detectCategory(path),
        title: m.title || humanize(path),
        date: m.date || "Desember 2026",
        badge: m.badge || (isVideo(path) ? "MOTION" : "300 DPI"),
        tags: Array.isArray(m.tags) ? m.tags : [],
        description: m.description || `Karya arsip pada ${path}.`
      };
    });

    $("syncStatus").textContent = `Auto-Sync aktif dari ${source} (${works.length} karya).`;
    renderHeroPanels();
    renderGrid();
  }

  function renderHeroPanels() {
    for (let i = 0; i < 4; i++) {
      const el = $(`heroPanel${i}`), w = works[i % Math.max(works.length, 1)];
      if (!w) { el.innerHTML = ""; continue; }
      el.innerHTML = isVideo(w.path)
        ? `<video src="${w.path}" muted loop autoplay playsinline></video>`
        : `<img src="${w.path}" alt="${w.title}" />`;
    }
  }

  function renderGrid() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = works.filter((w) => (activeCategory === "All" || w.category === activeCategory) && (!q || `${w.title} ${w.category} ${w.description} ${w.tags.join(" ")}`.toLowerCase().includes(q)));
    const grid = $("workGrid");
    if (!filtered.length) {
      grid.innerHTML = `<div class="panel" style="grid-column:1/-1;">Belum ada karya untuk filter ini.</div>`;
      return;
    }
    grid.innerHTML = filtered.map((w, idx) => `
      <article class="work-card" data-idx="${idx}">
        ${isVideo(w.path) ? `<video src="${w.path}" muted loop autoplay playsinline></video>` : `<img src="${w.path}" alt="${w.title}" loading="lazy" />`}
        <div class="work-overlay">
          <span class="work-cat">${w.category}</span>
          <h3 class="work-title">${w.title}</h3>
          <div class="work-meta">${w.date}${w.badge ? ` • ${w.badge}` : ""}</div>
        </div>
      </article>
    `).join("");

    grid.querySelectorAll(".work-card").forEach((card) => card.addEventListener("click", () => {
      const w = filtered[Number(card.dataset.idx)];
      if (!w) return;
      selectedWork = w;
      $("wmTitle").textContent = w.title;
      $("wmMedia").innerHTML = isVideo(w.path)
        ? `<video src="${w.path}" controls autoplay loop style="width:100%;max-height:60vh;display:block;"></video>`
        : `<img src="${w.path}" alt="${w.title}" style="width:100%;max-height:60vh;object-fit:contain;display:block;" />`;
      $("wmMeta").textContent = `${w.category} • ${w.date}${w.tags.length ? " • " + w.tags.join(", ") : ""}`;
      $("wmDesc").textContent = w.description;
      $("workModal").classList.add("open");
    }));
  }

  function setCategory(cat) {
    activeCategory = cat;
    document.querySelectorAll("#sidebarCategories .nav-sub-btn").forEach((b) => b.classList.toggle("active", b.dataset.cat === cat));
    renderGrid();
    $("our-work").scrollIntoView({ behavior: "smooth" });
  }

  function openBooking(serviceName) {
    if (serviceName && $("bookingService")) $("bookingService").value = serviceName;
    $("bookingFeedback").textContent = "";
    $("bookingModal").classList.add("open");
  }

  document.querySelectorAll("#sidebarCategories .nav-sub-btn").forEach((b) => b.addEventListener("click", () => { setCategory(b.dataset.cat); $("sidebar").classList.remove("open"); }));
  document.querySelectorAll("[data-goto]").forEach((btn) => btn.addEventListener("click", () => { $(btn.dataset.goto)?.scrollIntoView({ behavior: "smooth" }); $("sidebar").classList.remove("open"); }));
  $("searchInput").addEventListener("input", (e) => { searchQuery = e.target.value; renderGrid(); });
  $("btnResetFilter").addEventListener("click", () => {
    activeCategory = "All"; searchQuery = ""; $("searchInput").value = "";
    document.querySelectorAll("#sidebarCategories .nav-sub-btn").forEach((b) => b.classList.toggle("active", b.dataset.cat === "All"));
    renderGrid();
  });
  $("btnRescan").addEventListener("click", loadManifest);
  $("btnCloseWorkModal").addEventListener("click", () => $("workModal").classList.remove("open"));
  $("wmBookThis").addEventListener("click", () => {
    const catMap = { "Dark Art": "Dark Art & Album Cover", "Logo": "Death Metal Logo & Emblem", "Graphic Design": "Poster & Merch Design", "Visual Animation": "Visual Animation & Canvas" };
    $("workModal").classList.remove("open");
    openBooking(catMap[selectedWork?.category] || "Dark Art & Album Cover");
  });
  ["btnOpenBookSide", "btnBookHero", "btnBookMobile", "btnBookSection"].forEach((id) => $(id)?.addEventListener("click", () => { $("sidebar").classList.remove("open"); openBooking(); }));
  $("btnCloseBookModal").addEventListener("click", () => $("bookingModal").classList.remove("open"));
  $("btnMenuMobile").addEventListener("click", () => $("sidebar").classList.toggle("open"));
  $("btnCopyBriefSide").addEventListener("click", (e) => {
    e.preventDefault();
    const tpl = (CFG.brand && CFG.brand.briefTemplate) || "Brief Commission:";
    navigator.clipboard.writeText(tpl).then(() => alert("Template brief disalin."));
  });

  $("bookingForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = Object.fromEntries(new FormData(e.target).entries());
    const emailTujuan = (CFG.booking && CFG.booking.emailTujuan) || "ganti-dengan-email-kamu@example.com";
    $("bookingFeedback").textContent = "Mengirim...";
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(emailTujuan)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("FormSubmit gagal");
      $("bookingFeedback").textContent = "Terkirim! Cek email untuk konfirmasi pertama kali.";
      e.target.reset();
    } catch (_) {
      window.location.href = `mailto:${emailTujuan}?subject=${encodeURIComponent(`Booking: ${payload.service} - ${payload.name}`)}&body=${encodeURIComponent(`Nama: ${payload.name}\nEmail: ${payload.email}\nLayanan: ${payload.service}\n\nBrief:\n${payload.brief}`)}`;
      $("bookingFeedback").textContent = "Membuka aplikasi email (fallback).";
    }
  });

  function tickClock() { $("clock").textContent = new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" }); }
  applyBrandingAndBackgrounds();
  tickClock();
  setInterval(tickClock, 60000);
  loadManifest();
})();
