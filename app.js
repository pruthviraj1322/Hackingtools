(() => {
  "use strict";

  const DATA = window.HACKINGTOOL_CATALOG || { meta: {}, categories: [], tags: [], tools: [] };
  const STORAGE_FAVS = "ht_web_favs_v1";
  const STORAGE_NOTES = "ht_web_notes_v1";

  const state = {
    categoryId: "all",
    tag: null,
    search: "",
    hasUsage: false,
    hasInstall: false,
    onlyFavs: false,
    labTarget: "",
    favs: loadJson(STORAGE_FAVS, []),
    notes: loadJson(STORAGE_NOTES, []),
    activeTool: null,
  };

  // ---------- Helpers ----------
  function $(id) { return document.getElementById(id); }
  function tr(key, vars) { return window.HT_I18N ? window.HT_I18N.t(key, vars) : key; }
  function trCat(id, fallback) { return window.HT_I18N ? window.HT_I18N.catName(id, fallback) : fallback; }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  function escHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2100);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(tr("copiedToast"));
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(tr("copiedToast"));
    }
  }

  function substituteTarget(cmd) {
    const t = state.labTarget.trim();
    if (!t) return cmd;
    return cmd
      .replace(/<target>/gi, t)
      .replace(/<host>/gi, t)
      .replace(/<ip>/gi, t)
      .replace(/<domain>/gi, t)
      .replace(/\btarget\.com\b/gi, t)
      .replace(/\bexample\.com\b/gi, t)
      .replace(/(https?:\/\/)target(?=[/\s'"]|$)/gi, `$1${t}`);
  }

  // ---------- Navigation ----------
  function switchTab(tabName) {
    document.querySelectorAll(".nav-tab").forEach((b) => {
      const active = b.dataset.tab === tabName;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".view").forEach((v) => {
      v.classList.toggle("active", v.id === `view-${tabName}`);
    });
  }

  document.querySelectorAll(".nav-tab").forEach((b) => {
    b.addEventListener("click", () => switchTab(b.dataset.tab));
  });

  document.querySelectorAll("[data-jump]").forEach((b) => {
    b.addEventListener("click", () => switchTab(b.dataset.jump));
  });

  // ---------- Catalog ----------
  function renderMeta() {
    const m = DATA.meta;
    $("metaSummary").textContent = tr("metaSummary", {
      c: m.totalCategories || 0,
      t: m.totalTools || 0,
      g: m.totalTags || 0,
      u: m.withUsage || 0,
    });
    $("favCount").textContent = String(state.favs.length);
    $("notesCount").textContent = String(state.notes.length);
  }

  function renderCategories() {
    const wrap = $("categoryList");
    const items = [
      { id: "all", icon: "✦", name: tr("allCategories"), count: DATA.tools.length },
      ...DATA.categories.map((c) => ({ ...c, name: trCat(c.id, c.name) })),
    ];
    wrap.innerHTML = items.map((c) => `
      <button class="cat-item ${state.categoryId === c.id ? "active" : ""}" data-cat="${escHtml(c.id)}">
        <span class="cat-item-left">
          <span>${escHtml(c.icon)}</span>
          <span class="cat-name">${escHtml(c.name)}</span>
        </span>
        <span class="cat-count">${c.count}</span>
      </button>
    `).join("");

    wrap.querySelectorAll(".cat-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.categoryId = btn.dataset.cat;
        renderCategories();
        renderTools();
      });
    });
  }

  function renderTopTags() {
    const wrap = $("topTags");
    const top = DATA.tags.slice(0, 22);
    wrap.innerHTML = top.map((t) => `
      <button class="tag-pill ${state.tag === t.name ? "active" : ""}" data-tag="${escHtml(t.name)}">
        ${escHtml(t.name)} <span style="opacity:.55">${t.count}</span>
      </button>
    `).join("");

    wrap.querySelectorAll(".tag-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tag = state.tag === btn.dataset.tag ? null : btn.dataset.tag;
        renderTopTags();
        renderTools();
      });
    });
  }

  function getFilteredTools() {
    const q = state.search.trim().toLowerCase();
    return DATA.tools.filter((t) => {
      if (state.categoryId !== "all" && t.categoryId !== state.categoryId) return false;
      if (state.tag && !t.tags.includes(state.tag)) return false;
      if (state.hasUsage && (!t.usage || t.usage.length === 0)) return false;
      if (state.hasInstall && (!t.install || t.install.length === 0)) return false;
      if (state.onlyFavs && !state.favs.includes(t.id)) return false;
      if (q) {
        const hay = [
          t.title,
          t.category,
          t.description,
          (t.tags || []).join(" "),
          (t.install || []).join(" "),
          (t.usage || []).map((u) => u.join(" ")).join(" "),
        ].join(" ").toLowerCase();
        return q.split(/\s+/).every((part) => hay.includes(part));
      }
      return true;
    });
  }

  function renderActiveChips() {
    const chips = [];
    if (state.categoryId !== "all") {
      const cat = DATA.categories.find((c) => c.id === state.categoryId);
      if (cat) chips.push({ label: `${cat.icon} ${trCat(cat.id, cat.name)} ✕`, clear: () => { state.categoryId = "all"; } });
    }
    if (state.tag) chips.push({ label: `#${state.tag} ✕`, clear: () => { state.tag = null; } });
    if (state.hasUsage) chips.push({ label: tr("hasCheatsheetChip"), clear: () => { state.hasUsage = false; $("filterHasUsage").checked = false; } });
    if (state.hasInstall) chips.push({ label: tr("hasInstallChip"), clear: () => { state.hasInstall = false; $("filterHasInstall").checked = false; } });
    if (state.onlyFavs) chips.push({ label: tr("favoritesChip"), clear: () => { state.onlyFavs = false; $("filterFavorites").checked = false; } });

    const wrap = $("activeFilterChips");
    wrap.innerHTML = chips.map((c, i) => `<button class="filter-chip" data-ci="${i}">${escHtml(c.label)}</button>`).join("");
    wrap.querySelectorAll(".filter-chip").forEach((b) => {
      b.addEventListener("click", () => {
        chips[Number(b.dataset.ci)].clear();
        renderCategories();
        renderTopTags();
        renderTools();
      });
    });
  }

  function renderTools() {
    const list = getFilteredTools();
    $("resultsCount").textContent = tr("showingTools", { n: list.length, t: DATA.tools.length });
    renderActiveChips();

    const grid = $("toolGrid");
    const empty = $("emptyState");
    if (list.length === 0) {
      grid.innerHTML = "";
      empty.classList.remove("hidden");
      return;
    }
    empty.classList.add("hidden");

    grid.innerHTML = list.map((t) => {
      const isFav = state.favs.includes(t.id);
      const usageCount = (t.usage || []).length;
      const installCount = (t.install || []).length;
      const visibleTags = (t.tags || []).slice(0, 3);
      return `
        <article class="tool-card" data-tid="${t.id}">
          <div class="tool-card-top">
            <span class="tool-card-cat">${escHtml(t.categoryIcon)} ${escHtml(trCat(t.categoryId, t.category))}</span>
            <button class="fav-star ${isFav ? "active" : ""}" data-fav="${t.id}" title="Favorite">${isFav ? "★" : "☆"}</button>
          </div>
          <h3 class="tool-title">${escHtml(t.title)}</h3>
          <p class="tool-desc">${escHtml(t.description || tr("emptyCardDesc"))}</p>
          <div class="tool-card-foot">
            <div class="mini-badges">
              ${visibleTags.map((tg) => `<span class="mini-badge">${escHtml(tg)}</span>`).join("")}
            </div>
            <div class="mini-badges">
              ${usageCount ? `<span class="mini-badge cyan">${escHtml(tr("cmdsBadge", { n: usageCount }))}</span>` : ""}
              ${installCount ? `<span class="mini-badge green">${escHtml(tr("installBadge"))}</span>` : ""}
            </div>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll(".tool-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest(".fav-star")) return;
        const tool = DATA.tools.find((t) => t.id === Number(card.dataset.tid));
        if (tool) openToolModal(tool);
      });
    });

    grid.querySelectorAll(".fav-star").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleFavorite(Number(btn.dataset.fav));
      });
    });
  }

  function toggleFavorite(id) {
    const idx = state.favs.indexOf(id);
    if (idx === -1) state.favs.push(id);
    else state.favs.splice(idx, 1);
    saveJson(STORAGE_FAVS, state.favs);
    renderMeta();
    renderTools();
    if (state.activeTool && state.activeTool.id === id) {
      updateModalFavBtn(id);
    }
  }

  function updateModalFavBtn(id) {
    const isFav = state.favs.includes(id);
    $("modalFavBtn").textContent = isFav ? tr("modalFaved") : tr("modalFav");
  }

  function renderCmdItems(container, items) {
    container.innerHTML = items.map((item, idx) => `
      <div class="cmd-item">
        ${item.caption ? `<div class="cmd-caption">${escHtml(item.caption)}</div>` : ""}
        <div class="cmd-line">
          <code>${escHtml(item.cmd)}</code>
          <button class="btn-ghost" style="padding:4px 9px;font-size:11.5px" data-copy-idx="${idx}">${escHtml(tr("copy"))}</button>
        </div>
      </div>
    `).join("");
    container.querySelectorAll("[data-copy-idx]").forEach((btn) => {
      btn.addEventListener("click", () => copyText(items[Number(btn.dataset.copyIdx)].cmd));
    });
  }

  function openToolModal(tool) {
    state.activeTool = tool;
    $("modalCategory").textContent = `${tool.categoryIcon} ${trCat(tool.categoryId, tool.category)}`;
    $("modalTitle").textContent = tool.title;
    $("modalDesc").textContent = tool.description || tr("modalNoDesc");
    updateModalFavBtn(tool.id);

    $("modalTags").innerHTML = (tool.tags || []).map((tg) =>
      `<button class="tag-pill" data-mtag="${escHtml(tg)}">#${escHtml(tg)}</button>`
    ).join("");
    $("modalTags").querySelectorAll("[data-mtag]").forEach((b) => {
      b.addEventListener("click", () => {
        state.tag = b.dataset.mtag;
        closeToolModal();
        switchTab("catalog");
        renderTopTags();
        renderTools();
      });
    });

    const linksWrap = $("modalLinks");
    linksWrap.innerHTML = tool.url && /^https?:\/\//i.test(tool.url)
      ? `<a href="${escHtml(tool.url)}" target="_blank" rel="noopener noreferrer">${escHtml(tr("modalOfficial"))}</a>`
      : "";

    const installSec = $("modalInstallSection");
    if (tool.install && tool.install.length) {
      installSec.classList.remove("hidden");
      renderCmdItems($("modalInstallList"), tool.install.map((c) => ({ cmd: c })));
    } else {
      installSec.classList.add("hidden");
    }

    const runSec = $("modalRunSection");
    if (tool.run && tool.run.length) {
      runSec.classList.remove("hidden");
      renderCmdItems($("modalRunList"), tool.run.map((c) => ({ cmd: substituteTarget(c) })));
    } else {
      runSec.classList.add("hidden");
    }

    const usageSec = $("modalUsageSection");
    if (tool.usage && tool.usage.length) {
      usageSec.classList.remove("hidden");
      $("modalTargetHint").textContent = state.labTarget.trim()
        ? tr("modalTargetApplied", { t: state.labTarget.trim() })
        : tr("modalTargetHint");
      renderCmdItems(
        $("modalUsageList"),
        tool.usage.map(([cap, cmd]) => ({ caption: cap, cmd: substituteTarget(cmd) }))
      );
    } else {
      usageSec.classList.add("hidden");
    }

    const notesSec = $("modalNotesSection");
    if (tool.labSafeNotes) {
      notesSec.classList.remove("hidden");
      $("modalLabNotes").textContent = tool.labSafeNotes;
    } else {
      notesSec.classList.add("hidden");
    }

    $("toolModal").classList.remove("hidden");
  }

  function closeToolModal() {
    $("toolModal").classList.add("hidden");
    state.activeTool = null;
  }

  $("modalCloseBtn").addEventListener("click", closeToolModal);
  $("modalBackdrop").addEventListener("click", closeToolModal);
  $("modalFavBtn").addEventListener("click", () => {
    if (state.activeTool) toggleFavorite(state.activeTool.id);
  });

  $("searchInput").addEventListener("input", (e) => {
    state.search = e.target.value;
    $("clearSearchBtn").classList.toggle("hidden", !state.search);
    renderTools();
  });
  $("clearSearchBtn").addEventListener("click", () => {
    state.search = "";
    $("searchInput").value = "";
    $("clearSearchBtn").classList.add("hidden");
    renderTools();
  });
  $("globalTargetInput").addEventListener("input", (e) => {
    state.labTarget = e.target.value;
  });
  $("filterHasUsage").addEventListener("change", (e) => { state.hasUsage = e.target.checked; renderTools(); });
  $("filterHasInstall").addEventListener("change", (e) => { state.hasInstall = e.target.checked; renderTools(); });
  $("filterFavorites").addEventListener("change", (e) => { state.onlyFavs = e.target.checked; renderTools(); });
  $("resetFiltersBtn").addEventListener("click", () => {
    state.categoryId = "all";
    state.tag = null;
    state.search = "";
    state.hasUsage = false;
    state.hasInstall = false;
    state.onlyFavs = false;
    $("searchInput").value = "";
    $("clearSearchBtn").classList.add("hidden");
    $("filterHasUsage").checked = false;
    $("filterHasInstall").checked = false;
    $("filterFavorites").checked = false;
    renderCategories();
    renderTopTags();
    renderTools();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeToolModal();
    if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
      e.preventDefault();
      switchTab("catalog");
      $("searchInput").focus();
    }
  });

  // ---------- Recommender ----------
  const SYNONYMS = {
    subdomain: ["subdomain-enum", "dns", "recon"],
    subdomains: ["subdomain-enum", "dns", "recon"],
    dns: ["dns", "subdomain-enum", "lookup"],
    port: ["port-scan", "scanner", "network"],
    ports: ["port-scan", "scanner", "network"],
    scan: ["scanner", "port-scan", "vuln-scan"],
    wifi: ["wireless", "sniffing", "mitm"],
    wireless: ["wireless", "sniffing"],
    hash: ["hash-crack", "password-attack"],
    hashes: ["hash-crack", "password-attack"],
    crack: ["hash-crack", "password-attack", "bruteforce"],
    password: ["password-attack", "wordlist", "credentials"],
    wordlist: ["wordlist", "bruteforce"],
    pcap: ["pcap", "forensics", "sniffing"],
    forensic: ["forensics", "memory", "pcap"],
    forensics: ["forensics", "memory", "pcap"],
    secret: ["git-secrets", "credentials"],
    secrets: ["git-secrets", "credentials"],
    git: ["git-secrets", "recon"],
    fuzz: ["fuzzing", "enumeration", "web"],
    fuzzing: ["fuzzing", "enumeration", "web"],
    directory: ["enumeration", "wordlist", "web"],
    osint: ["osint", "lookup", "email"],
    email: ["email", "osint"],
    username: ["osint", "lookup"],
    apk: ["mobile", "reverse-engineering"],
    android: ["mobile", "reverse-engineering"],
    mobile: ["mobile"],
    cloud: ["cloud"],
    aws: ["cloud"],
    docker: ["cloud", "container"],
    xss: ["xss", "web"],
    sql: ["sqli", "web"],
    sqli: ["sqli", "web"],
    reverse: ["reverse-engineering"],
    binary: ["reverse-engineering"],
    stego: ["steganography"],
    image: ["steganography", "forensics"],
  };
  const STOP_WORDS = new Set(["a", "an", "the", "and", "or", "to", "of", "in", "for", "on", "with", "how", "i", "find", "tool", "tools", "my", "is"]);

  function runRecommend() {
    const raw = $("recInput").value.trim().toLowerCase();
    const wrap = $("recResults");
    if (!raw) {
      wrap.innerHTML = `<p class="muted-text">${escHtml(tr("recEmptyPrompt"))}</p>`;
      return;
    }
    const words = raw.split(/[^a-z0-9-]+/).filter((w) => w && !STOP_WORDS.has(w));
    const expandedTags = new Set();
    words.forEach((w) => (SYNONYMS[w] || []).forEach((tg) => expandedTags.add(tg)));

    const scored = DATA.tools.map((t) => {
      let score = 0;
      const reasons = [];
      const titleL = t.title.toLowerCase();
      const descL = (t.description || "").toLowerCase();
      const catL = t.category.toLowerCase();
      const usageL = (t.usage || []).map((u) => u.join(" ")).join(" ").toLowerCase();

      for (const tg of t.tags || []) {
        if (expandedTags.has(tg)) { score += 5; reasons.push(`tag:${tg}`); }
      }
      for (const w of words) {
        if (titleL.includes(w)) { score += 7; reasons.push(`title:${w}`); }
        else if ((t.tags || []).some((tg) => tg.includes(w))) { score += 5; reasons.push(`tag~${w}`); }
        else if (descL.includes(w)) { score += 3; }
        else if (usageL.includes(w)) { score += 2; }
        else if (catL.includes(w)) { score += 2; }
      }
      if (score > 0 && (t.usage || []).length > 0) score += 1;
      return { tool: t, score, reasons: [...new Set(reasons)].slice(0, 4) };
    }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 12);

    if (!scored.length) {
      wrap.innerHTML = `<div class="empty-state"><div class="empty-icon">🤔</div><h3>${escHtml(tr("recNoMatch"))}</h3><p>${escHtml(tr("recNoMatchHint"))}</p></div>`;
      return;
    }

    wrap.innerHTML = scored.map(({ tool, score, reasons }) => `
      <article class="rec-card" data-rtid="${tool.id}">
        <div class="tool-card-top">
          <span class="tool-card-cat">${escHtml(tool.categoryIcon)} ${escHtml(trCat(tool.categoryId, tool.category))}</span>
          <span class="score-badge">${escHtml(tr("scoreLabel"))} ${score}</span>
        </div>
        <h3 class="tool-title">${escHtml(tool.title)}</h3>
        <p class="tool-desc">${escHtml(tool.description || "")}</p>
        <div class="mini-badges">
          ${reasons.map((r) => `<span class="mini-badge cyan">${escHtml(r)}</span>`).join("")}
          ${(tool.usage || []).length ? `<span class="mini-badge green">${escHtml(tr("cmdsBadge", { n: tool.usage.length }))}</span>` : ""}
        </div>
      </article>
    `).join("");

    wrap.querySelectorAll(".rec-card").forEach((c) => {
      c.addEventListener("click", () => {
        const t = DATA.tools.find((x) => x.id === Number(c.dataset.rtid));
        if (t) openToolModal(t);
      });
    });
  }

  $("recBtn").addEventListener("click", runRecommend);
  $("recInput").addEventListener("keydown", (e) => { if (e.key === "Enter") runRecommend(); });
  $("recExamples").querySelectorAll(".chip-btn").forEach((b) => {
    b.addEventListener("click", () => { $("recInput").value = b.dataset.q; runRecommend(); });
  });

  // ---------- Notes & Report ----------
  function renderNotes() {
    $("notesCount").textContent = String(state.notes.length);
    const list = $("notesList");
    if (!state.notes.length) {
      list.innerHTML = `<div class="empty-state" style="padding:36px 10px"><div class="empty-icon">📋</div><p>${escHtml(tr("notesEmpty"))}</p></div>`;
      return;
    }
    list.innerHTML = state.notes.map((n) => `
      <div class="note-item">
        <div class="note-item-head">
          <div>
            <span class="sev-badge sev-${escHtml(n.severity)}">${escHtml(tr("sev" + n.severity))}</span>
            <strong style="margin-left:8px">${escHtml(n.title)}</strong>
          </div>
          <button class="icon-btn" data-del="${n.id}" title="Delete">🗑</button>
        </div>
        <div class="muted-text" style="margin:6px 0">
          ${n.target ? `Target: <code>${escHtml(n.target)}</code> · ` : ""}
          ${n.tool ? `Tool: <code>${escHtml(n.tool)}</code> · ` : ""}
          ${escHtml(new Date(n.createdAt).toLocaleString())}
        </div>
        ${n.desc ? `<p style="margin:6px 0;font-size:13px">${escHtml(n.desc)}</p>` : ""}
        ${n.evidence ? `<pre class="code-box wrap-box" style="margin-top:8px;min-height:0">${escHtml(n.evidence)}</pre>` : ""}
      </div>
    `).join("");

    list.querySelectorAll("[data-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.notes = state.notes.filter((x) => x.id !== Number(btn.dataset.del));
        saveJson(STORAGE_NOTES, state.notes);
        renderNotes();
      });
    });
  }

  $("noteForm").addEventListener("submit", (e) => {
    e.preventDefault();
    state.notes.unshift({
      id: Date.now(),
      title: $("noteTitle").value.trim(),
      target: $("noteTarget").value.trim(),
      severity: $("noteSeverity").value,
      tool: $("noteTool").value.trim(),
      desc: $("noteDesc").value.trim(),
      evidence: $("noteEvidence").value.trim(),
      createdAt: new Date().toISOString(),
    });
    saveJson(STORAGE_NOTES, state.notes);
    e.target.reset();
    $("noteSeverity").value = "Medium";
    renderNotes();
    showToast(tr("findingSaved"));
  });

  function downloadFile(name, content, type) {
    const blob = new Blob([content], { type });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  $("exportMdBtn").addEventListener("click", () => {
    if (!state.notes.length) { showToast(tr("noNotesExport")); return; }
    const md = [
      "# Security Assessment Notes",
      `_Exported: ${new Date().toLocaleString()}_`,
      "",
      ...state.notes.flatMap((n, i) => [
        `## ${i + 1}. [${n.severity}] ${n.title}`,
        n.target ? `- **Target:** \`${n.target}\`` : null,
        n.tool ? `- **Tool:** \`${n.tool}\`` : null,
        `- **Recorded:** ${new Date(n.createdAt).toLocaleString()}`,
        "",
        n.desc || "_No description provided._",
        n.evidence ? `\n\`\`\`\n${n.evidence}\n\`\`\`` : null,
        "",
      ].filter((x) => x !== null)),
    ].join("\n");
    downloadFile("security-notes.md", md, "text/markdown;charset=utf-8");
  });

  $("exportJsonBtn").addEventListener("click", () => {
    if (!state.notes.length) { showToast(tr("noNotesExport")); return; }
    downloadFile("security-notes.json", JSON.stringify(state.notes, null, 2), "application/json");
  });

  $("clearNotesBtn").addEventListener("click", () => {
    if (!state.notes.length) return;
    state.notes = [];
    saveJson(STORAGE_NOTES, state.notes);
    renderNotes();
    showToast(tr("notesCleared"));
  });

  // Live re-render when language switches
  window.addEventListener("ht-lang-changed", () => {
    renderMeta();
    renderCategories();
    renderTopTags();
    renderTools();
    renderNotes();
    if ($("recInput").value.trim()) runRecommend();
    if (state.activeTool) openToolModal(state.activeTool);
  });

  // ---------- Init ----------
  renderMeta();
  renderCategories();
  renderTopTags();
  renderTools();
  renderNotes();
})();
