(() => {
  "use strict";

  const splash = document.getElementById("welcomeSplash");
  const typedEl = document.getElementById("splashTyped");
  const subEl = document.getElementById("splashSub");
  const barEl = document.getElementById("splashBar");
  const skipBtn = document.getElementById("splashSkipBtn");
  const matrixCanvas = document.getElementById("splashMatrix");
  const bgTerm = document.getElementById("splashBgTerm");

  if (!splash || !typedEl || !subEl || !barEl) return;

  const MAIN_TEXT = "WELCOME TO HACKING TOOLS LAB";
  const SUB_TEXT = "AUTHORIZED SECURITY TESTING · PRACTICE LAB · 215+ TOOLS";
  const MAIN_SPEED_MS = 78; // slow-medium typewriter speed
  const SUB_SPEED_MS = 28;
  const HOLD_AFTER_MS = 950;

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

  let done = false;
  const timers = [];
  let matrixInterval = null;

  document.body.classList.add("splash-lock");

  // ---------- Matrix / cyber code rain background ----------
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
    window.addEventListener("resize", resizeMatrix);

    matrixInterval = setInterval(() => {
      if (done) return;
      ctx.fillStyle = "rgba(5, 8, 15, 0.14)";
      ctx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);
      ctx.font = `${fontSize}px ui-monospace, Menlo, Consolas, monospace`;
      for (let i = 0; i < drops.length; i++) {
        const ch = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillStyle = Math.random() > 0.85 ? "#22d3ee" : "#10b981";
        ctx.fillText(ch, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > matrixCanvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }, 55);
  }

  // ---------- Live background hacker terminal typing ----------
  if (bgTerm) {
    let lineIdx = 0;
    let charIdx = 0;
    let committed = [];

    function tickBg() {
      if (done) return;
      const curLine = BG_LINES[lineIdx % BG_LINES.length];
      charIdx += 2;
      if (charIdx >= curLine.length) {
        committed.push(curLine);
        if (committed.length > 22) committed.shift();
        lineIdx++;
        charIdx = 0;
        bgTerm.textContent = committed.join("\n") + "\n";
        timers.push(setTimeout(tickBg, 85));
      } else {
        bgTerm.textContent = committed.join("\n") + (committed.length ? "\n" : "") + curLine.slice(0, charIdx) + "_";
        timers.push(setTimeout(tickBg, 24));
      }
    }
    tickBg();
  }

  function finish() {
    if (done) return;
    done = true;
    timers.forEach((t) => clearTimeout(t));
    if (matrixInterval) clearInterval(matrixInterval);
    barEl.style.width = "100%";
    splash.classList.add("fade-out");
    document.body.classList.remove("splash-lock");
    setTimeout(() => {
      if (splash.parentNode) splash.parentNode.removeChild(splash);
    }, 700);
    document.removeEventListener("keydown", onKey);
  }

  function onKey(e) {
    if (e.key === "Enter" || e.key === "Escape" || e.key === " ") {
      e.preventDefault();
      finish();
    }
  }

  if (skipBtn) skipBtn.addEventListener("click", finish);
  document.addEventListener("keydown", onKey);

  // ---------- Main headline typewriter ----------
  const totalChars = MAIN_TEXT.length + SUB_TEXT.length;
  let i = 0;

  function typeSub(j) {
    if (done) return;
    if (j <= SUB_TEXT.length) {
      subEl.textContent = SUB_TEXT.slice(0, j);
      barEl.style.width = `${Math.round(((MAIN_TEXT.length + j) / totalChars) * 100)}%`;
      timers.push(setTimeout(() => typeSub(j + 1), SUB_SPEED_MS));
    } else {
      timers.push(setTimeout(finish, HOLD_AFTER_MS));
    }
  }

  function typeMain() {
    if (done) return;
    if (i <= MAIN_TEXT.length) {
      typedEl.textContent = MAIN_TEXT.slice(0, i);
      barEl.style.width = `${Math.round((i / totalChars) * 100)}%`;
      i++;
      timers.push(setTimeout(typeMain, MAIN_SPEED_MS));
    } else {
      timers.push(setTimeout(() => typeSub(0), 260));
    }
  }

  timers.push(setTimeout(typeMain, 260));
})();
