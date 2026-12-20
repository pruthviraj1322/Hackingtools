(() => {
  "use strict";

  const DATA = window.HACKINGTOOL_CATALOG || { categories: [], tools: [] };
  const $ = (id) => document.getElementById(id);
  function tr(key, vars) { return window.HT_I18N ? window.HT_I18N.t(key, vars) : key; }
  function trCat(id, fallback) { return window.HT_I18N ? window.HT_I18N.catName(id, fallback) : fallback; }
  function getLang() { return window.HT_I18N ? window.HT_I18N.getLang() : "en"; }
  function trWorkflow(catId) {
    const lang = getLang();
    const pack = lang !== "en" && window.HT_CMD_I18N && window.HT_CMD_I18N[lang];
    return (pack && pack.workflows && pack.workflows[catId]) || CAT_WORKFLOWS[catId] || "";
  }
  function trErr(key, vars) {
    const lang = getLang();
    const pack = lang !== "en" && window.HT_CMD_I18N && window.HT_CMD_I18N[lang];
    let s = pack && pack.errors && pack.errors[key];
    if (!s) return null;
    if (vars) Object.keys(vars).forEach((k) => { s = s.replace(new RegExp(`\\{${k}\\}`, "g"), vars[k]); });
    return s;
  }

  const CAT_WORKFLOWS = {
    "anonymously-hiding-tools": "Routes or proxies authorized lab traffic through privacy relays/tunnels to test network anonymity and egress behavior.",
    "information-gathering-tools": "Collects host, port, DNS, subdomain, and public OSINT data to map an authorized target's attack surface before auditing.",
    "wordlist-generator": "Builds or organizes dictionaries used in authorized password audits, directory discovery, and defensive hash strength testing.",
    "wireless-attack-tools": "Audits authorized Wi-Fi / Bluetooth access points, handshakes, and wireless hygiene (requires a compatible USB adapter in real Kali).",
    "sql-injection-tools": "Helps authorized testers detect improper SQL input handling so developers can switch to parameterized queries.",
    "phishing-attack-tools": "Used strictly for authorized security-awareness simulations and defending users against social engineering.",
    "web-attack-tools": "Audits web servers, headers, endpoints, and configurations for misconfigurations and known CVEs on authorized targets.",
    "post-exploitation-tools": "Used in authorized red/purple-team labs to evaluate host hardening, least-privilege controls, and lateral-movement defenses.",
    "forensic-tools": "Extracts, inspects, and preserves artifacts from logs, disk images, memory dumps, and packet captures during DFIR investigations.",
    "payload-creation-tools": "Reference tools for authorized lab emulation and testing endpoint detection / AV rules in isolated VMs.",
    "exploit-framework": "Structured lab frameworks for validating known vulnerabilities against authorized virtual machines and verifying patches.",
    "reverse-engineering-tools": "Disassembles and inspects binaries/executables to understand program behavior, malware indicators, and security flaws.",
    "ddos-attack-tools": "Stress-testing references strictly for authorized capacity/resilience testing on isolated servers you own.",
    "remote-administrator-tools-rat": "Remote-administration references for authorized IT labs and understanding endpoint telemetry/detection.",
    "xss-attack-tools": "Identifies unsafe DOM/HTML reflection on authorized apps so developers can apply proper output encoding and CSP.",
    "steganography-tools": "Hides or inspects embedded data inside images/audio/files — commonly used in CTFs and forensic investigations.",
    "active-directory-tools": "Maps and audits authorized Windows Active Directory permissions, ACLs, and authentication hygiene.",
    "cloud-security-tools": "Reviews cloud IAM policies, storage permissions, containers, and IaC configurations for misconfigurations.",
    "mobile-security-tools": "Inspects authorized Android/iOS apps (APKs/IPAs), permissions, API endpoints, and hardcoded secrets.",
    "other-tools": "General-purpose security utilities, references, and helper scripts for authorized lab workflows.",
    "password-hash-cracking": "Identifies hash types and audits password strength against authorized test hashes to enforce stronger password policies.",
  };

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function applyTarget(cmd, target) {
    const t = (target || "").trim();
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

  async function copy(text, btn) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    if (btn) {
      const old = btn.textContent;
      btn.textContent = tr("copied");
      setTimeout(() => { btn.textContent = old; }, 1200);
    }
  }

  function buildErrors(tool) {
    const installBlob = (tool.install || []).join(" ").toLowerCase();
    const runBlob = (tool.run || []).join(" ").toLowerCase();
    const allBlob = `${installBlob} ${runBlob} ${(tool.tags || []).join(" ")} ${tool.categoryId}`.toLowerCase();
    const fixes = [];

    const binGuess = (tool.systemPkgs && tool.systemPkgs.which)
      || tool.title.split(/[\s(]/)[0].toLowerCase().replace(/[^a-z0-9_-]/g, "");

    const binSafe = esc(binGuess || "tool");
    fixes.push({
      err: trErr("notFound", { bin: binSafe }) || `${binGuess || "tool"}: command not found`,
      fix: trErr("notFoundFix", { bin: binSafe }) || `Confirm it is installed with <code>which ${binSafe}</code>. On Kali, reload shell PATH using <code>source ~/.zshrc</code> or run the install command above.`,
    });

    if (installBlob.includes("go install") || allBlob.includes("go ")) {
      fixes.push({
        err: trErr("goErr") || "Go tool not found after `go install`",
        fix: trErr("goFix") || `Add Go binaries to PATH: <code>export PATH=$PATH:$(go env GOPATH)/bin</code> (add this line to <code>~/.zshrc</code> and reopen terminal).`,
      });
    }

    if (installBlob.includes("pip") || installBlob.includes("python") || runBlob.includes("python")) {
      fixes.push({
        err: trErr("pyErr") || "error: externally-managed-environment / ModuleNotFoundError",
        fix: trErr("pyFix") || `Kali blocks global pip installs. Use <code>pipx install ...</code> OR create a venv: <code>python3 -m venv .venv &amp;&amp; source .venv/bin/activate &amp;&amp; pip install -r requirements.txt</code>.`,
      });
    }

    if (installBlob.includes("git clone") || tool.url.includes("github.com")) {
      fixes.push({
        err: trErr("gitErr") || "fatal: unable to access / Repository not found",
        fix: trErr("gitFix") || `Check internet/DNS (<code>ping -c 2 github.com</code>). If a GitHub repo moved or is archived, open the Official Project Page link above to check the latest fork.`,
      });
    }

    if (installBlob.includes("apt") || (tool.systemPkgs && tool.systemPkgs.apt)) {
      fixes.push({
        err: trErr("aptErr") || "E: Unable to locate package / GPG key error",
        fix: trErr("aptFix") || `Run <code>sudo apt update</code> first. If a Kali key is expired, update the keyring package from official Kali docs before retrying.`,
      });
    }

    if (installBlob.includes("chmod") || runBlob.includes("./") || runBlob.includes(".sh")) {
      fixes.push({
        err: trErr("permErr") || "Permission denied when running script",
        fix: trErr("permFix") || `Make the script executable with <code>chmod +x &lt;script&gt;</code> and run it from inside the cloned tool folder.`,
      });
    }

    if (allBlob.includes("wireless") || allBlob.includes("wifi")) {
      fixes.push({
        err: trErr("wifiErr") || "No wireless interface / monitor mode failed",
        fix: trErr("wifiFix") || `VMware built-in NAT adapters cannot enter monitor mode. Connect a compatible USB Wi-Fi adapter via USB passthrough, then check <code>iwconfig</code>.`,
      });
    }

    if (allBlob.includes("docker")) {
      fixes.push({
        err: trErr("dockerErr") || "Cannot connect to the Docker daemon",
        fix: trErr("dockerFix") || `Start the service with <code>sudo systemctl start docker</code> and verify with <code>docker ps</code>.`,
      });
    }

    if (allBlob.includes("ruby") || installBlob.includes("gem")) {
      fixes.push({
        err: trErr("rubyErr") || "gem / bundle install failed",
        fix: trErr("rubyFix") || `Install build headers first: <code>sudo apt install -y ruby ruby-dev build-essential</code>, then re-run.`,
      });
    }

    fixes.push({
      err: trErr("netErr") || "Connection refused / timeout / empty output",
      fix: trErr("netFix") || `Verify the authorized target IP/URL, confirm your VM/network can reach it (<code>ping</code>), and lower scan speed (e.g. <code>-T2</code> or <code>-rl 25</code>) on small labs.`,
    });

    return fixes.slice(0, 5);
  }

  function renderCmdRow(cmd, caption, target) {
    const filled = applyTarget(cmd, target);
    return `
      <div class="cmd-item">
        ${caption ? `<div class="cmd-caption">${esc(caption)}</div>` : ""}
        <div class="cmd-line">
          <code>${esc(filled)}</code>
          <button type="button" class="btn-ghost cmd-copy-btn" style="padding:4px 9px;font-size:11.5px" data-copy="${esc(filled)}">${esc(tr("copy"))}</button>
        </div>
      </div>
    `;
  }

  function renderGuide() {
    const listWrap = $("cmdGuideList");
    if (!listWrap) return;

    const q = ($("cmdSearchInput").value || "").trim().toLowerCase();
    const cat = $("cmdCatSelect").value || "all";
    const target = $("cmdTargetInput").value;
    const onlyUsage = $("cmdOnlyUsage").checked;
    const onlyInstall = $("cmdOnlyInstall").checked;

    const filtered = DATA.tools.filter((t) => {
      if (cat !== "all" && t.categoryId !== cat) return false;
      if (onlyUsage && !(t.usage && t.usage.length)) return false;
      if (onlyInstall && !(t.install && t.install.length)) return false;
      if (q) {
        const hay = [
          t.title, t.category, t.description,
          (t.tags || []).join(" "),
          (t.install || []).join(" "),
          (t.run || []).join(" "),
          (t.usage || []).map((u) => u.join(" ")).join(" "),
          t.labSafeNotes || "",
          buildErrors(t).map((e) => `${e.err} ${e.fix}`).join(" "),
        ].join(" ").toLowerCase();
        return q.split(/\s+/).every((part) => hay.includes(part));
      }
      return true;
    });

    $("cmdCountText").textContent = tr("cmdCount", { n: filtered.length, t: DATA.tools.length });

    if (!filtered.length) {
      listWrap.innerHTML = `<div class="empty-state"><div class="empty-icon">⌨</div><h3>${esc(tr("cmdNoMatch"))}</h3><p>${esc(tr("cmdNoMatchHint"))}</p></div>`;
      return;
    }

    listWrap.innerHTML = filtered.map((t, idx) => {
      const openAttr = idx === 0 || (q && idx < 2) ? "open" : "";
      const wf = trWorkflow(t.categoryId);
      const howText = t.description ? `${t.description} ${wf}` : wf;

      const installRows = (t.install && t.install.length)
        ? t.install.map((c) => renderCmdRow(c, tr("cmdInstallLabel"), target)).join("")
        : (t.url && t.url.includes("github.com")
          ? renderCmdRow(`git clone ${t.url}`, tr("cmdCloneLabel"), target)
          : `<p class="muted-text" style="margin:0">${esc(tr("cmdNoInstall"))}</p>`);

      const runRows = (t.run && t.run.length)
        ? t.run.map((c) => renderCmdRow(c, tr("cmdRunLabel"), target)).join("")
        : "";

      const usageRows = (t.usage && t.usage.length)
        ? t.usage.map(([cap, cmd]) => renderCmdRow(cmd, cap, target)).join("")
        : `<p class="muted-text" style="margin:0">${esc(tr("cmdNoUsage"))}</p>`;

      const errorItems = buildErrors(t).map((e) => `
        <li class="err-fix-item">
          <strong>⚠ ${esc(e.err)}</strong>
          <span>${e.fix}</span>
        </li>
      `).join("");

      return `
        <details class="cmd-guide-card" ${openAttr}>
          <summary class="cmd-guide-summary">
            <div class="cmd-guide-title-row">
              <span>${esc(t.categoryIcon)}</span>
              <span class="cmd-guide-name">${esc(t.title)}</span>
              <span class="mini-badge">${esc(trCat(t.categoryId, t.category))}</span>
            </div>
            <div class="mini-badges">
              ${(t.usage && t.usage.length) ? `<span class="mini-badge cyan">${esc(tr("cmdsBadge", { n: t.usage.length }))}</span>` : ""}
              ${(t.install && t.install.length) ? `<span class="mini-badge green">${esc(tr("installBadge"))}</span>` : ""}
              <span class="mini-badge">${esc(tr("errorFixesBadge"))}</span>
            </div>
          </summary>

          <div class="cmd-guide-body">
            <div class="cmd-guide-block full">
              <h4>${esc(tr("cmdSec1"))}</h4>
              <p>${esc(howText)}</p>
              ${t.url && /^https?:\/\//i.test(t.url)
                ? `<div class="modal-links" style="margin-top:10px"><a href="${esc(t.url)}" target="_blank" rel="noopener noreferrer">${esc(tr("cmdDocsLink"))}</a></div>`
                : ""}
            </div>

            <div class="cmd-guide-block">
              <h4>${esc(tr("cmdSec2"))}</h4>
              <div class="cmd-list">${installRows}${runRows}</div>
            </div>

            <div class="cmd-guide-block">
              <h4>${esc(tr("cmdSec3"))}</h4>
              <div class="cmd-list">${usageRows}</div>
            </div>

            <div class="cmd-guide-block full">
              <h4>${esc(tr("cmdSec4"))}</h4>
              <ul class="err-fix-list">${errorItems}</ul>
            </div>

            ${t.labSafeNotes ? `
              <div class="cmd-guide-block full lab-note-box">
                <h4>${esc(tr("cmdSec5"))}</h4>
                <p>${esc(t.labSafeNotes)}</p>
              </div>
            ` : ""}
          </div>
        </details>
      `;
    }).join("");

    listWrap.querySelectorAll(".cmd-copy-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        copy(btn.dataset.copy, btn);
      });
    });
  }

  // ---------- Init ----------
  if (!$("view-commands")) return;

  function populateCats() {
    const sel = $("cmdCatSelect");
    const prev = sel.value || "all";
    sel.innerHTML = `<option value="all">${esc(tr("allCategories"))}</option>`;
    DATA.categories.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = `${c.icon} ${trCat(c.id, c.name)} (${c.count})`;
      sel.appendChild(opt);
    });
    sel.value = prev;
  }
  populateCats();

  $("cmdSearchInput").addEventListener("input", renderGuide);
  $("cmdCatSelect").addEventListener("change", renderGuide);
  $("cmdTargetInput").addEventListener("input", renderGuide);
  $("cmdOnlyUsage").addEventListener("change", renderGuide);
  $("cmdOnlyInstall").addEventListener("change", renderGuide);

  $("cmdExpandAllBtn").addEventListener("click", () => {
    $("cmdGuideList").querySelectorAll("details.cmd-guide-card").forEach((d) => { d.open = true; });
  });
  $("cmdCollapseAllBtn").addEventListener("click", () => {
    $("cmdGuideList").querySelectorAll("details.cmd-guide-card").forEach((d) => { d.open = false; });
  });

  window.addEventListener("ht-lang-changed", () => {
    populateCats();
    renderGuide();
  });

  renderGuide();
})();
