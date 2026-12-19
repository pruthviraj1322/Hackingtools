(() => {
  "use strict";

  const STORAGE_LAB = "ht_web_lab_v1";
  const STORAGE_ROADMAP = "ht_web_roadmap_v1";
  const STORAGE_USER_VFS = "ht_web_user_vfs_v1";

  const ROADMAP = [
    {
      phase: "1. Linux & Networking",
      items: [
        { id: "r1", text: "Practice `ls -la`, `cat`, `grep`, and file permissions" },
        { id: "r2", text: "Calculate subnets with IP / CIDR Calculator tab" },
        { id: "r3", text: "Understand TCP ports & banners (`nmap -sV`)" },
      ],
    },
    {
      phase: "2. Passive Recon & OSINT",
      items: [
        { id: "r4", text: "Enumerate subdomains (`subfinder -d lab.local`)" },
        { id: "r5", text: "Inspect DNS records (`dig TXT secret.lab.local`)" },
        { id: "r6", text: "Review WHOIS and exposed public metadata" },
      ],
    },
    {
      phase: "3. Web Security & Defense",
      items: [
        { id: "r7", text: "Audit missing HTTP headers (`audit-headers`)" },
        { id: "r8", text: "Inspect robots.txt & hidden directories (`ffuf`)" },
        { id: "r9", text: "Learn SQLi & XSS fixes (`sqli-lesson`, `xss-lesson`)" },
      ],
    },
    {
      phase: "4. Crypto, Tokens & Logs",
      items: [
        { id: "r10", text: "Identify & verify hashes (`haiti`, `md5sum`)" },
        { id: "r11", text: "Spot weak JWT config (`jwt-check session.jwt`)" },
        { id: "r12", text: "Triage 401 brute-force clues in `access.log`" },
      ],
    },
    {
      phase: "5. Ethics & Reporting",
      items: [
        { id: "r13", text: "Verify written permission & scope before testing" },
        { id: "r14", text: "Log a finding with Severity & Evidence in Notes" },
        { id: "r15", text: "Export a clean Markdown remediation report" },
      ],
    },
  ];

  // Sample weak lab JWT with alg:none (no secret, purely educational)
  const b64u = (obj) => btoa(JSON.stringify(obj)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const SAMPLE_WEAK_JWT =
    `${b64u({ alg: "none", typ: "JWT" })}.${b64u({ sub: "student", role: "admin", note: "FLAG{jwt_alg_none_detected}" })}.`;

  // Mock target files inside kali@lab:~
  const VFS = {
    "notes.txt": [
      "=== Authorized Lab Scope ===",
      "Target IP : 10.10.10.5",
      "Domain    : lab.local",
      "Subnet    : 10.10.10.0/24",
      "",
      "Reminder from senior analyst:",
      "1) Always check non-standard ports with nmap -sV / -p-.",
      "2) Enumerate subdomains and DNS TXT records on lab.local.",
      "3) Audit HTTP headers and hidden web paths with curl -I and ffuf.",
      "4) Saved token to decode:",
      "   RkxBR3t0b2tlbl9kZWNvZGVkX2luX2xhYn0=",
    ].join("\n"),
    "hashes.txt": [
      "# Captured test hashes (lab environment only)",
      "admin_hash: 5f4dcc3b5aa765d61d8327deb882cf99",
      "lab_secret: 0a6bc94bc257b249f03dc6b1bc9d1d1c",
      "# Hint: try `haiti 0a6bc94bc257b249f03dc6b1bc9d1d1c`",
      "# Hint: test guesses using `md5sum` or the Hash Generator utility!",
      "# Clue: lab wordlist sample -> welcome, cyber2026, admin123, kalilab, labpass2026",
    ].join("\n"),
    "access.log": [
      '10.10.10.21 - - [19/Dec/2026:10:01:02 +0000] "GET / HTTP/1.1" 200 1420 "-" "Mozilla/5.0"',
      '10.10.10.21 - - [19/Dec/2026:10:01:08 +0000] "GET /style.css HTTP/1.1" 200 842 "-" "Mozilla/5.0"',
      '10.10.10.88 - - [19/Dec/2026:10:02:11 +0000] "POST /login HTTP/1.1" 401 312 "-" "curl/8.5.0"',
      '10.10.10.88 - - [19/Dec/2026:10:02:12 +0000] "POST /login HTTP/1.1" 401 312 "-" "curl/8.5.0"',
      '10.10.10.88 - - [19/Dec/2026:10:02:13 +0000] "POST /login HTTP/1.1" 401 312 "-" "curl/8.5.0"',
      '10.10.10.88 - - [19/Dec/2026:10:02:14 +0000] "POST /login HTTP/1.1" 401 312 "-" "curl/8.5.0"',
      '10.10.10.88 - - [19/Dec/2026:10:02:15 +0000] "POST /login HTTP/1.1" 401 312 "-" "curl/8.5.0"',
      '10.10.10.34 - - [19/Dec/2026:10:03:00 +0000] "GET /about HTTP/1.1" 200 980 "-" "Firefox/132.0"',
      '10.10.10.88 - - [19/Dec/2026:10:03:04 +0000] "GET /robots.txt HTTP/1.1" 200 94 "-" "curl/8.5.0"',
      '10.10.10.12 - - [19/Dec/2026:10:04:19 +0000] "GET /health HTTP/1.1" 200 18 "-" "UptimeBot/1.0"',
    ].join("\n"),
    "wordlist.txt": [
      "admin",
      "login",
      "backup",
      "robots.txt",
      ".git",
      "assets",
      "api",
      "dev-secret",
    ].join("\n"),
    "config.env": [
      "# Lab app config (dummy values only)",
      "APP_ENV=training",
      "DB_HOST=127.0.0.1",
      "# WARNING: World-writable file (chmod 666) — should be 600!",
      "# FLAG{fix_perms_chmod_600}",
    ].join("\n"),
    "session.jwt": SAMPLE_WEAK_JWT,
  };

  const CORE_FILES = new Set(Object.keys(VFS));

  function loadUserVfs() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_USER_VFS) || "{}");
      if (saved && typeof saved === "object") {
        Object.keys(saved).forEach((k) => {
          VFS[k] = String(saved[k]);
        });
      }
    } catch {}
  }

  function saveUserFile(name, content) {
    VFS[name] = content;
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_USER_VFS) || "{}");
      saved[name] = content;
      localStorage.setItem(STORAGE_USER_VFS, JSON.stringify(saved));
    } catch {}
  }

  function deleteUserFile(name) {
    delete VFS[name];
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_USER_VFS) || "{}");
      delete saved[name];
      localStorage.setItem(STORAGE_USER_VFS, JSON.stringify(saved));
    } catch {}
  }

  const FILE_META = {
    "notes.txt":     { perm: "-rw-r--r--", owner: "kali kali", size: 392 },
    "hashes.txt":    { perm: "-rw-r--r--", owner: "kali kali", size: 280 },
    "access.log":    { perm: "-rw-r-----", owner: "root kali", size: 1084 },
    "wordlist.txt":  { perm: "-rw-r--r--", owner: "kali kali", size: 58 },
    "config.env":    { perm: "-rw-rw-rw-", owner: "kali kali", size: 162 },
    "session.jwt":   { perm: "-rw-r--r--", owner: "kali kali", size: SAMPLE_WEAK_JWT.length },
  };

  // Remote mock web files on http://10.10.10.5
  const WEB_PAGES = {
    "/": "<html><body><h1>Lab Portal (10.10.10.5)</h1><p>Authorized security training target.</p></body></html>",
    "/robots.txt": "User-agent: *\nDisallow: /backup/\nDisallow: /admin/\n# FLAG{robots_txt_always_checked}",
    "/backup/": "Index of /backup/\n- db_schema.sql (placeholder)\n- config.bak\nNote: Directory listing enabled (misconfiguration)!",
    "/backup": "Index of /backup/\n- db_schema.sql (placeholder)\n- config.bak\nNote: Directory listing enabled (misconfiguration)!",
    "/admin": "403 Forbidden — Admin panel restricted to internal VPN.",
    "/.git/HEAD": "ref: refs/heads/main  [WARNING: Exposed .git metadata!]",
    "/login": "<form><input name='user'><input type='password' name='pass'></form>",
    "/health": '{"status":"ok","env":"lab"}',
  };

  // Hands-on missions
  // Compute real hash check for Mission 4: md5("labpass2026")
  // Verify at runtime via md5Hex() so it's always consistent!
  const MISSIONS = [
    {
      id: "m1-nmap",
      title: "1. Port & Service Recon",
      tool: "nmap",
      xp: 100,
      difficulty: "Easy",
      prompt: "Scan the virtual host 10.10.10.5 with service version detection (-sV) and find the hidden non-standard port running a custom banner. Submit the flag printed by that service.",
      hint: "Run: nmap -sV 10.10.10.5 (or nmap -p- 10.10.10.5 to check all ports including 8443).",
      sampleCmd: "nmap -sV 10.10.10.5",
      flag: "FLAG{nmap_service_8443}",
    },
    {
      id: "m2-dns",
      title: "2. Subdomain & DNS TXT",
      tool: "subfinder / dig",
      xp: 100,
      difficulty: "Easy",
      prompt: "Enumerate subdomains of lab.local and inspect the DNS TXT record of the hidden subdomain to retrieve the flag.",
      hint: "Run: subfinder -d lab.local  then  dig TXT secret.lab.local",
      sampleCmd: "subfinder -d lab.local",
      flag: "FLAG{dns_txt_recon_ok}",
    },
    {
      id: "m3-web",
      title: "3. Web Discovery & Headers",
      tool: "curl / ffuf",
      xp: 120,
      difficulty: "Easy",
      prompt: "Inspect HTTP headers and fuzz paths on http://10.10.10.5. Read /robots.txt to discover the flag left in a comment.",
      hint: "Run: ffuf -u http://10.10.10.5/FUZZ  then  curl http://10.10.10.5/robots.txt",
      sampleCmd: "ffuf -u http://10.10.10.5/FUZZ",
      flag: "FLAG{robots_txt_always_checked}",
    },
    {
      id: "m4-hash",
      title: "4. Hash ID & Verification",
      tool: "haiti / md5sum",
      xp: 150,
      difficulty: "Medium",
      prompt: "Inspect hashes.txt, identify the hash type for lab_secret using haiti, and test the candidate words listed in the file using md5sum. Submit the recovered plaintext password (not wrapped in FLAG{}).",
      hint: "Run: cat hashes.txt  then  haiti <hash>  then test guesses like: echo -n labpass2026 | md5sum",
      sampleCmd: "cat hashes.txt",
      flag: "labpass2026",
      caseSensitive: true,
    },
    {
      id: "m5-logs",
      title: "5. Blue-Team Log Triage",
      tool: "grep / cat",
      xp: 120,
      difficulty: "Medium",
      prompt: "Analyze access.log to find which source IP triggered repeated HTTP 401 login failures. Submit that IP address.",
      hint: "Run: grep 401 access.log  (or: cat access.log | grep 401 | wc -l)",
      sampleCmd: "grep 401 access.log",
      flag: "10.10.10.88",
    },
    {
      id: "m6-decode",
      title: "6. Token Decoding",
      tool: "base64",
      xp: 100,
      difficulty: "Easy",
      prompt: "Read notes.txt, find the Base64-encoded token, and decode it using base64 -d to capture the flag.",
      hint: "Run: cat notes.txt  then  base64 -d RkxBR3t0b2tlbl9kZWNvZGVkX2luX2xhYn0=",
      sampleCmd: "base64 -d RkxBR3t0b2tlbl9kZWNvZGVkX2luX2xhYn0=",
      flag: "FLAG{token_decoded_in_lab}",
    },
    {
      id: "m7-headers",
      title: "7. Security Header Audit",
      tool: "audit-headers",
      xp: 120,
      difficulty: "Easy",
      prompt: "Audit the HTTP response headers of http://10.10.10.5 to spot missing defensive headers (CSP, HSTS, X-Frame-Options) and get the audit code.",
      hint: "Run: audit-headers http://10.10.10.5",
      sampleCmd: "audit-headers http://10.10.10.5",
      flag: "FLAG{headers_hardened_grade_a}",
    },
    {
      id: "m8-perms",
      title: "8. Linux File Permissions",
      tool: "ls -la / chmod",
      xp: 140,
      difficulty: "Medium",
      prompt: "Check file permissions using ls -la to spot the dangerously world-writable config file (-rw-rw-rw-), inspect it, and learn how chmod 600 fixes it.",
      hint: "Run: ls -la  then  cat config.env  (also try: chmod 600 config.env)",
      sampleCmd: "ls -la",
      flag: "FLAG{fix_perms_chmod_600}",
    },
    {
      id: "m9-sqli",
      title: "9. SQLi Defense & Safe Code",
      tool: "sqli-lesson",
      xp: 140,
      difficulty: "Medium",
      prompt: "Complete the defensive SQL injection code lesson comparing vulnerable string concatenation against safe parameterized queries. Submit the completion flag.",
      hint: "Run: sqli-lesson  (also try xss-lesson for frontend defense!)",
      sampleCmd: "sqli-lesson",
      flag: "FLAG{parameterized_queries_win}",
    },
    {
      id: "m10-jwt",
      title: "10. JWT Security Review",
      tool: "jwt-check",
      xp: 150,
      difficulty: "Medium",
      prompt: "Inspect session.jwt using jwt-check. Identify why the token is insecure (alg: none) and extract the flag inside its payload.",
      hint: "Run: jwt-check session.jwt",
      sampleCmd: "jwt-check session.jwt",
      flag: "FLAG{jwt_alg_none_detected}",
    },
  ];

  const ALL_CMDS = [
    "help", "man", "ls", "cat", "head", "tail", "wc", "strings", "echo", "cd",
    "pwd", "whoami", "id", "uname", "date", "env", "clear", "grep", "sudo",
    "chmod", "find", "ping", "ip", "ifconfig", "ss", "netstat",
    "audit-headers", "jwt-check", "sqli-lesson", "xss-lesson",
    "nmap", "subfinder", "dig", "nslookup", "dnsx", "whois", "curl", "httpx",
    "ffuf", "dirb", "gobuster", "dirsearch", "whatweb", "nikto",
    "sqlmap", "hydra", "haiti", "hashid", "base64", "md5sum", "sha256sum",
    "submit", "history", "nano", "touch", "cp", "mv", "rm",
  ];

  const state = {
    activeMissionId: MISSIONS[0].id,
    solved: loadSolved(),
    roadmapDone: loadRoadmap(),
    history: [],
    histIdx: -1,
    showHint: false,
  };

  function loadRoadmap() {
    try {
      const d = JSON.parse(localStorage.getItem(STORAGE_ROADMAP) || "[]");
      return Array.isArray(d) ? d : [];
    } catch {
      return [];
    }
  }

  function saveRoadmap() {
    try { localStorage.setItem(STORAGE_ROADMAP, JSON.stringify(state.roadmapDone)); } catch {}
  }

  function $(id) { return document.getElementById(id); }

  function loadSolved() {
    try {
      const d = JSON.parse(localStorage.getItem(STORAGE_LAB) || "[]");
      return Array.isArray(d) ? d : [];
    } catch {
      return [];
    }
  }

  function saveSolved() {
    try { localStorage.setItem(STORAGE_LAB, JSON.stringify(state.solved)); } catch {}
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // Standalone MD5 helper (matches lab hashes)
  function md5Hex(str) {
    const utf8 = new TextEncoder().encode(str);
    function rotl(x, n) { return (x << n) | (x >>> (32 - n)); }
    function add(a, b) { return (a + b) >>> 0; }
    const s = [
      7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,
      5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,
      4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,
      6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21,
    ];
    const K = new Uint32Array(64);
    for (let i = 0; i < 64; i++) K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000) >>> 0;
    const origLen = utf8.length;
    const padLen = ((56 - (origLen + 1) % 64) + 64) % 64;
    const msg = new Uint8Array(origLen + 1 + padLen + 8);
    msg.set(utf8);
    msg[origLen] = 0x80;
    const dv = new DataView(msg.buffer);
    dv.setUint32(msg.length - 8, (origLen * 8) >>> 0, true);
    dv.setUint32(msg.length - 4, Math.floor((origLen * 8) / 0x100000000) >>> 0, true);
    let a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;
    for (let off = 0; off < msg.length; off += 64) {
      const M = new Uint32Array(16);
      for (let i = 0; i < 16; i++) M[i] = dv.getUint32(off + i * 4, true);
      let A = a0, B = b0, C = c0, D = d0;
      for (let i = 0; i < 64; i++) {
        let F, g;
        if (i < 16) { F = (B & C) | (~B & D); g = i; }
        else if (i < 32) { F = (D & B) | (~D & C); g = (5 * i + 1) % 16; }
        else if (i < 48) { F = B ^ C ^ D; g = (3 * i + 5) % 16; }
        else { F = C ^ (B | ~D); g = (7 * i) % 16; }
        F = add(add(add(F >>> 0, A), K[i]), M[g]);
        A = D; D = C; C = B; B = add(B, rotl(F, s[i]));
      }
      a0 = add(a0, A); b0 = add(b0, B); c0 = add(c0, C); d0 = add(d0, D);
    }
    const out = new Uint8Array(16);
    const odv = new DataView(out.buffer);
    odv.setUint32(0, a0, true); odv.setUint32(4, b0, true);
    odv.setUint32(8, c0, true); odv.setUint32(12, d0, true);
    return Array.from(out).map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  // Ensure lab_secret hash matches md5Hex("labpass2026")
  VFS["hashes.txt"] = [
    "# Captured test hashes (lab environment only)",
    `admin_hash: ${md5Hex("password")}`,
    `lab_secret: ${md5Hex("labpass2026")}`,
    `# Hint: try \`haiti ${md5Hex("labpass2026")}\``,
    "# Test guesses with: echo -n <word> | md5sum",
    "# Candidate words: welcome, cyber2026, admin123, kalilab, labpass2026",
  ].join("\n");
  loadUserVfs();

  function identifyHash(h) {
    const clean = h.trim();
    if (/^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/.test(clean)) return ["bcrypt (Blowfish) — Hashcat mode 3200"];
    if (/^\$argon2(i|d|id)\$/.test(clean)) return ["Argon2 — modern password hash"];
    if (/^\$6\$/.test(clean)) return ["SHA-512 Crypt ($6$) — Hashcat mode 1800"];
    if (/^\$1\$/.test(clean)) return ["MD5 Crypt ($1$) — Hashcat mode 500"];
    if (/^[a-fA-F0-9]{32}$/.test(clean)) return ["MD5 — Hashcat mode 0", "NTLM — Hashcat mode 1000", "MD4 — Hashcat mode 900"];
    if (/^[a-fA-F0-9]{40}$/.test(clean)) return ["SHA-1 — Hashcat mode 100", "RIPEMD-160 — Hashcat mode 6000"];
    if (/^[a-fA-F0-9]{64}$/.test(clean)) return ["SHA-256 — Hashcat mode 1400", "SHA3-256 — Hashcat mode 17400"];
    if (/^[a-fA-F0-9]{96}$/.test(clean)) return ["SHA-384 — Hashcat mode 10800"];
    if (/^[a-fA-F0-9]{128}$/.test(clean)) return ["SHA-512 — Hashcat mode 1700", "Whirlpool — Hashcat mode 6100"];
    return [];
  }

  // ---------- Terminal Rendering ----------
  function appendTerm(text, cls = "", echoCmd = null) {
    const out = $("terminalOutput");
    if (echoCmd !== null) {
      const p = document.createElement("div");
      p.className = "term-line";
      p.innerHTML = `<span class="term-prompt-echo">kali@lab:~$</span><span class="term-cmd-echo">${esc(echoCmd)}</span>`;
      out.appendChild(p);
    }
    if (text !== "") {
      const d = document.createElement("div");
      d.className = `term-line ${cls}`;
      d.textContent = text;
      out.appendChild(d);
    }
    out.scrollTop = out.scrollHeight;
  }

  async function sha256Hex(str) {
    if (window.crypto && crypto.subtle) {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    if (typeof crypto !== "undefined" && crypto.subtle) {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    return null;
  }

  function stripQuotes(s) {
    return s.replace(/^["']|["']$/g, "");
  }

  // ---------- nano Modal Editor ----------
  function openNano(fname = "my-notes.txt") {
    const modal = $("nanoModal");
    if (!modal) {
      appendTerm("nano editor modal unavailable.", "term-err");
      return;
    }
    const cleanName = (fname || "my-notes.txt").trim();
    $("nanoTitle").textContent = cleanName;
    $("nanoFilename").value = cleanName;
    $("nanoContent").value = VFS[cleanName] !== undefined ? VFS[cleanName] : "";
    modal.classList.remove("hidden");
    setTimeout(() => $("nanoContent").focus(), 40);
  }

  function closeNano() {
    const modal = $("nanoModal");
    if (modal) modal.classList.add("hidden");
  }

  // ---------- Command Execution ----------
  async function execCommand(raw) {
    const line = raw.trim();
    if (!line) { appendTerm("", "", ""); return; }
    state.history.push(line);
    state.histIdx = state.history.length;

    // Redirection support: echo "text" > file.txt   OR   echo "text" >> file.txt
    const redirMatch = line.match(/^echo\s+(.*?)\s*(>>?)\s*([A-Za-z0-9._-]+)$/);
    if (redirMatch) {
      let content = redirMatch[1].trim();
      const op = redirMatch[2];
      const fname = redirMatch[3];
      if (content.startsWith("-n ")) content = content.slice(3).trim();
      content = stripQuotes(content);
      const next = op === ">>" && VFS[fname] !== undefined
        ? (VFS[fname] ? `${VFS[fname]}\n${content}` : content)
        : content;
      saveUserFile(fname, next);
      appendTerm(`Saved to ${fname} (${next.length} bytes). Read with: cat ${fname}`, "term-ok", line);
      return;
    }

    // Multi-stage pipe engine (supports echo, cat, grep, head, tail, wc, base64, md5sum, sha256sum, strings)
    if (line.includes("|")) {
      const stages = line.split("|").map((s) => s.trim()).filter(Boolean);
      let data = null;
      let err = null;
      for (const stage of stages) {
        const sp = stage.replace(/^sudo\s+/, "").split(/\s+/);
        const sc = (sp[0] || "").toLowerCase();
        const sa = sp.slice(1);
        if (sc === "echo") {
          let txt = stage.replace(/^sudo\s+/, "").slice(4).trim();
          if (txt.startsWith("-n ")) txt = txt.slice(3).trim();
          data = stripQuotes(txt);
        } else if (sc === "cat") {
          const fname = sa.find((a) => !a.startsWith("-"));
          if (!fname || !VFS[fname]) { err = `cat: ${fname || ""}: No such file`; break; }
          data = VFS[fname];
        } else if (sc === "strings") {
          const fname = sa[0];
          if (data === null) {
            if (!fname || !VFS[fname]) { err = `strings: ${fname || ""}: No such file`; break; }
            data = VFS[fname];
          }
          data = data.split("\n").filter((l) => l.trim().length >= 4).join("\n");
        } else if (sc === "grep") {
          const ci = sa.includes("-i");
          const clean = sa.filter((a) => !a.startsWith("-"));
          const pat = stripQuotes(clean[0] || "");
          if (data === null) {
            const fname = clean[1];
            if (!fname || !VFS[fname]) { err = `grep: ${fname || ""}: No such file`; break; }
            data = VFS[fname];
          }
          data = data.split("\n").filter((l) =>
            ci ? l.toLowerCase().includes(pat.toLowerCase()) : l.toLowerCase().includes(pat.toLowerCase())
          ).join("\n");
        } else if (sc === "head") {
          let n = 10;
          const nIdx = sa.indexOf("-n");
          if (nIdx !== -1 && sa[nIdx + 1]) n = Number(sa[nIdx + 1]) || 10;
          if (data === null) { err = "head: missing input"; break; }
          data = data.split("\n").slice(0, n).join("\n");
        } else if (sc === "tail") {
          let n = 10;
          const nIdx = sa.indexOf("-n");
          if (nIdx !== -1 && sa[nIdx + 1]) n = Number(sa[nIdx + 1]) || 10;
          if (data === null) { err = "tail: missing input"; break; }
          data = data.split("\n").slice(-n).join("\n");
        } else if (sc === "wc") {
          if (data === null) { err = "wc: missing input"; break; }
          const linesCount = data === "" ? 0 : data.split("\n").length;
          const wordsCount = data.trim() === "" ? 0 : data.trim().split(/\s+/).length;
          if (sa.includes("-l")) data = String(linesCount);
          else if (sa.includes("-w")) data = String(wordsCount);
          else data = `  ${linesCount}   ${wordsCount}  ${data.length}`;
        } else if (sc === "md5sum") {
          data = `${md5Hex(data || "")}  -`;
        } else if (sc === "sha256sum") {
          const h = await sha256Hex(data || "");
          if (!h) { err = "sha256sum unavailable in this browser context"; break; }
          data = `${h}  -`;
        } else if (sc === "base64") {
          const dec = sa.includes("-d") || sa.includes("--decode");
          try {
            data = dec
              ? decodeURIComponent(escape(atob((data || "").trim())))
              : btoa(unescape(encodeURIComponent(data || "")));
          } catch {
            err = "base64: invalid input";
            break;
          }
        } else {
          err = `pipe stage '${sc}' is not supported in this sandbox (try grep, head, tail, wc, md5sum, sha256sum, base64).`;
          break;
        }
      }
      if (err) appendTerm(err, "term-err", line);
      else appendTerm(data || "(empty output)", data ? "term-ok" : "term-dim", line);
      return;
    }

    // Transparently allow `sudo <command>` just like Kali Linux
    let effective = line;
    if (/^sudo\s+/i.test(effective)) {
      effective = effective.replace(/^sudo\s+/i, "").trim();
      if (!effective) {
        appendTerm("usage: sudo <command>", "term-warn", line);
        return;
      }
    }

    const parts = effective.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    switch (cmd) {
      case "clear":
      case "cls":
        $("terminalOutput").innerHTML = "";
        return;

      case "help":
      case "man":
        appendTerm([
          "Simulated Kali Lab Commands (100% offline, safe virtual target):",
          "  File & Log Tools:",
          "    ls [-la] | cat <file> | head [-n N] <file> | tail [-n N] <file>",
          "    wc [-l] <file> | strings <file> | grep <pattern> <file> | echo <text>",
          "    chmod 600 <file> | find / -perm -4000 | cd | pwd | whoami | id | date | env",
          "  Network & Recon (virtual 10.10.10.5 / lab.local):",
          "    sudo nmap -sV 10.10.10.5 | ping 10.10.10.5 | ip a | ifconfig | ss -tulpn",
          "    subfinder -d lab.local | dig TXT secret.lab.local | whois lab.local",
          "  Web Security & Defense:",
          "    curl [-I] http://10.10.10.5[/path] | ffuf | dirb | gobuster | whatweb | nikto",
          "    audit-headers http://10.10.10.5 | jwt-check session.jwt | sqli-lesson | xss-lesson",
          "  Crypto & Real Tools (works on ANY input!):",
          "    haiti <hash> | base64 [-d] <text> | md5sum <file> | sha256sum <file>",
          "    echo -n <text> | md5sum   (pipes supported! e.g. cat access.log | grep 401 | wc -l)",
          "  Lab:",
          "    submit <flag> | history | clear",
        ].join("\n"), "", line);
        return;

      case "echo": {
        let txt = effective.slice(4).trim();
        if (txt.startsWith("-n ")) txt = txt.slice(3).trim();
        appendTerm(stripQuotes(txt), "", line);
        return;
      }

      case "cd":
        appendTerm("", "", line);
        return;

      case "date":
        appendTerm(new Date().toString(), "", line);
        return;

      case "env":
        appendTerm("USER=kali\nHOME=/home/kali\nSHELL=/bin/zsh\nLAB_TARGET=10.10.10.5\nLAB_DOMAIN=lab.local", "", line);
        return;

      case "mkdir":
        appendTerm(`(simulated) mkdir: folder noted in session workspace.`, "term-dim", line);
        return;

      case "touch": {
        const f = args[0];
        if (!f) { appendTerm("usage: touch <filename>", "term-warn", line); return; }
        if (VFS[f] === undefined) saveUserFile(f, "");
        appendTerm(`Created ${f}. Edit it anytime with: nano ${f}`, "term-ok", line);
        return;
      }

      case "nano":
      case "vi":
      case "vim":
        appendTerm(`Opening ${args[0] || "my-notes.txt"} in built-in nano editor…`, "term-ok", line);
        openNano(args[0] || "my-notes.txt");
        return;

      case "cp": {
        const [src, dst] = args;
        if (!src || !dst) { appendTerm("usage: cp <source> <dest>", "term-warn", line); return; }
        if (VFS[src] === undefined) { appendTerm(`cp: cannot stat '${src}': No such file`, "term-err", line); return; }
        saveUserFile(dst, VFS[src]);
        appendTerm(`Copied ${src} -> ${dst}`, "term-ok", line);
        return;
      }

      case "mv": {
        const [src, dst] = args;
        if (!src || !dst) { appendTerm("usage: mv <source> <dest>", "term-warn", line); return; }
        if (VFS[src] === undefined) { appendTerm(`mv: cannot stat '${src}': No such file`, "term-err", line); return; }
        if (CORE_FILES.has(src)) { appendTerm(`mv: protected lab file '${src}' cannot be moved (try: cp ${src} ${dst}).`, "term-warn", line); return; }
        saveUserFile(dst, VFS[src]);
        deleteUserFile(src);
        appendTerm(`Moved ${src} -> ${dst}`, "term-ok", line);
        return;
      }

      case "rm": {
        const target = args.find((a) => !a.startsWith("-"));
        if (!target) { appendTerm("usage: rm <filename>", "term-warn", line); return; }
        if (CORE_FILES.has(target)) { appendTerm(`rm: '${target}' is a protected training lab file.`, "term-warn", line); return; }
        if (VFS[target] === undefined) { appendTerm(`rm: cannot remove '${target}': No such file`, "term-err", line); return; }
        deleteUserFile(target);
        appendTerm(`Removed ${target}`, "term-ok", line);
        return;
      }

      case "ping": {
        const tgt = args.find((a) => !a.startsWith("-")) || "10.10.10.5";
        if (["10.10.10.5", "lab.local", "10.10.10.1", "127.0.0.1", "localhost"].some((h) => tgt.includes(h))) {
          const ip = tgt.includes("127.") || tgt.includes("localhost")
            ? "127.0.0.1"
            : (tgt === "10.10.10.1" ? "10.10.10.1" : "10.10.10.5");
          appendTerm([
            `PING ${tgt} (${ip}) 56(84) bytes of data (simulated).`,
            `64 bytes from ${ip}: icmp_seq=1 ttl=64 time=1.42 ms`,
            `64 bytes from ${ip}: icmp_seq=2 ttl=64 time=1.18 ms`,
            `64 bytes from ${ip}: icmp_seq=3 ttl=64 time=1.31 ms`,
            `--- ${tgt} ping statistics ---`,
            "3 packets transmitted, 3 received, 0% packet loss, time 2003ms",
          ].join("\n"), "term-ok", line);
        } else {
          appendTerm(`ping (simulated): only lab hosts (10.10.10.5, lab.local, 10.10.10.1) are reachable.`, "term-warn", line);
        }
        return;
      }

      case "ip":
      case "ifconfig":
        appendTerm([
          "eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500",
          "    inet 10.10.10.21/24  brd 10.10.10.255  scope global eth0",
          "lo: flags=73<UP,LOOPBACK,RUNNING>  mtu 65536",
          "    inet 127.0.0.1/8  scope host lo",
          "(simulated lab interface — target is 10.10.10.5)",
        ].join("\n"), "", line);
        return;

      case "ss":
      case "netstat":
        appendTerm([
          "State   Recv-Q  Send-Q  Local Address:Port   Peer Address:Port  Process",
          "LISTEN  0       128     127.0.0.1:8080       0.0.0.0:*          lab-proxy",
          "LISTEN  0       64      0.0.0.0:22           0.0.0.0:*          sshd",
          "(simulated local sockets)",
        ].join("\n"), "", line);
        return;

      case "head":
      case "tail": {
        let n = 5;
        const nIdx = args.indexOf("-n");
        if (nIdx !== -1 && args[nIdx + 1]) n = Number(args[nIdx + 1]) || 5;
        const fname = args.filter((a, i) => !a.startsWith("-") && i !== nIdx + 1)[0];
        if (!fname || !VFS[fname]) { appendTerm(`${cmd}: ${fname || ""}: No such file (try: ls)`, "term-err", line); return; }
        const arr = VFS[fname].split("\n");
        appendTerm((cmd === "head" ? arr.slice(0, n) : arr.slice(-n)).join("\n"), "", line);
        return;
      }

      case "wc": {
        const fname = args.find((a) => !a.startsWith("-"));
        if (!fname || !VFS[fname]) { appendTerm(`wc: ${fname || ""}: No such file`, "term-err", line); return; }
        const content = VFS[fname];
        const l = content.split("\n").length;
        const w = content.trim().split(/\s+/).length;
        if (args.includes("-l")) appendTerm(`${l} ${fname}`, "", line);
        else if (args.includes("-w")) appendTerm(`${w} ${fname}`, "", line);
        else appendTerm(`  ${l}   ${w}  ${content.length} ${fname}`, "", line);
        return;
      }

      case "strings": {
        const fname = args[0];
        if (!fname || !VFS[fname]) { appendTerm(`strings: ${fname || ""}: No such file`, "term-err", line); return; }
        appendTerm(VFS[fname].split("\n").filter((l) => l.trim().length >= 4).join("\n"), "", line);
        return;
      }

      case "md5sum": {
        const fname = args[0];
        if (!fname) { appendTerm("usage: md5sum <file>  OR  echo -n <text> | md5sum", "term-warn", line); return; }
        if (VFS[fname]) appendTerm(`${md5Hex(VFS[fname])}  ${fname}`, "term-ok", line);
        else appendTerm(`md5sum: ${fname}: No such file (for text use: echo -n ${fname} | md5sum)`, "term-err", line);
        return;
      }

      case "sha256sum": {
        const fname = args[0];
        if (!fname) { appendTerm("usage: sha256sum <file>  OR  echo -n <text> | sha256sum", "term-warn", line); return; }
        if (VFS[fname]) {
          const h = await sha256Hex(VFS[fname]);
          appendTerm(h ? `${h}  ${fname}` : "sha256sum unavailable in this browser context", h ? "term-ok" : "term-err", line);
        } else {
          appendTerm(`sha256sum: ${fname}: No such file (for text use: echo -n ${fname} | sha256sum)`, "term-err", line);
        }
        return;
      }

      case "whatweb":
      case "wappalyzer":
        appendTerm([
          "http://10.10.10.5 [200 OK] nginx[1.26.2], X-Powered-By[LabDemo/1.0],",
          "Title[Lab Portal (10.10.10.5)], MissingHeaders[CSP, HSTS, X-Frame-Options]",
          "Tip: run `audit-headers http://10.10.10.5` for a full defensive grade.",
        ].join("\n"), "", line);
        return;

      case "nikto":
        appendTerm([
          "- Nikto (simulated defensive summary) — Target: http://10.10.10.5",
          "+ Server: nginx/1.26.2",
          "+ Missing Strict-Transport-Security & Content-Security-Policy headers",
          "+ /robots.txt found — inspect with: curl http://10.10.10.5/robots.txt",
          "+ /backup/: Directory indexing enabled (disable autoindex in nginx!)",
          "+ /.git/HEAD: Exposed repository metadata (block dotfiles in web server config!)",
        ].join("\n"), "term-warn", line);
        return;

      case "sqlmap":
        appendTerm([
          "Educational notice: Active SQL exploitation tools are not simulated against live targets.",
          "To learn how SQL injection happens and how to prevent it, run:  sqli-lesson",
        ].join("\n"), "term-warn", line);
        return;

      case "hydra":
        appendTerm([
          "Educational notice: Live brute-forcing is not run in this sandbox.",
          "Blue-team tip: inspect repeated 401 login failures in `access.log` with:  grep 401 access.log",
        ].join("\n"), "term-warn", line);
        return;

      case "ls":
        if (args.some((a) => a.includes("l"))) {
          const rows = Object.keys(VFS).map((name) => {
            const m = FILE_META[name] || { perm: "-rw-r--r--", owner: "kali kali", size: VFS[name].length };
            const warn = name === "config.env" ? "  <-- WARNING: world-writable!" : "";
            return `${m.perm} 1 ${m.owner.padEnd(10)} ${String(m.size).padStart(5)} Dec 19 17:15 ${name}${warn}`;
          });
          appendTerm(`total ${rows.length}\n${rows.join("\n")}`, "", line);
        } else {
          appendTerm(Object.keys(VFS).join("   "), "", line);
        }
        return;

      case "chmod": {
        const mode = args[0];
        const target = args[1];
        if (!mode || !target) { appendTerm("usage: chmod <mode> <file> (e.g. chmod 600 config.env)", "term-warn", line); return; }
        if (!VFS[target]) { appendTerm(`chmod: cannot access '${target}': No such file`, "term-err", line); return; }
        if (target === "config.env" && mode === "600") {
          FILE_META["config.env"].perm = "-rw-------";
          appendTerm("✅ Updated config.env permissions to -rw------- (owner read/write only). Great defense!\nCheck `cat config.env` for the mission flag.", "term-ok", line);
        } else {
          appendTerm(`(simulated) chmod ${mode} ${target} applied.`, "", line);
        }
        return;
      }

      case "find":
        appendTerm([
          "Simulated SUID/SGID Audit (find / -perm -4000 2>/dev/null):",
          "/usr/bin/passwd      (expected OS binary)",
          "/usr/bin/sudo        (expected OS binary)",
          "/usr/bin/su          (expected OS binary)",
          "Defense tip: Never leave custom scripts/interpreters with the SUID bit set.",
        ].join("\n"), "", line);
        return;

      case "audit-headers":
        appendTerm([
          "=== Defensive HTTP Header Audit: http://10.10.10.5 (simulated) ===",
          "Grade: D (missing key security headers)",
          "",
          "  [OK]   Content-Type: text/plain; charset=utf-8",
          "  [WARN] X-Powered-By: LabDemo/1.0  -> Remove to reduce fingerprinting",
          "  [MISS] Strict-Transport-Security: max-age=31536000; includeSubDomains",
          "  [MISS] Content-Security-Policy: default-src 'self'",
          "  [MISS] X-Content-Type-Options: nosniff",
          "  [MISS] X-Frame-Options: DENY",
          "",
          "Remediation: Add the 4 missing headers in nginx/Apache config to reach Grade A.",
          "Completion flag: FLAG{headers_hardened_grade_a}",
        ].join("\n"), "term-ok", line);
        return;

      case "jwt-check": {
        const file = args[0] || "session.jwt";
        if (!VFS[file]) { appendTerm(`jwt-check: ${file}: No such file`, "term-err", line); return; }
        const tok = VFS[file].trim();
        try {
          const parts = tok.split(".");
          const dec = (s) => JSON.parse(atob(s.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(s.length / 4) * 4, "=")));
          const header = dec(parts[0]);
          const payload = dec(parts[1]);
          const issues = [];
          if (String(header.alg).toLowerCase() === "none") issues.push('CRITICAL: Algorithm is "none" (unsigned token can be forged!).');
          if (!parts[2]) issues.push("CRITICAL: Missing signature component.");
          if (!payload.exp) issues.push("WARN: Missing `exp` (expiration) claim.");
          appendTerm([
            `=== JWT Inspection: ${file} ===`,
            `Header : ${JSON.stringify(header)}`,
            `Payload: ${JSON.stringify(payload)}`,
            "",
            "Security Findings:",
            ...issues.map((x) => `  - ${x}`),
            "",
            "Fix: Enforce RS256/EdDSA or strong HS256 secret, reject alg=none, and always set `exp`.",
          ].join("\n"), issues.length ? "term-warn" : "term-ok", line);
        } catch {
          appendTerm("jwt-check: invalid JWT format", "term-err", line);
        }
        return;
      }

      case "sqli-lesson":
        appendTerm([
          "=== SQL Injection Defense Lesson ===",
          "",
          "[VULNERABLE — string concatenation]:",
          '  query = "SELECT * FROM users WHERE user = \'" + user_input + "\'"',
          "  Risk: Attacker input can alter SQL structure and bypass logic.",
          "",
          "[SAFE — parameterized query / prepared statement]:",
          '  cursor.execute("SELECT * FROM users WHERE user = %s", (user_input,))',
          "  Why safe: The database treats input strictly as DATA, never as SQL code.",
          "",
          "Extra defenses: least-privilege DB account, ORM safety, input validation.",
          "Completion flag: FLAG{parameterized_queries_win}",
        ].join("\n"), "term-ok", line);
        return;

      case "xss-lesson":
        appendTerm([
          "=== Cross-Site Scripting (XSS) Defense Lesson ===",
          "",
          "[VULNERABLE]:",
          "  element.innerHTML = userComment;   // Executes injected <script>/event handlers",
          "",
          "[SAFE]:",
          "  element.textContent = userComment; // Renders strictly as plain text",
          "",
          "Extra defenses:",
          "  1) Context-aware output encoding (HTML / JS / URL).",
          "  2) Strong Content-Security-Policy (CSP) header.",
          "  3) HttpOnly + Secure + SameSite cookies to protect session tokens.",
        ].join("\n"), "term-ok", line);
        return;

      case "pwd":
        appendTerm("/home/kali/engagement", "", line);
        return;

      case "whoami":
        appendTerm("kali", "", line);
        return;

      case "id":
        appendTerm("uid=1000(kali) gid=1000(kali) groups=1000(kali),27(sudo)", "", line);
        return;

      case "uname":
        appendTerm("Linux practice-lab 6.12.0-kali-amd64 x86_64 GNU/Linux (simulated)", "", line);
        return;

      case "history":
        appendTerm(state.history.map((h, i) => `  ${i + 1}  ${h}`).join("\n"), "", line);
        return;

      case "cat": {
        const file = args[0];
        if (!file) { appendTerm("usage: cat <filename>", "term-err", line); return; }
        if (VFS[file]) appendTerm(VFS[file], "", line);
        else appendTerm(`cat: ${file}: No such file (try: ls)`, "term-err", line);
        return;
      }

      case "grep": {
        const cleanArgs = args.filter((a) => !a.startsWith("-"));
        const pat = (cleanArgs[0] || "").replace(/^["']|["']$/g, "");
        const file = cleanArgs[1];
        if (!pat || !file) { appendTerm("usage: grep <pattern> <file>", "term-err", line); return; }
        if (!VFS[file]) { appendTerm(`grep: ${file}: No such file`, "term-err", line); return; }
        const matches = VFS[file].split("\n").filter((l) => l.toLowerCase().includes(pat.toLowerCase()));
        appendTerm(matches.length ? matches.join("\n") : "(no matches)", matches.length ? "" : "term-dim", line);
        return;
      }

      case "nmap": {
        const joined = args.join(" ");
        if (!joined) { appendTerm("usage: nmap [-sn|-F|-sV|-p-] <target> (try: nmap -sV 10.10.10.5)", "term-warn", line); return; }
        if (joined.includes("-sn") || joined.includes("10.10.10.0/24")) {
          appendTerm([
            "Starting Nmap 7.95 (simulated) at 2026-12-19 17:15 IST",
            "Nmap scan report for 10.10.10.1 — Host is up (0.0012s latency).",
            "Nmap scan report for lab.local (10.10.10.5) — Host is up (0.0021s latency).",
            "Nmap scan report for 10.10.10.21 — Host is up (0.0034s latency).",
            "Nmap done: 256 IP addresses (3 hosts up) scanned in 1.12 seconds",
          ].join("\n"), "", line);
          return;
        }
        if (joined.includes("10.10.10.5") || joined.includes("lab.local") || joined.includes("target")) {
          const isVersion = joined.includes("-sV") || joined.includes("-sC") || joined.includes("-A") || joined.includes("-p-");
          const lines = [
            "Starting Nmap 7.95 (simulated) at 2026-12-19 17:15 IST",
            "Nmap scan report for lab.local (10.10.10.5)",
            "Host is up (0.0024s latency).",
            "",
            isVersion
              ? "PORT     STATE SERVICE VERSION"
              : "PORT     STATE SERVICE",
            isVersion
              ? "22/tcp   open  ssh     OpenSSH 9.6p1 Debian"
              : "22/tcp   open  ssh",
            isVersion
              ? "80/tcp   open  http    nginx 1.26.2"
              : "80/tcp   open  http",
            isVersion
              ? "8443/tcp open  http    LabInfoSvc 1.0 (Banner: FLAG{nmap_service_8443})"
              : "8443/tcp open  https-alt",
            "",
            isVersion
              ? "Nmap done: 1 IP address (1 host up) scanned in 2.41 seconds"
              : "Hint: add -sV to inspect service versions & banners!",
          ];
          appendTerm(lines.join("\n"), "", line);
          return;
        }
        appendTerm(`Nmap (simulated): Only authorized virtual target 10.10.10.5 / lab.local is reachable in this sandbox.`, "term-warn", line);
        return;
      }

      case "subfinder":
      case "dnsx": {
        const joined = args.join(" ");
        if (!joined.includes("lab.local")) {
          appendTerm("Try: subfinder -d lab.local", "term-warn", line);
          return;
        }
        appendTerm([
          "[INF] Enumerating subdomains for lab.local (simulated)...",
          "www.lab.local",
          "api.lab.local",
          "mail.lab.local",
          "secret.lab.local",
          "[INF] Found 4 subdomains. Try: dig TXT secret.lab.local",
        ].join("\n"), "term-ok", line);
        return;
      }

      case "dig":
      case "nslookup": {
        const joined = args.join(" ").toLowerCase();
        if (joined.includes("secret.lab.local")) {
          appendTerm([
            ";; ANSWER SECTION (simulated):",
            "secret.lab.local.  300  IN  A    10.10.10.5",
            'secret.lab.local.  300  IN  TXT  "FLAG{dns_txt_recon_ok}"',
          ].join("\n"), "term-ok", line);
          return;
        }
        if (joined.includes("lab.local")) {
          appendTerm([
            ";; ANSWER SECTION (simulated):",
            "lab.local.       300  IN  A    10.10.10.5",
            "lab.local.       300  IN  MX   10 mail.lab.local.",
            'lab.local.       300  IN  TXT  "v=spf1 mx -all"',
            "Hint: enumerate subdomains with `subfinder -d lab.local`",
          ].join("\n"), "", line);
          return;
        }
        appendTerm("Try: dig TXT lab.local  or  dig TXT secret.lab.local", "term-warn", line);
        return;
      }

      case "whois":
        appendTerm([
          "Domain Name: LAB.LOCAL (simulated)",
          "Registrar: Virtual Training Registry",
          "Status: authorized-sandbox-only",
          "Name Server: ns1.lab.local",
          "Contact: security@lab.local",
        ].join("\n"), "", line);
        return;

      case "curl":
      case "httpx": {
        const urlArg = args.find((a) => !a.startsWith("-")) || "";
        const headersOnly = args.includes("-I") || args.includes("-i");
        if (!urlArg.includes("10.10.10.5") && !urlArg.includes("lab.local")) {
          appendTerm("Sandbox only serves http://10.10.10.5 (try: curl -I http://10.10.10.5)", "term-warn", line);
          return;
        }
        const pathMatch = urlArg.match(/^https?:\/\/[^/]+(\/.*)?$/);
        const p = (pathMatch && pathMatch[1]) || "/";
        const body = WEB_PAGES[p];
        if (!body) {
          appendTerm(`HTTP/1.1 404 Not Found\nServer: nginx/1.26.2\n\nPath ${p} not found.`, "term-warn", line);
          return;
        }
        const headers = [
          "HTTP/1.1 200 OK",
          "Server: nginx/1.26.2",
          "Content-Type: text/plain; charset=utf-8",
          "X-Powered-By: LabDemo/1.0",
          "# Audit note: missing Strict-Transport-Security & Content-Security-Policy headers",
        ].join("\n");
        appendTerm(headersOnly ? headers : `${headers}\n\n${body}`, "", line);
        return;
      }

      case "ffuf":
      case "dirb":
      case "gobuster":
      case "dirsearch": {
        const joined = args.join(" ");
        if (!joined.includes("10.10.10.5") && !joined.includes("lab.local")) {
          appendTerm(`Try: ${cmd} -u http://10.10.10.5/FUZZ`, "term-warn", line);
          return;
        }
        appendTerm([
          "        /'___\\  /'___\\           /'___\\",
          "       /\\ \\__/ /\\ \\__/  __  __  /\\ \\__/",
          "   Simulated ffuf scan against http://10.10.10.5/FUZZ",
          "",
          "robots.txt     [Status: 200, Size: 94]   <- check with curl!",
          "login          [Status: 200, Size: 68]",
          "health         [Status: 200, Size: 27]",
          "backup         [Status: 200, Size: 118]  <- directory listing",
          "admin          [Status: 403, Size: 48]",
          ".git/HEAD      [Status: 200, Size: 53]   <- exposed metadata!",
        ].join("\n"), "", line);
        return;
      }

      case "haiti":
      case "hashid": {
        const hash = args[0];
        if (!hash) { appendTerm("usage: haiti <hash>", "term-err", line); return; }
        const matches = identifyHash(hash);
        if (!matches.length) appendTerm("No common hash format matched.", "term-warn", line);
        else appendTerm(`Possible hash types:\n  - ${matches.join("\n  - ")}`, "term-ok", line);
        return;
      }

      case "base64": {
        const decode = args[0] === "-d" || args[0] === "--decode";
        const val = (decode ? args.slice(1) : args).join(" ");
        if (!val) { appendTerm("usage: base64 [-d] <string>", "term-err", line); return; }
        try {
          const res = decode
            ? decodeURIComponent(escape(atob(val.trim())))
            : btoa(unescape(encodeURIComponent(val)));
          appendTerm(res, "term-ok", line);
        } catch {
          appendTerm("base64: invalid input", "term-err", line);
        }
        return;
      }

      case "submit": {
        const answer = args.join(" ").trim();
        if (!answer) { appendTerm("usage: submit <flag-or-answer>", "term-err", line); return; }
        checkAnswer(answer, true);
        return;
      }

      default:
        appendTerm(`${cmd}: command not found in sandbox. Type 'help' to see available tools.`, "term-err", line);
    }
  }

  // ---------- Missions UI ----------
  function checkAnswer(rawAns, fromTerm = false) {
    const ans = rawAns.trim();
    const active = MISSIONS.find((x) => x.id === state.activeMissionId);
    const matchFn = (m) => (m.caseSensitive ? ans === m.flag : ans.toLowerCase() === m.flag.toLowerCase());
    const matched = (active && matchFn(active)) ? active : MISSIONS.find(matchFn);
    if (matched) {
      const already = state.solved.includes(matched.id);
      if (!already) {
        state.solved.push(matched.id);
        saveSolved();
        window.dispatchEvent(new Event("ht-progress-updated"));
      }
      state.activeMissionId = matched.id;
      renderLab();
      const msg = already
        ? `✅ Correct! "${matched.title}" is already solved.`
        : `✅ Correct! Mission "${matched.title}" solved (+${matched.xp} XP)!`;
      if (fromTerm) appendTerm(msg, "term-ok", `submit ${ans}`);
      else appendTerm(msg, "term-ok");
    } else {
      const title = active ? active.title : "current mission";
      if (fromTerm) appendTerm(`❌ Incorrect answer for "${title}". Try again or toggle Hint.`, "term-err", `submit ${ans}`);
      else appendTerm(`❌ Incorrect answer for "${title}". Check the hint if stuck!`, "term-err");
    }
  }

  function renderLab() {
    const xp = MISSIONS.filter((m) => state.solved.includes(m.id)).reduce((s, m) => s + m.xp, 0);
    $("labProgressPill").textContent = `${state.solved.length}/${MISSIONS.length}`;
    $("labXpBadge").textContent = `${xp} XP`;
    $("labProgressBar").style.width = `${Math.round((state.solved.length / MISSIONS.length) * 100)}%`;

    const list = $("labMissionList");
    list.innerHTML = MISSIONS.map((m) => {
      const isSolved = state.solved.includes(m.id);
      const isActive = m.id === state.activeMissionId;
      return `
        <button class="mission-btn ${isActive ? "active" : ""} ${isSolved ? "solved" : ""}" data-mid="${m.id}">
          <div>
            <span class="mission-meta-title">${esc(m.title)}</span>
            <span class="mission-meta-sub">${esc(m.tool)} · ${m.xp} XP</span>
          </div>
          <span class="mission-status-icon">${isSolved ? "✅" : "○"}</span>
        </button>
      `;
    }).join("");

    list.querySelectorAll(".mission-btn").forEach((b) => {
      b.addEventListener("click", () => {
        state.activeMissionId = b.dataset.mid;
        state.showHint = false;
        renderLab();
      });
    });

    const m = MISSIONS.find((x) => x.id === state.activeMissionId) || MISSIONS[0];
    const isSolved = state.solved.includes(m.id);
    const card = $("labActiveMission");
    card.innerHTML = `
      <div class="lab-mission-head">
        <div>
          <span class="modal-cat">${esc(m.tool)} · ${esc(m.difficulty)} · ${m.xp} XP</span>
          <h2>${esc(m.title)} ${isSolved ? '<span class="mini-badge green" style="vertical-align:middle">Solved</span>' : ""}</h2>
        </div>
        <button class="btn-ghost" id="toggleHintBtn">${state.showHint ? "Hide Hint" : "Show Hint"}</button>
      </div>
      <p>${esc(m.prompt)}</p>
      ${m.sampleCmd ? `<div class="lab-hint-row"><span class="hint">Starter command:</span><button type="button" class="chip-btn" id="runSampleCmdBtn" style="font-family:var(--mono)">▶ Run: ${esc(m.sampleCmd)}</button></div>` : ""}
      ${state.showHint ? `<div class="lab-hint-box"><strong>Hint:</strong> ${esc(m.hint)}</div>` : ""}
      <form id="flagSubmitForm" class="lab-flag-row">
        <input type="text" id="flagInput" placeholder="Paste flag or answer here…" value="${isSolved ? esc(m.flag) : ""}" />
        <button type="submit" class="btn-primary">Verify Answer</button>
      </form>
    `;

    const sampleBtn = $("runSampleCmdBtn");
    if (sampleBtn && m.sampleCmd) {
      sampleBtn.addEventListener("click", () => {
        execCommand(m.sampleCmd);
        $("terminalInput").focus();
      });
    }
    $("toggleHintBtn").addEventListener("click", () => {
      state.showHint = !state.showHint;
      renderLab();
    });
    $("flagSubmitForm").addEventListener("submit", (e) => {
      e.preventDefault();
      checkAnswer($("flagInput").value, false);
    });
  }

  // ---------- Wire Events ----------
  const termForm = $("terminalForm");
  const termInput = $("terminalInput");
  if (!termForm || !termInput) return;

  termForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const val = termInput.value;
    termInput.value = "";
    await execCommand(val);
  });

  termInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
      if (state.history.length && state.histIdx > 0) {
        state.histIdx--;
        termInput.value = state.history[state.histIdx];
        e.preventDefault();
      }
    } else if (e.key === "ArrowDown") {
      if (state.histIdx < state.history.length - 1) {
        state.histIdx++;
        termInput.value = state.history[state.histIdx];
      } else {
        state.histIdx = state.history.length;
        termInput.value = "";
      }
      e.preventDefault();
    } else if (e.key === "Tab") {
      const val = termInput.value;
      const parts = val.split(/\s+/);
      if (parts.length === 1) {
        const hit = ALL_CMDS.find((c) => c.startsWith(parts[0].toLowerCase()));
        if (hit) { termInput.value = hit + " "; e.preventDefault(); }
      } else {
        const last = parts[parts.length - 1];
        const fhit = Object.keys(VFS).find((f) => f.startsWith(last));
        if (fhit) {
          parts[parts.length - 1] = fhit;
          termInput.value = parts.join(" ");
          e.preventDefault();
        }
      }
    }
  });

  $("labShowHelpBtn").addEventListener("click", () => execCommand("help"));
  $("labClearTermBtn").addEventListener("click", () => { $("terminalOutput").innerHTML = ""; });
  function renderRoadmap() {
    const grid = $("roadmapGrid");
    const pill = $("roadmapPill");
    if (!grid || !pill) return;
    const total = ROADMAP.reduce((s, p) => s + p.items.length, 0);
    pill.textContent = `${state.roadmapDone.length}/${total} done`;
    grid.innerHTML = ROADMAP.map((phase) => `
      <div class="roadmap-card">
        <h3>${esc(phase.phase)}</h3>
        ${phase.items.map((it) => {
          const checked = state.roadmapDone.includes(it.id);
          return `
            <label class="roadmap-item ${checked ? "done" : ""}">
              <input type="checkbox" data-rid="${it.id}" ${checked ? "checked" : ""} />
              <span>${esc(it.text)}</span>
            </label>
          `;
        }).join("")}
      </div>
    `).join("");

    grid.querySelectorAll("[data-rid]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = cb.dataset.rid;
        if (cb.checked) {
          if (!state.roadmapDone.includes(id)) state.roadmapDone.push(id);
        } else {
          state.roadmapDone = state.roadmapDone.filter((x) => x !== id);
        }
        saveRoadmap();
        renderRoadmap();
        window.dispatchEvent(new Event("ht-progress-updated"));
      });
    });
  }

  $("labResetProgressBtn").addEventListener("click", () => {
    state.solved = [];
    saveSolved();
    renderLab();
    window.dispatchEvent(new Event("ht-progress-updated"));
    appendTerm("Progress reset. Good luck!", "term-dim");
  });

  // Wire built-in nano editor modal
  if ($("labNanoBtn")) $("labNanoBtn").addEventListener("click", () => openNano("my-notes.txt"));
  if ($("nanoCloseBtn")) $("nanoCloseBtn").addEventListener("click", closeNano);
  if ($("nanoCancelBtn")) $("nanoCancelBtn").addEventListener("click", closeNano);
  if ($("nanoBackdrop")) $("nanoBackdrop").addEventListener("click", closeNano);
  if ($("nanoFilename")) $("nanoFilename").addEventListener("input", (e) => { $("nanoTitle").textContent = e.target.value.trim() || "untitled.txt"; });
  if ($("nanoSaveBtn")) {
    $("nanoSaveBtn").addEventListener("click", () => {
      const name = ($("nanoFilename").value || "").trim().replace(/[^A-Za-z0-9._-]/g, "_");
      if (!name) return;
      saveUserFile(name, $("nanoContent").value);
      closeNano();
      appendTerm(`💾 Saved ${name} (${VFS[name].length} bytes). Read with: cat ${name}`, "term-ok");
    });
  }

  // Sync progress updates across views
  window.addEventListener("ht-progress-updated", () => {
    state.solved = loadSolved();
    state.roadmapDone = loadRoadmap();
    renderLab();
    renderRoadmap();
  });

  const termOut = $("terminalOutput");
  if (termOut) {
    termOut.addEventListener("click", () => {
      const sel = window.getSelection ? String(window.getSelection()) : "";
      if (!sel) termInput.focus();
    });
  }

  document.querySelectorAll('.nav-tab[data-tab="lab"]').forEach((b) => {
    b.addEventListener("click", () => setTimeout(() => termInput.focus(), 50));
  });

  document.querySelectorAll("[data-tcmd]").forEach((b) => {
    b.addEventListener("click", () => {
      execCommand(b.dataset.tcmd);
      termInput.focus();
    });
  });

  // Welcome banner
  appendTerm(
    "Welcome to the HackingTool Ethical Hacker Practice Lab (Simulated Offline Sandbox).\n" +
    "Target: 10.10.10.5 (lab.local) — Zero real network traffic is sent.\n" +
    "Type `help` or click a Quick Try button below to start practicing!",
    "term-dim"
  );
  renderLab();
  renderRoadmap();
})();
