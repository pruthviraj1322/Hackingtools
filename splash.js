(() => {
  "use strict";

  const splash = document.getElementById("welcomeSplash");
  const typedEl = document.getElementById("splashTyped");
  const subEl = document.getElementById("splashSub");
  const barEl = document.getElementById("splashBar");
  const skipBtn = document.getElementById("splashSkipBtn");

  if (!splash || !typedEl || !subEl || !barEl) return;

  const MAIN_TEXT = "Welcome to my Hacking Tools Lab";
  const SUB_TEXT = "Authorized Security Testing · Practice Lab · 215+ Tools";
  const MAIN_SPEED_MS = 78; // slow-medium typewriter speed
  const SUB_SPEED_MS = 28;
  const HOLD_AFTER_MS = 950;

  let done = false;
  const timers = [];

  document.body.classList.add("splash-lock");

  function finish() {
    if (done) return;
    done = true;
    timers.forEach((t) => clearTimeout(t));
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

  // Type main headline
  const totalChars = MAIN_TEXT.length + SUB_TEXT.length;
  let i = 0;

  function typeSub(j) {
    if (done) return;
    if (j <= SUB_TEXT.length) {
      subEl.textContent = SUB_TEXT.slice(0, j);
      const pct = Math.round(((MAIN_TEXT.length + j) / totalChars) * 100);
      barEl.style.width = `${pct}%`;
      timers.push(setTimeout(() => typeSub(j + 1), SUB_SPEED_MS));
    } else {
      timers.push(setTimeout(finish, HOLD_AFTER_MS));
    }
  }

  function typeMain() {
    if (done) return;
    if (i <= MAIN_TEXT.length) {
      typedEl.textContent = MAIN_TEXT.slice(0, i);
      const pct = Math.round((i / totalChars) * 100);
      barEl.style.width = `${pct}%`;
      i++;
      timers.push(setTimeout(typeMain, MAIN_SPEED_MS));
    } else {
      timers.push(setTimeout(() => typeSub(0), 260));
    }
  }

  timers.push(setTimeout(typeMain, 260));
})();
