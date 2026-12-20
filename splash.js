(() => {
  "use strict";

  // ==================== Live Header Clock (always runs) ====================
  const clockEl = document.getElementById("liveClock");
  function updateClock() {
    if (!clockEl) return;
    const now = new Date();
    const ist = now.toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour12: false });
    const utc = now.toLocaleTimeString("en-GB", { timeZone: "UTC", hour12: false, hour: "2-digit", minute: "2-digit" });
    clockEl.textContent = `${ist} IST · ${utc} UTC`;
  }
  updateClock();
  setInterval(updateClock, 1000);

  // ==================== Splash Intro ====================
  const splash = document.getElementById("welcomeSplash");
  const typedEl = document.getElementById("splashTyped");
  const titleEl = document.querySelector(".splash-title");
  const subEl = document.getElementById("splashSub");
  const barEl = document.getElementById("splashBar");
  const skipBtn = document.getElementById("splashSkipBtn");
  const matrixCanvas = document.getElementById("splashMatrix");
  const bgTerm = document.getElementById("splashBgTerm");
  const bootLogEl = document.getElementById("splashBootLog");
  const hackerArt = document.getElementById("splashHackerArt");
  const cursorGlow = document.getElementById("splashCursorGlow");

  if (!splash || !typedEl || !subEl || !barEl) return;

  const MAIN_TEXT = window.HT_I18N ? window.HT_I18N.t("splashMain") : "WELCOME TO HACKING TOOLS LAB";
  const SUB_TEXT = window.HT_I18N ? window.HT_I18N.t("splashSub") : "AUTHORIZED SECURITY TESTING · ROADMAPS · 215+ TOOLS";
  const GLYPHS = "01#$%@&*X9Z7K<>";
  const MAIN_STEP_MS = 105; // slightly faster smooth pace
  const SUB_STEP_MS = 34;
  const HOLD_AFTER_MS = 1600;

  const BG_LINES = [
    "[*] kali@lab:~$ systemctl status sandbox-net",
    "[+] virtual interface eth0: 10.10.10.21/24 UP",
    "[*] loading catalog index (21 categories / 215 tools)...",
    "[+] verifying SHA-256 checksums for reference sheets... OK",
    "[*] kali@lab:~$ nmap -sV --dry-run 10.10.10.5",
    "    22/tcp open ssh    OpenSSH 9.6p1",
    "    80/tcp open http   nginx 1.26.2",
    "  8443/tcp open http   LabInfoSvc 1.0",
    "[*] kali@lab:~$ subfinder -d lab.local -silent",
    "    api.lab.local  |  mail.lab.local  |  secret.lab.local",
    "[*] initializing defensive audit modules...",
    "[+] audit-headers / jwt-check / sqli-lesson / xss-lesson READY",
    "[*] kali@lab:~$ cat access.log | grep 401 | wc -l  ->  5",
    "[+] sandbox isolated — zero external traffic permitted",
    "[OK] mounting persistent nano workspace...",
    "[OK] HACKING TOOLS LAB ENVIRONMENT ONLINE.",
  ];

  const BOOT_ITEMS = [
    "Authorization Scope: LAB ONLY",
    "Sandbox Mode: EDUCATIONAL",
    "Tool Catalog: 215 TOOLS LOADED",
    "Command Guide: ERROR FIXES READY",
    "Learning Roadmaps: 5 TRACKS ONLINE",
    "Console Status: READY",
  ];

  let done = false;
  const timers = [];
  let matrixInterval = null;
  let resizeHandler = null;

  // ==================== Mouse-Move Parallax & Cursor Glow ====================
  function onMouseMove(e) {
    if (done) return;
    const nx = (e.clientX / window.innerWidth) - 0.5;
    const ny = (e.clientY / window.innerHeight) - 0.5;
    if (hackerArt) {
      hackerArt.style.transform = `translate(calc(-50% + ${nx * -26}px), calc(-44% + ${ny * -18}px)) scale(1.01)`;
    }
    if (cursorGlow) {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    }
  }
  document.addEventListener("mousemove", onMouseMove);

  document.body.classList.add("splash-lock");

  // ==================== Matrix Code Rain (slower & smoother) ====================
  if (matrixCanvas && matrixCanvas.getContext) {
    const ctx = matrixCanvas.getContext("2d");
    const chars = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%@*<>{}[]";
    const fontSize = 14;
    let drops = [];

    function resizeMatrix() {
      matrixCanvas.width = window.innerWidth;
      matrixCanvas.height = window.innerHeight;
      const cols = Math.floor(matrixCanvas.width / fontSize);
      drops = Array.from({ length: cols }, () => Math.floor(Math.random() * 25));
    }
    resizeMatrix();
    resizeHandler = resizeMatrix;
    window.addEventListener("resize", resizeHandler);

    matrixInterval = setInterval(() => {
      if (done) return;
      ctx.fillStyle = "rgba(5, 8, 15, 0.14)";
      ctx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);
      ctx.font = `${fontSize}px ui-monospace, Menlo, Consolas, monospace`;
      for (let i = 0; i < drops.length; i++) {
        const ch = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillStyle = Math.random() > 0.85 ? "#22d3ee" : "#10b981";
        ctx.fillText(ch, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > matrixCanvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    }, 60);
  }

  // ==================== Background Hacker Terminal Typing (slower) ====================
  if (bgTerm) {
    let lineIdx = 0;
    let charIdx = 0;
    const committed = [];

    function tickBg() {
      if (done) return;
      const curLine = BG_LINES[lineIdx % BG_LINES.length];
      charIdx += 1;
      if (charIdx >= curLine.length) {
        committed.push(curLine);
        if (committed.length > 22) committed.shift();
        lineIdx++;
        charIdx = 0;
        bgTerm.textContent = committed.join("\n") + "\n";
        timers.push(setTimeout(tickBg, 130));
      } else {
        bgTerm.textContent = committed.join("\n") + (committed.length ? "\n" : "") + curLine.slice(0, charIdx) + "_";
        timers.push(setTimeout(tickBg, 34));
      }
    }
    tickBg();
  }

  // ==================== Live Kali-Style [ OK ] Boot Log ====================
  if (bootLogEl) {
    BOOT_ITEMS.forEach((msg, idx) => {
      timers.push(setTimeout(() => {
        if (done) return;
        const row = document.createElement("div");
        row.className = "boot-row";
        row.innerHTML = `<span class="boot-ok">[ OK ]</span>${msg}`;
        bootLogEl.appendChild(row);
      }, 360 + idx * 700));
    });
  }

  // ==================== Cleanup & Exit ====================
  function finish() {
    if (done) return;
    done = true;
    timers.forEach((t) => clearTimeout(t));
    if (matrixInterval) clearInterval(matrixInterval);
    if (resizeHandler) window.removeEventListener("resize", resizeHandler);
    document.removeEventListener("mousemove", onMouseMove);
    document.removeEventListener("keydown", onKey);
    barEl.style.width = "100%";
    splash.classList.add("fade-out");
    document.body.classList.remove("splash-lock");
    setTimeout(() => {
      if (splash.parentNode) splash.parentNode.removeChild(splash);
    }, 750);
  }

  function onKey(e) {
    if (e.key === "Enter" || e.key === "Escape" || e.key === " ") {
      e.preventDefault();
      finish();
    }
  }

  if (skipBtn) skipBtn.addEventListener("click", finish);
  document.addEventListener("keydown", onKey);

  // ==================== Decrypt / Glitch Headline Typewriter ====================
  const totalChars = MAIN_TEXT.length + SUB_TEXT.length;
  let i = 0;

  function typeSub(j) {
    if (done) return;
    if (j <= SUB_TEXT.length) {
      subEl.textContent = SUB_TEXT.slice(0, j);
      barEl.style.width = `${Math.round(((MAIN_TEXT.length + j) / totalChars) * 100)}%`;
      timers.push(setTimeout(() => typeSub(j + 1), SUB_STEP_MS));
    } else {
      timers.push(setTimeout(finish, HOLD_AFTER_MS));
    }
  }

  function scrambleStep() {
    if (done) return;
    if (i <= MAIN_TEXT.length) {
      const locked = MAIN_TEXT.slice(0, i);
      let tail = "";
      const scrambleLen = Math.min(3, MAIN_TEXT.length - i);
      for (let k = 0; k < scrambleLen; k++) {
        const ch = MAIN_TEXT[i + k];
        tail += ch === " " ? " " : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      typedEl.textContent = locked + tail;
      barEl.style.width = `${Math.round((i / totalChars) * 100)}%`;
      i++;
      timers.push(setTimeout(scrambleStep, MAIN_STEP_MS));
    } else {
      typedEl.textContent = MAIN_TEXT;
      if (titleEl) titleEl.classList.add("glitch-done");
      timers.push(setTimeout(() => typeSub(0), 280));
    }
  }

  timers.push(setTimeout(scrambleStep, 260));
})();
