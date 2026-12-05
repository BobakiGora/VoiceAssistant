(function () {
  "use strict";
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const ICONS = {
    windows:
      '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="8.5" height="8.5" rx="1"/><rect x="12.5" y="3" width="8.5" height="8.5" rx="1"/><rect x="3" y="12.5" width="8.5" height="8.5" rx="1"/><rect x="12.5" y="12.5" width="8.5" height="8.5" rx="1"/></svg>',
    macos:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
    linux:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M13 15h4"/></svg>',
    doc:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>',
    download:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
  };

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), cfg);
  const fileName = (url) => decodeURIComponent(String(url).split("/").pop().split("?")[0]);
  const fmtDate = (d) => {
    const dt = new Date(d + "T00:00:00");
    return isNaN(dt) ? d : dt.toLocaleDateString("pl-PL", { day: "numeric", month: "long", year: "numeric" });
  };

  // ---- Proste wiązania tekstu ----
  document.querySelectorAll("[data-bind]").forEach((el) => (el.textContent = get(el.dataset.bind) ?? ""));
  document.title = `${cfg.app.name} — pobierz`;
  if (cfg.app.releaseDate) document.getElementById("release-date").textContent = " · " + fmtDate(cfg.app.releaseDate);
  // Ukryj puste pola w sekcji „O projekcie”
  document.querySelectorAll(".fact").forEach((el) => {
    if (!el.querySelector("dd").textContent.trim()) el.remove();
  });
  const note = document.getElementById("downloads-note");
  if (cfg.downloadsNote) note.textContent = cfg.downloadsNote;
  else note.remove();
  document.getElementById("year").textContent = new Date().getFullYear();
  document.querySelectorAll("[data-icon]").forEach((el) => (el.innerHTML = ICONS[el.dataset.icon] || ""));

  if (cfg.app.repoUrl) document.getElementById("repo-link").href = cfg.app.repoUrl;
  else document.getElementById("fact-repo").remove();
  if (cfg.app.contactEmail) {
    document.getElementById("footer-contact").innerHTML =
      `Kontakt: <a href="mailto:${esc(cfg.app.contactEmail)}">${esc(cfg.app.contactEmail)}</a>`;
  }

  // ---- Karty pobierania ----
  function renderCards(recommendedId) {
    ["windows", "macos", "linux"].forEach((os) => {
      const box = document.querySelector(`[data-cards="${os}"]`);
      const items = cfg.downloads.filter((d) => d.os === os);
      if (!items.length) {
        box.closest(".os-group").remove();
        return;
      }
      box.innerHTML = items
        .map((d) => {
          const rec = d.id === recommendedId && !!d.file;
          const action = d.file
            ? `<a class="dl" href="${esc(d.file)}" download>${ICONS.download}Pobierz <span class="ext">.${esc(fileName(d.file).split(".").pop())}</span></a>`
            : `<span class="soon-tag">${esc(d.soonLabel || "Wkrótce")}</span>`;
          const meta = [d.size && `Rozmiar: ${esc(d.size)}`, d.sha256 && `SHA-256: ${esc(d.sha256)}`]
            .filter(Boolean)
            .join("<br>");
          const extras = (d.extras || [])
            .map((x) => {
              const ext = esc(fileName(x.file || "").split(".").pop());
              const xmeta = [x.size && `Rozmiar: ${esc(x.size)}`, x.sha256 && `SHA-256: ${esc(x.sha256)}`].filter(Boolean).join("<br>");
              const btn = x.enabled && x.file
                ? `<a class="dl dl-extra" href="${esc(x.file)}" download>${ICONS.download}${esc(x.label)} <span class="ext">.${ext}</span></a>`
                : `<span class="dl dl-extra disabled" aria-disabled="true" title="Plik jeszcze niedostępny">${ICONS.download}${esc(x.label)} <span class="ext">.${ext}</span> · wkrótce</span>`;
              return `<div class="extra">${btn}${x.note ? `<p class="extra-note">${esc(x.note)}</p>` : ""}${
                x.enabled && xmeta ? `<div class="meta">${xmeta}</div>` : ""}</div>`;
            })
            .join("");
          return `
          <article class="card${rec ? " recommended" : ""}${d.file ? "" : " soon"}" id="dl-${esc(d.id)}">
            ${rec ? '<span class="badge">Zalecane dla Ciebie</span>' : ""}
            <h4>${esc(d.title)}</h4>
            <p>${esc(d.subtitle)}</p>
            ${meta ? `<div class="meta">${meta}</div>` : ""}
            ${action}
            ${extras}
          </article>`;
        })
        .join("");
    });
  }

  // ---- Wykrywanie systemu ----
  async function detect() {
    const ua = navigator.userAgent || "";
    const uad = navigator.userAgentData;
    let os = null;
    let arm = false;

    const platform = (uad && uad.platform) || navigator.platform || "";
    if (/win/i.test(platform) || /Windows/i.test(ua)) os = "windows";
    else if (/mac/i.test(platform) || /Mac OS X/i.test(ua)) os = "macos";
    else if (/linux/i.test(platform) || /Linux/i.test(ua)) os = /Android/i.test(ua) ? null : "linux";

    if (os === "windows") {
      if (/ARM64|aarch64/i.test(ua)) arm = true;
      if (uad && uad.getHighEntropyValues) {
        try {
          const v = await uad.getHighEntropyValues(["architecture"]);
          if (v.architecture === "arm") arm = true;
        } catch (_) { /* brak dostępu — zostajemy przy x64 */ }
      }
    }

    if (os === "windows") return arm ? "win-arm64" : "win-x64";
    if (os === "macos") return "macos";
    if (os === "linux") return "linux";
    return null;
  }

  function setPrimary(id) {
    const d = cfg.downloads.find((x) => x.id === id);
    if (!d) return;
    const btn = document.getElementById("primary-download");
    if (!d.file) {
      // Wersja jeszcze niedostępna — przycisk prowadzi do listy wersji
      document.getElementById("primary-icon").innerHTML = ICONS[d.os] || ICONS.download;
      document.getElementById("primary-label").textContent = `${d.title}: ${d.soonLabel || d.subtitle}`;
      document.getElementById("primary-sub").textContent = "Zobacz wersje dla innych systemów";
      return;
    }
    btn.href = d.file;
    btn.setAttribute("download", "");
    document.getElementById("primary-icon").innerHTML = ICONS[d.os] || ICONS.download;
    document.getElementById("primary-label").textContent = `Pobierz dla ${d.title}`;
    document.getElementById("primary-sub").textContent = `Wersja ${cfg.app.version} · ${fileName(d.file)}`;
  }

  document.getElementById("primary-icon").innerHTML = ICONS.download;
  renderCards(null);
  detect().then((id) => {
    if (!id) return;
    // Gdy wykryta wersja nie jest jeszcze dostępna, poleć zamiennik (np. Portable)
    const det = cfg.downloads.find((x) => x.id === id);
    if (det && !det.file && det.fallback) id = det.fallback;
    renderCards(id);
    setPrimary(id);
  });

  // ---- Funkcje ----
  document.getElementById("features").innerHTML = (cfg.features || [])
    .map((f) => `<div class="feature"><div class="f-icon">${esc(f.icon)}</div><h4>${esc(f.title)}</h4><p>${esc(f.text)}</p></div>`)
    .join("");

  // ---- Przykładowe komendy ----
  const cmds = cfg.commands || [];
  if (!cmds.length) {
    document.getElementById("komendy").remove();
    document.querySelector('nav a[href="#komendy"]').remove();
  } else {
    document.getElementById("commands-intro").textContent = cfg.commandsIntro || "";
    const wake = cfg.wakeWord ? `<span class="wake">${esc(cfg.wakeWord)},</span> ` : "";
    document.getElementById("commands").innerHTML = cmds
      .map(
        (g) => `<div class="cmd-group"><h4>${esc(g.group)}</h4>
          <ul>${(g.items || []).map((c) => `<li>„${wake}${esc(c)}”</li>`).join("")}</ul>
          ${g.note ? `<p class="note">${esc(g.note)}</p>` : ""}</div>`
      )
      .join("");
  }

  // ---- Dokumentacja ----
  const docs = cfg.docs || [];
  if (!docs.length) document.getElementById("docs-block").remove();
  else
    document.getElementById("docs").innerHTML = docs
      .map(
        (d) => `<div class="doc">
          <div class="doc-icon">${ICONS.doc}</div>
          <div class="doc-body"><h4>${esc(d.title)}</h4><p>${esc(d.text)}</p>
            <div class="doc-actions">
              <a class="dl" href="${esc(d.file)}" download>${ICONS.download}Pobierz</a>
            </div></div></div>`
      )
      .join("");

  const more = document.getElementById("commands-more");
  if (more && cfg.commandsDocFile)
    more.innerHTML = `Pełna lista ponad 40 komend: <a href="${esc(cfg.commandsDocFile)}" download>pobierz ${esc(fileName(cfg.commandsDocFile))}</a>`;
  else if (more) more.remove();

  // ---- Wymagania ----
  document.getElementById("requirements").innerHTML = (cfg.requirements || [])
    .map((r) => `<li><strong>${esc(r.os)}</strong><span>${esc(r.text)}</span></li>`)
    .join("");

  // ---- Lista zmian ----
  const log = cfg.changelog || [];
  if (!log.length) {
    document.getElementById("zmiany").remove();
    document.getElementById("nav-changelog").remove();
  } else {
    // `kod` → <code>kod</code> (po escapowaniu)
    const rich = (t) => esc(t).replace(/`([^`]+)`/g, "<code>$1</code>");
    const group = (g) => `<div class="release"><h4>${esc(g.group)}</h4><ul>${(g.versions || [])
      .map((x) => `<li><span class="ver">${esc(x.v)}</span><span>${rich(x.text)}</span></li>`)
      .join("")}</ul></div>`;
    const open = cfg.changelogOpen ?? log.length;
    const intro = cfg.changelogIntro ? `<p class="section-lead">${esc(cfg.changelogIntro)}</p>` : "";
    const older = log.slice(open);
    document.getElementById("changelog").innerHTML =
      intro +
      log.slice(0, open).map(group).join("") +
      (older.length
        ? `<details class="older"><summary>Starsze wersje (${older.map((g) => esc(g.group)).join(", ")})</summary>${older.map(group).join("")}</details>`
        : "");
  }
})();
