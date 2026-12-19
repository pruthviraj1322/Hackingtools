(() => {
  "use strict";

  const STORAGE_KEY = "ht_web_roadmap_tracks_v1";

  const TRACKS = [
    {
      id: "kali-linux",
      icon: "🐉",
      name: "Kali Linux",
      tagline: "Security testing OS basics",
      level: "Beginner → Intermediate",
      summary:
        "Kali Linux is a free operating system (built on Debian Linux) that comes pre-installed with hundreds of security testing tools. Think of it as a complete toolbox inside one OS for learning cybersecurity safely in a virtual machine (VMware / VirtualBox) or Live USB.",
      tools: ["Terminal (zsh/bash)", "nmap", "Wireshark", "Burp Suite", "ffuf", "apt / pipx", "tmux"],
      certs: ["Learn by doing on TryHackMe (Linux Fundamentals)", "Kali Linux Revealed (Free official book)"],
      steps: [
        {
          id: "k1",
          title: "Understand & Install Safely",
          desc: "Start with a virtual machine so your main Windows PC and files stay 100% safe.",
          items: [
            { id: "k1a", text: "Install VMware Workstation or VirtualBox on your PC" },
            { id: "k1b", text: "Run Kali Linux VM (or Ventoy Live USB) — never overwrite Windows first" },
            { id: "k1c", text: "Update Kali packages using: sudo apt update && sudo apt upgrade" },
          ],
        },
        {
          id: "k2",
          title: "Basic Terminal Commands",
          desc: "You do most real work in the terminal, not by clicking icons.",
          items: [
            { id: "k2a", text: "Move around folders: pwd, ls -la, cd" },
            { id: "k2b", text: "Create and edit files: mkdir, touch, nano, cat, cp, mv, rm" },
            { id: "k2c", text: "Search inside text & logs: grep, head, tail, wc -l, pipes (|)" },
          ],
        },
        {
          id: "k3",
          title: "Users, Permissions & Networking",
          desc: "Learn who can open files and how computers talk over a network.",
          items: [
            { id: "k3a", text: "Understand read/write/execute permissions (chmod 600, 644, +x)" },
            { id: "k3b", text: "Check IP addresses & ports: ip a, ping, ss -tulpn" },
            { id: "k3c", text: "Use sudo safely only when admin rights are needed" },
          ],
        },
        {
          id: "k4",
          title: "Core Kali Tools Overview",
          desc: "Learn what each popular tool is for before trying advanced flags.",
          items: [
            { id: "k4a", text: "nmap — check open ports and running services" },
            { id: "k4b", text: "Wireshark — watch network packets in simple visual view" },
            { id: "k4c", text: "Burp Suite / ffuf — inspect web requests and folders" },
          ],
        },
        {
          id: "k5",
          title: "Installing Tools Without Errors",
          desc: "Fix common Kali install problems cleanly.",
          items: [
            { id: "k5a", text: "Use pipx or Python venv instead of global pip install" },
            { id: "k5b", text: "Add Go binaries to PATH when using go install tools" },
            { id: "k5c", text: "Always use --help and test only on your own lab VMs" },
          ],
        },
      ],
    },
    {
      id: "ethical-hacker",
      icon: "🛡",
      name: "Ethical Hacker",
      tagline: "White Hat legal security career",
      level: "Beginner → Job Ready",
      summary:
        "An Ethical Hacker (White Hat) finds security weaknesses BEFORE criminals do — ALWAYS with written permission from the company or owner. Companies pay ethical hackers to test websites, networks, and apps and write clear reports explaining how to fix the problems.",
      tools: ["nmap", "Burp Suite", "OWASP ZAP", "Wireshark", "Python", "Metasploit (lab only)", "Markdown Reports"],
      certs: ["CompTIA Security+ (Entry)", "eJPT (Hands-on Beginner)", "CEH (Theory + Awareness)", "OSCP (Advanced Practical)"],
      steps: [
        {
          id: "e1",
          title: "Computer & Network Basics",
          desc: "You cannot secure something if you do not know how it normally works.",
          items: [
            { id: "e1a", text: "Learn IP addresses, IPv4/CIDR subnets, DNS, HTTP/HTTPS" },
            { id: "e1b", text: "Know common ports: 22 (SSH), 80 (HTTP), 443 (HTTPS), 53 (DNS), 3306 (MySQL)" },
            { id: "e1c", text: "Understand the difference between TCP and UDP" },
          ],
        },
        {
          id: "e2",
          title: "Linux, Windows & Basic Coding",
          desc: "Learn to read scripts and automate simple checks.",
          items: [
            { id: "e2a", text: "Get comfortable with Linux terminal (Kali/Ubuntu) and Windows CMD/PowerShell" },
            { id: "e2b", text: "Learn basic Python, Bash scripting, HTML, and JavaScript" },
            { id: "e2c", text: "Read SQL basics so you understand databases" },
          ],
        },
        {
          id: "e3",
          title: "Recon & Security Basics",
          desc: "Follow the legal ethical-hacking workflow step by step.",
          items: [
            { id: "e3a", text: "Rule #1: Always get written permission and exact scope first" },
            { id: "e3b", text: "Gather public info safely (WHOIS, DNS, subdomains)" },
            { id: "e3c", text: "Scan lab machines and check outdated software/versions" },
          ],
        },
        {
          id: "e4",
          title: "Web & App Security (OWASP Top 10)",
          desc: "Most beginner jobs and bug bounties focus on web apps.",
          items: [
            { id: "e4a", text: "Learn how SQL Injection, XSS, CSRF, and broken auth work & how to fix them" },
            { id: "e4b", text: "Practice free on PortSwigger Web Security Academy & TryHackMe" },
            { id: "e4c", text: "Check security headers (CSP, HSTS, X-Frame-Options) and JWT safety" },
          ],
        },
        {
          id: "e5",
          title: "Reporting, Defense & Career",
          desc: "A good report is what companies actually pay you for.",
          items: [
            { id: "e5a", text: "Write clear findings: Title, Severity, Proof, and exact Fix" },
            { id: "e5b", text: "Explore jobs: SOC Analyst, Junior Pentester, Bug Bounty Hunter, AppSec" },
            { id: "e5c", text: "Build a clean GitHub portfolio of legal lab write-ups" },
          ],
        },
      ],
    },
    {
      id: "red-hat",
      icon: "🎩",
      name: "Red Hat Linux",
      tagline: "Enterprise servers & sysadmin",
      level: "Beginner → SysAdmin / DevOps",
      summary:
        "Important difference: Red Hat is NOT a hacker type! Red Hat Enterprise Linux (RHEL) is the trusted Linux operating system used by banks, telecoms, governments, and big companies to run their servers safely. Learning Red Hat helps you get strong IT SysAdmin, Linux Engineer, and DevOps jobs.",
      tools: ["dnf / rpm", "systemctl (systemd)", "firewalld", "SELinux", "SSH", "nmcli", "Ansible"],
      certs: ["RHCSA (Red Hat Certified System Administrator)", "RHCE (Red Hat Certified Engineer — Ansible)"],
      steps: [
        {
          id: "r1",
          title: "Linux Foundations & File System",
          desc: "Learn how enterprise servers organize files and users.",
          items: [
            { id: "r1a", text: "Practice on free Red Hat Developer RHEL, AlmaLinux, or Rocky Linux VM" },
            { id: "r1b", text: "Know important folders: /etc, /var/log, /home, /usr, /opt" },
            { id: "r1c", text: "Create & manage users/groups: useradd, usermod, passwd, chown, chmod" },
          ],
        },
        {
          id: "r2",
          title: "Software, Services & Boot",
          desc: "Keep apps installed, running, and starting automatically on reboot.",
          items: [
            { id: "r2a", text: "Install/update packages using dnf and rpm (instead of apt)" },
            { id: "r2b", text: "Control services: systemctl start, stop, enable, status" },
            { id: "r2c", text: "Read system logs using journalctl and /var/log/messages" },
          ],
        },
        {
          id: "r3",
          title: "Storage & Disk Management",
          desc: "Add new hard drives and manage server space safely.",
          items: [
            { id: "r3a", text: "Check disk space with lsblk, df -h, du -sh" },
            { id: "r3b", text: "Understand partitions, formatting (xfs/ext4), mounting, and /etc/fstab" },
            { id: "r3c", text: "Learn LVM basics (resize storage without losing data)" },
          ],
        },
        {
          id: "r4",
          title: "Networking, Firewall & SELinux",
          desc: "Protect Red Hat servers like a real enterprise admin.",
          items: [
            { id: "r4a", text: "Configure static IPs & DNS with nmcli / nmtui" },
            { id: "r4b", text: "Allow only needed ports with firewall-cmd (firewalld)" },
            { id: "r4c", text: "Understand SELinux enforcing mode (do not just disable it!)" },
          ],
        },
        {
          id: "r5",
          title: "Automation (Shell + Ansible)",
          desc: "Manage 100 servers at once instead of logging in one by one.",
          items: [
            { id: "r5a", text: "Schedule automatic backups/jobs with cron / systemd timers" },
            { id: "r5b", text: "Write simple Bash scripts for daily server checks" },
            { id: "r5c", text: "Learn Ansible basics (YAML playbooks) for RHCE career growth" },
          ],
        },
      ],
    },
    {
      id: "cloud-computing",
      icon: "☁",
      name: "Cloud Computing",
      tagline: "AWS, Azure, GCP & Cloud Security",
      level: "Beginner → Cloud / DevOps",
      summary:
        "Cloud Computing means renting servers, storage, and databases over the internet (from AWS, Microsoft Azure, or Google Cloud) instead of buying expensive physical hardware. Almost every modern app, website, and startup runs on the cloud — and Cloud + Security jobs pay very well.",
      tools: ["AWS / Azure / GCP", "IAM", "EC2 / VMs", "S3 / Blob Storage", "Docker", "Kubernetes", "Terraform"],
      certs: ["AWS Cloud Practitioner (Beginner)", "Azure Fundamentals AZ-900", "AWS Solutions Architect Associate", "AWS Security Specialty"],
      steps: [
        {
          id: "c1",
          title: "Understand Core Cloud Ideas",
          desc: "Learn the simple terms everyone uses in cloud interviews.",
          items: [
            { id: "c1a", text: "Know IaaS (rent VM), PaaS (rent app platform), SaaS (ready app like Gmail)" },
            { id: "c1b", text: "Understand Public vs Private vs Hybrid cloud" },
            { id: "c1c", text: "Learn Regions, Availability Zones, and Pay-as-you-go pricing" },
          ],
        },
        {
          id: "c2",
          title: "Linux, Git & Networking Basics",
          desc: "Cloud servers are mostly Linux machines connected by virtual networks.",
          items: [
            { id: "c2a", text: "Use SSH to connect securely to remote Linux servers" },
            { id: "c2b", text: "Understand Virtual Private Cloud (VPC), subnets, public vs private IPs" },
            { id: "c2c", text: "Use Git & GitHub to store code and deploy apps (like Vercel!)" },
          ],
        },
        {
          id: "c3",
          title: "Pick ONE Cloud Platform First",
          desc: "Do not try AWS, Azure, and GCP all at once — master one first.",
          items: [
            { id: "c3a", text: "Launch a virtual server (AWS EC2 / Azure VM) on a free tier" },
            { id: "c3b", text: "Store files securely in Object Storage (AWS S3 / Blob Storage)" },
            { id: "c3c", text: "Set up a basic managed database and billing alerts (avoid surprise bills!)" },
          ],
        },
        {
          id: "c4",
          title: "Cloud Security Essentials",
          desc: "Most real cloud breaches happen because of simple misconfigurations.",
          items: [
            { id: "c4a", text: "Learn IAM (Least Privilege): give users only the permissions they need" },
            { id: "c4b", text: "Turn on MFA for root/admin accounts and never commit API keys to GitHub" },
            { id: "c4c", text: "Keep storage buckets private by default and check Security Groups/firewalls" },
          ],
        },
        {
          id: "c5",
          title: "Containers & DevOps Next Step",
          desc: "Modern cloud teams deploy apps fast with automation.",
          items: [
            { id: "c5a", text: "Learn Docker basics (Dockerfile, images, containers)" },
            { id: "c5b", text: "Understand CI/CD pipelines (auto-build & auto-deploy from GitHub)" },
            { id: "c5c", text: "Explore Kubernetes & Terraform for infrastructure as code" },
          ],
        },
      ],
    },
    {
      id: "black-hat",
      icon: "⚠",
      name: "Black Hat Hacker",
      tagline: "Awareness, risks & how to defend",
      level: "Awareness & Defense Only",
      warn: true,
      summary:
        "A Black Hat Hacker breaks into computers, networks, or accounts WITHOUT permission for personal gain, money theft, revenge, or damage. This roadmap does NOT teach illegal hacking — it explains in simple words how black hats operate at a high level, why it ruins careers legally, and how ethical hackers defend against them.",
      alert:
        "Important Law Notice: Accessing anyone's Wi-Fi, phone, social media account, or website without written permission is a serious cybercrime (punishable by heavy fines and jail under IT laws). Always stay on the White Hat (legal) path!",
      tools: ["Phishing Awareness", "MFA / 2FA", "Firewalls & IDS", "Backups (3-2-1 rule)", "Security Updates", "Log Monitoring"],
      certs: ["Switch to legal careers: CompTIA Security+, eJPT, Blue Team Level 1 (BTL1)"],
      compare: [
        ["White Hat (Ethical)", "Yes — written permission", "Fix bugs & protect people", "Legal · High-paying jobs"],
        ["Grey Hat", "No permission first", "Curiosity / sometimes reports later", "Risky · Often illegal"],
        ["Black Hat (Criminal)", "No permission", "Steal money/data or cause harm", "Illegal · Arrest & jail"],
      ],
      steps: [
        {
          id: "b1",
          title: "What Black Hat Hackers Do (High-Level)",
          desc: "Understand the common threats defenders see every day.",
          items: [
            { id: "b1a", text: "Phishing: fake emails/links tricking people into giving passwords" },
            { id: "b1b", text: "Malware & Ransomware: harmful software that locks or steals files for money" },
            { id: "b1c", text: "Data Theft & Credential Stuffing: reusing leaked passwords across sites" },
          ],
        },
        {
          id: "b2",
          title: "Why It Is Illegal & Not Worth It",
          desc: "Real consequences are much worse than movies show.",
          items: [
            { id: "b2a", text: "Online actions leave logs (IP, ISP, device fingerprints) that police trace" },
            { id: "b2b", text: "Criminal record blocks future tech jobs, visas, and banking" },
            { id: "b2c", text: "Same skills used legally pay well and give real respect" },
          ],
        },
        {
          id: "b3",
          title: "How Companies Stop Them (Defense)",
          desc: "Simple habits block most real-world attacks.",
          items: [
            { id: "b3a", text: "Strong unique passwords + Multi-Factor Authentication (MFA)" },
            { id: "b3b", text: "Keep OS, browsers, and servers updated with security patches" },
            { id: "b3c", text: "Monitor logs, use firewalls, and keep offline backups against ransomware" },
          ],
        },
        {
          id: "b4",
          title: "Turn Curiosity Into a Legal Career",
          desc: "If hacking interests you, use the right platforms legally.",
          items: [
            { id: "b4a", text: "Practice legal challenges on TryHackMe, Hack The Box, and OverTheWire" },
            { id: "b4b", text: "Report real bugs safely through official Bug Bounty programs (HackerOne / Bugcrowd)" },
            { id: "b4c", text: "Follow the Ethical Hacker Roadmap tab right next to this one!" },
          ],
        },
      ],
    },
  ];

  const $ = (id) => document.getElementById(id);

  function loadDone() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch {
      return [];
    }
  }

  function saveDone(arr) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(arr)); } catch {}
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const state = {
    activeId: TRACKS[0].id,
    done: loadDone(),
  };

  function trackCounts(track) {
    const ids = track.steps.flatMap((s) => s.items.map((i) => i.id));
    const completed = ids.filter((id) => state.done.includes(id)).length;
    return { completed, total: ids.length };
  }

  function overallCounts() {
    let completed = 0;
    let total = 0;
    TRACKS.forEach((t) => {
      const c = trackCounts(t);
      completed += c.completed;
      total += c.total;
    });
    return { completed, total, pct: total ? Math.round((completed / total) * 100) : 0 };
  }

  function renderTabs() {
    const wrap = $("roadmapTrackTabs");
    if (!wrap) return;
    wrap.innerHTML = TRACKS.map((t) => {
      const c = trackCounts(t);
      const cls = `rm-track-btn ${t.warn ? "warn" : ""} ${state.activeId === t.id ? "active" : ""}`;
      return `
        <button type="button" class="${cls}" data-rm-track="${t.id}" role="tab" aria-selected="${state.activeId === t.id}">
          <span class="rm-track-title">
            <span>${t.icon} ${esc(t.name)}</span>
            <span class="rm-track-prog">${c.completed}/${c.total}</span>
          </span>
          <span class="rm-track-sub">${esc(t.tagline)}</span>
        </button>
      `;
    }).join("");

    wrap.querySelectorAll("[data-rm-track]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeId = btn.dataset.rmTrack;
        renderAll();
      });
    });
  }

  function renderDetail() {
    const wrap = $("roadmapDetail");
    if (!wrap) return;
    const t = TRACKS.find((x) => x.id === state.activeId) || TRACKS[0];
    const c = trackCounts(t);

    const compareHtml = t.compare ? `
      <div class="rm-info-box" style="margin-top:16px">
        <h4>White Hat vs Grey Hat vs Black Hat (Easy Comparison)</h4>
        <div style="overflow-x:auto">
          <table class="rm-compare-table">
            <thead>
              <tr>
                <th>Type</th>
                <th>Permission?</th>
                <th>Goal</th>
                <th>Legal Status</th>
              </tr>
            </thead>
            <tbody>
              ${t.compare.map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    ` : "";

    wrap.innerHTML = `
      <div class="rm-hero-card ${t.warn ? "warn" : ""}">
        <span class="badge-accent">${esc(t.level)} · ${c.completed}/${c.total} steps done</span>
        <h3>${t.icon} ${esc(t.name)} Roadmap</h3>
        <p>${esc(t.summary)}</p>
        ${t.alert ? `<div class="rm-alert"><strong>⚠ Notice:</strong> ${esc(t.alert)}</div>` : ""}
      </div>

      <div class="rm-steps-grid">
        ${t.steps.map((s, idx) => `
          <article class="rm-step-card">
            <div>
              <span class="rm-step-num">Step ${idx + 1}</span>
              <h4>${esc(s.title)}</h4>
              <p class="rm-step-desc">${esc(s.desc)}</p>
            </div>
            <div class="rm-checklist">
              ${s.items.map((it) => {
                const checked = state.done.includes(it.id);
                return `
                  <label class="rm-check ${checked ? "done" : ""}">
                    <input type="checkbox" data-rm-item="${it.id}" ${checked ? "checked" : ""} />
                    <span>${esc(it.text)}</span>
                  </label>
                `;
              }).join("")}
            </div>
          </article>
        `).join("")}
      </div>

      ${compareHtml}

      <div class="rm-extra-grid">
        <div class="rm-info-box">
          <h4>Key Skills &amp; Tools</h4>
          <div class="tag-cloud">
            ${t.tools.map((x) => `<span class="tag-pill">${esc(x)}</span>`).join("")}
          </div>
        </div>
        <div class="rm-info-box">
          <h4>Recommended Learning / Certifications</h4>
          <ul>
            ${t.certs.map((x) => `<li>${esc(x)}</li>`).join("")}
          </ul>
        </div>
      </div>
    `;

    wrap.querySelectorAll("[data-rm-item]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = cb.dataset.rmItem;
        if (cb.checked) {
          if (!state.done.includes(id)) state.done.push(id);
        } else {
          state.done = state.done.filter((x) => x !== id);
        }
        saveDone(state.done);
        renderAll();
      });
    });
  }

  function renderAll() {
    const ov = overallCounts();
    if ($("roadmapOverallBadge")) $("roadmapOverallBadge").textContent = `${ov.pct}% complete (${ov.completed}/${ov.total})`;
    if ($("roadmapOverallBar")) $("roadmapOverallBar").style.width = `${ov.pct}%`;
    if ($("roadmapTabPill")) $("roadmapTabPill").textContent = `${ov.pct}%`;
    renderTabs();
    renderDetail();
  }

  if (!$("view-roadmap")) return;

  if ($("roadmapResetBtn")) {
    $("roadmapResetBtn").addEventListener("click", () => {
      state.done = [];
      saveDone(state.done);
      renderAll();
    });
  }

  renderAll();
})();
