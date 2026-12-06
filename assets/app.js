(function () {
  "use strict";
  const cfg = window.SITE_CONFIG;
  const LANGS = window.SITE_LANG || {};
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

  // ---- Helpers ----
  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const get = (obj, path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), obj);
  const fill = (tpl, vars) => String(tpl ?? "").replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ""));
  const fileName = (url) => decodeURIComponent(String(url).split("/").pop().split("?")[0]);
  const extOf = (url) => fileName(url).split(".").pop();
  // `code` → <code>code</code> (after escaping)
  const rich = (t) => esc(t).replace(/`([^`]+)`/g, "<code>$1</code>");
  // "1.0 GB" → "1,0 GB" in languages that use a decimal comma
  const num = (s, locale) => {
    const sep = (1.5).toLocaleString(locale).charAt(1);
    return String(s).replace(/(\d)\.(\d)/g, `$1${sep}$2`);
  };

  // ---- Language choice: ?lang= → saved choice → browser languages → first configured ----
  const available = (cfg.languages || Object.keys(LANGS)).filter((l) => LANGS[l]);
  function pickLanguage() {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (fromUrl && available.includes(fromUrl)) return fromUrl;
    try {
      const saved = localStorage.getItem("lang");
      if (saved && available.includes(saved)) return saved;
    } catch (_) { /* storage unavailable */ }
    for (const l of navigator.languages || [navigator.language || ""]) {
      const code = String(l).toLowerCase().split("-")[0];
      if (available.includes(code)) return code;
    }
    return available[0];
  }

  // ---- Platform detection ----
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
        } catch (_) { /* no access — assume x64 */ }
      }
      return arm ? "win-arm64" : "win-x64";
    }
    return os; // "macos", "linux" or null
  }

  let lang = pickLanguage();
  let detected = null; // id of the download matching the visitor's system

  // ---- Rendering ----
  function render() {
    const L = LANGS[lang];
    const t = (path) => get(L, path) ?? get(LANGS[available[0]], path) ?? "";
    const ui = (key, vars) => fill(t("ui." + key), vars || {});
    const dl = (d) => ({ ...(get(LANGS[available[0]], "downloads." + d.id) || {}), ...(L.downloads[d.id] || {}) });

    document.documentElement.lang = lang;
    document.title = ui("pageTitle", { name: t("app.name") });

    // Simple text bindings
    document.querySelectorAll("[data-t]").forEach((el) => (el.textContent = t(el.dataset.t)));
    document.querySelectorAll("[data-icon]").forEach((el) => (el.innerHTML = ICONS[el.dataset.icon] || ""));

    // Language switcher
    const sw = $("lang-switch");
    sw.setAttribute("aria-label", ui("language"));
    sw.innerHTML = available
      .map((l) => `<button type="button" data-lang="${esc(l)}" lang="${esc(l)}" title="${esc(LANGS[l].label)}"
        aria-pressed="${l === lang}">${esc(LANGS[l].short || l.toUpperCase())}</button>`)
      .join("");

    // Version, dates, facts, footer
    $("version-label").textContent = ui("version", { v: cfg.version });
    $("release-date").textContent = cfg.releaseDate
      ? " · " + new Date(cfg.releaseDate + "T00:00:00").toLocaleDateString(L.locale, { day: "numeric", month: "long", year: "numeric" })
      : "";
    $("fact-author").textContent = cfg.author || "";
    $("fact-author").closest(".fact").hidden = !cfg.author;
    $("fact-version").textContent = cfg.version;
    for (const [key, ids] of [["repoUrl", ["fact-repo", "footer-repo"]], ["issuesUrl", ["fact-issues", "footer-issues"]]]) {
      ids.forEach((id) => ($(id).hidden = !cfg[key]));
      if (cfg[key]) {
        $(key === "repoUrl" ? "repo-link" : "issues-link").href = cfg[key];
        $(ids[1]).href = cfg[key];
      }
    }
    $("year").textContent = new Date().getFullYear();
    $("footer-author").textContent = cfg.author || "";
    $("footer-contact").innerHTML = cfg.contactEmail
      ? `${esc(ui("contact"))}: <a href="mailto:${esc(cfg.contactEmail)}">${esc(cfg.contactEmail)}</a>`
      : "";

    // Download cards
    ["windows", "macos", "linux"].forEach((os) => {
      const box = document.querySelector(`[data-cards="${os}"]`);
      const items = cfg.downloads.filter((d) => d.os === os);
      box.closest(".os-group").hidden = !items.length;
      box.innerHTML = items
        .map((d) => {
          const tx = dl(d);
          const rec = d.id === recommendedId() && !!d.file;
          const meta = [d.size && `${esc(ui("size"))}: ${esc(num(d.size, L.locale))}`, d.sha256 && `SHA-256: ${esc(d.sha256)}`]
            .filter(Boolean)
            .join("<br>");
          const action = d.file
            ? `<a class="dl" href="${esc(d.file)}" download>${ICONS.download}${esc(ui("download"))} <span class="ext">.${esc(extOf(d.file))}</span></a>`
            : `<span class="soon-tag">${esc(ui("soon"))}</span>`;
          const extras = (d.extras || [])
            .map((x) => {
              const xt = get(L, "extras." + x.id) || get(LANGS[available[0]], "extras." + x.id) || {};
              const ext = esc(extOf(x.file || ""));
              const on = x.enabled && x.file;
              const xmeta = [x.size && `${esc(ui("size"))}: ${esc(num(x.size, L.locale))}`, x.sha256 && `SHA-256: ${esc(x.sha256)}`].filter(Boolean).join("<br>");
              const btn = on
                ? `<a class="dl dl-extra" href="${esc(x.file)}" download>${ICONS.download}<span>${esc(xt.label)} .${ext}</span></a>`
                : `<span class="dl dl-extra disabled" aria-disabled="true" title="${esc(ui("notAvailable"))}">${ICONS.download}<span>${esc(xt.label)} .${ext} · ${esc(ui("soon").toLowerCase())}</span></span>`;
              return `<div class="extra">${btn}${xt.note ? `<p class="extra-note">${esc(xt.note)}</p>` : ""}${on && xmeta ? `<div class="meta">${xmeta}</div>` : ""}</div>`;
            })
            .join("");
          return `
          <article class="card${rec ? " recommended" : ""}${d.file ? "" : " soon"}" id="dl-${esc(d.id)}">
            ${rec ? `<span class="badge">${esc(ui("recommended"))}</span>` : ""}
            <h4>${esc(tx.title)}</h4>
            <p>${esc(tx.subtitle)}</p>
            ${meta ? `<div class="meta">${meta}</div>` : ""}
            ${action}
            ${extras}
          </article>`;
        })
        .join("");
    });
    const note = $("downloads-note");
    note.textContent = t("downloadsNote");
    note.hidden = !t("downloadsNote");

    // Main download button
    const btn = $("primary-download");
    const d = cfg.downloads.find((x) => x.id === recommendedId());
    btn.removeAttribute("download");
    btn.href = "#download";
    if (!d) {
      $("primary-icon").innerHTML = ICONS.download;
      $("primary-label").textContent = ui("primaryDefault");
      $("primary-sub").textContent = ui("primaryDefaultSub");
    } else {
      const tx = dl(d);
      $("primary-icon").innerHTML = ICONS[d.os] || ICONS.download;
      if (d.file) {
        btn.href = d.file;
        btn.setAttribute("download", "");
        $("primary-label").textContent = ui("primaryFor", { title: tx.title });
        $("primary-sub").textContent = ui("primarySub", { v: cfg.version, file: fileName(d.file) });
      } else {
        $("primary-label").textContent = `${tx.title}: ${tx.subtitle}`;
        $("primary-sub").textContent = ui("primarySoonSub");
      }
    }

    // Features
    $("features").innerHTML = (L.features || [])
      .map((f) => `<div class="feature"><div class="f-icon">${esc(f.icon)}</div><h4>${esc(f.title)}</h4><p>${esc(f.text)}</p></div>`)
      .join("");

    // Documentation (falls back to another language's file when needed)
    const docFile = (doc) => {
      const f = doc.files || {};
      if (f[lang]) return { file: f[lang], foreign: false };
      if (f["*"]) return { file: f["*"], foreign: false };
      const fb = f[cfg.docsFallbackLanguage] || Object.values(f)[0];
      return { file: fb, foreign: true };
    };
    const docs = cfg.docs || [];
    $("docs-block").hidden = !docs.length;
    $("docs").innerHTML = docs
      .map((doc) => {
        const dt = get(L, "docs." + doc.id) || {};
        const { file, foreign } = docFile(doc);
        const langNote = foreign && ui("docLanguageNote") ? ` <span class="doc-lang">(${esc(ui("docLanguageNote"))})</span>` : "";
        return `<div class="doc">
          <div class="doc-icon">${ICONS.doc}</div>
          <div class="doc-body"><h4>${esc(dt.title || fileName(file))}${langNote}</h4><p>${esc(dt.text)}</p>
            <div class="doc-actions">
              <a class="dl" href="${esc(file)}" download>${ICONS.download}${esc(ui("download"))}</a>
            </div></div></div>`;
      })
      .join("");

    // Example commands
    const cmds = L.commands || [];
    $("commands").hidden = !cmds.length;
    document.querySelector('nav a[href="#commands"]').hidden = !cmds.length;
    $("commands-intro").textContent = t("commandsIntro");
    const wake = L.wakeWord ? `<span class="wake">${esc(L.wakeWord)},</span> ` : "";
    const [qo, qc] = { pl: ["„", "”"], de: ["„", "“"], fr: ["« ", " »"] }[lang] || ["“", "”"];
    $("command-list").innerHTML = cmds
      .map(
        (g) => `<div class="cmd-group"><h4>${esc(g.group)}</h4>
          <ul>${(g.items || []).map((c) => `<li>${qo}${wake}${esc(c)}${qc}</li>`).join("")}</ul>
          ${g.note ? `<p class="note">${esc(g.note)}</p>` : ""}</div>`
      )
      .join("");
    const cdoc = docs.find((x) => x.id === cfg.commandsDoc);
    if (cdoc) {
      const { file } = docFile(cdoc);
      $("commands-more").innerHTML = fill(esc(ui("commandsMore")), {
        link: `<a href="${esc(file)}" download>${esc(ui("commandsMoreLink", { file: fileName(file) }))}</a>`,
      });
    }
    $("commands-more").hidden = !cdoc;

    // Requirements
    $("requirement-list").innerHTML = (L.requirements || [])
      .map((r) => `<li><strong>${esc(r.os)}</strong><span>${esc(r.text)}</span></li>`)
      .join("");

    // Changelog (groups from changelogOpen onwards are folded under "Older versions")
    const log = L.changelog || [];
    $("changelog").hidden = !log.length;
    $("nav-changelog").hidden = !log.length;
    const group = (g) => `<div class="release"><h4>${esc(g.group)}</h4><ul>${(g.versions || [])
      .map((x) => `<li><span class="ver">${esc(x.v)}</span><span>${rich(x.text)}</span></li>`)
      .join("")}</ul></div>`;
    const open = L.changelogOpen ?? log.length;
    const older = log.slice(open);
    $("changelog-list").innerHTML =
      (L.changelogIntro ? `<p class="section-lead">${esc(L.changelogIntro)}</p>` : "") +
      log.slice(0, open).map(group).join("") +
      (older.length
        ? `<details class="older"><summary>${esc(ui("olderVersions", { list: older.map((g) => g.group).join(", ") }))}</summary>${older.map(group).join("")}</details>`
        : "");
  }

  // While the recommended version has no file yet, recommend its fallback (e.g. Portable)
  function recommendedId() {
    const d = cfg.downloads.find((x) => x.id === detected);
    if (d && !d.file && d.fallback) return d.fallback;
    return detected;
  }

  // ---- Events ----
  $("lang-switch").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-lang]");
    if (!b || b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    try { localStorage.setItem("lang", lang); } catch (_) { /* storage unavailable */ }
    const url = new URL(location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
    render();
  });

  render();
  detect().then((id) => {
    detected = id;
    if (id) render();
  });
})();
