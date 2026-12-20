(() => {
  "use strict";

  const TRACKS = [
    {
      id: "kali-linux",
      icon: "🐉",
      name: "Kali Linux",
      tagline: "OS basics → Security toolbox",
      summary:
        "Kali Linux is a free Debian-based operating system packed with security testing tools. Learning Kali teaches you Linux comfort, networking basics, and how professional security testers run authorized assessments inside safe virtual labs.",
      steps: [
        {
          label: "STEP 1",
          time: "Week 1",
          title: "Safe Setup (VMware / Live USB)",
          desc: "Never start by erasing your main OS. Run Kali inside a virtual machine or Ventoy Live USB.",
          points: [
            "Install VMware Workstation or VirtualBox",
            "Create a snapshot before experimenting",
            "Keep Kali updated with sudo apt update",
            "Practice only inside your own lab network",
          ],
        },
        {
          label: "STEP 2",
          time: "Weeks 2–3",
          title: "Master the Linux Terminal",
          desc: "Real Kali work happens in the command line — learn the everyday commands first.",
          points: [
            "Navigation: pwd, ls -la, cd, find",
            "Files: mkdir, touch, nano, cat, cp, mv, rm",
            "Text search: grep, head, tail, wc -l, pipes (|)",
            "Permissions: chmod (600, 644, +x), chown, sudo",
          ],
        },
        {
          label: "STEP 3",
          time: "Weeks 4–5",
          title: "Networking & Troubleshooting",
          desc: "Know how IPs, ports, and services connect — and how to fix common install errors.",
          points: [
            "Check IPs & routes: ip a, ping, ss -tulpn",
            "Understand TCP/UDP, DNS, HTTP/HTTPS, SSH",
            "Use pipx / Python venv for Python tools",
            "Add Go bin folder to PATH for Go tools",
          ],
        },
        {
          label: "STEP 4",
          time: "Weeks 6–10",
          title: "Learn Core Tool Categories",
          desc: "Focus on understanding WHAT a tool solves rather than memorizing hundreds of tools.",
          points: [
            "Recon: nmap, subfinder, dnsx, whois",
            "Web testing: Burp Suite, ffuf, OWASP ZAP",
            "Traffic & logs: Wireshark, tcpdump, grep",
            "Passwords & forensics: John, Hashcat, Autopsy",
          ],
        },
        {
          label: "STEP 5",
          time: "Ongoing",
          title: "How to Get Job Ready With Kali",
          desc: "Companies do not hire someone just because they installed Kali — they hire problem solvers.",
          points: [
            "Solve beginner rooms on TryHackMe & OverTheWire",
            "Write simple notes & lab walkthroughs on GitHub",
            "Move into Ethical Hacking, SOC, or Linux Admin",
            "Learn to explain findings in clear simple English",
          ],
        },
      ],
      jobs: [
        { role: "IT / Linux Support", path: "Entry-level role building real OS confidence" },
        { role: "SOC Analyst (L1)", path: "Monitor alerts, logs & network traffic" },
        { role: "Junior Pentester", path: "Authorized testing using Kali in labs & engagements" },
        { role: "Vulnerability Analyst", path: "Scan systems, verify risks & guide patching" },
      ],
      certs: ["Kali Linux Revealed (Free Book)", "TryHackMe Pre-Security & Linux Fundamentals", "CompTIA Linux+ or Security+"],
    },
    {
      id: "ethical-hacker",
      icon: "🛡",
      name: "Ethical Hacker",
      tagline: "Zero → Job-Ready White Hat",
      summary:
        "An Ethical Hacker (White Hat) protects companies by finding and reporting security flaws BEFORE criminals exploit them — always with written permission. This is the main legal career roadmap from beginner to full-time cybersecurity professional.",
      steps: [
        {
          label: "STEP 1",
          time: "Month 1",
          title: "Computer & Networking Foundations",
          desc: "Strong basics make every advanced security concept easy to learn.",
          points: [
            "IPv4, IPv6, CIDR subnets, NAT & firewalls",
            "DNS, HTTP/HTTPS, cookies, sessions, TLS",
            "Common ports: 21, 22, 25, 53, 80, 443, 3306",
            "OSI / TCP-IP layers in simple terms",
          ],
        },
        {
          label: "STEP 2",
          time: "Month 2",
          title: "Linux, Windows & Basic Coding",
          desc: "You need enough coding to read web apps, automate checks, and understand bugs.",
          points: [
            "Linux terminal (Kali/Ubuntu) & Windows PowerShell",
            "HTML, JavaScript & SQL basics (for web apps)",
            "Python or Bash scripting for simple automation",
            "Git & GitHub to publish your learning notes",
          ],
        },
        {
          label: "STEP 3",
          time: "Months 3–4",
          title: "Security Core & Legal Methodology",
          desc: "Learn the exact step-by-step process professional pentesters follow.",
          points: [
            "Written permission, scope & rules of engagement",
            "Passive & active recon (OSINT, DNS, ports)",
            "Vulnerability scanning & manual verification",
            "Defense basics: hashing, MFA, least privilege",
          ],
        },
        {
          label: "STEP 4",
          time: "Months 5–6",
          title: "Web Security (OWASP Top 10) & Labs",
          desc: "Most beginner cybersecurity jobs and bug bounties start with web applications.",
          points: [
            "SQL Injection, XSS, CSRF & Access Control fixes",
            "JWT security, API testing & HTTP security headers",
            "Practice legally on PortSwigger Academy & TryHackMe",
            "Practice blue-team log reading & incident triage",
          ],
        },
        {
          label: "STEP 5",
          time: "Job Prep",
          title: "What You Must Do to Get Hired",
          desc: "Skills + proof of work + clear communication = job offers.",
          points: [
            "Earn 1 entry cert (Security+, eJPT, or CEH)",
            "Build a GitHub portfolio with 5–10 legal lab write-ups",
            "Practice writing clean Vulnerability Reports (Risk + Fix)",
            "Prepare interviews: networking, OWASP Top 10 & basics",
          ],
        },
      ],
      jobs: [
        { role: "SOC Analyst (L1/L2)", path: "Easiest entry job — high demand worldwide" },
        { role: "Junior Penetration Tester", path: "Test websites, networks & APIs legally" },
        { role: "AppSec Engineer", path: "Help developers write secure code" },
        { role: "Bug Bounty Researcher", path: "Earn legal rewards on HackerOne / Bugcrowd" },
      ],
      certs: ["eJPT (Hands-on Beginner)", "CompTIA Security+ (Top HR-recognized entry cert)", "CEH (Awareness & Theory)", "OSCP (Senior Practical Goal)"],
    },
    {
      id: "red-hat",
      icon: "🎩",
      name: "Red Hat Linux",
      tagline: "Enterprise Servers → SysAdmin / DevOps",
      summary:
        "Clear note: Red Hat is NOT a hacker type! Red Hat Enterprise Linux (RHEL) is the trusted commercial Linux OS running banks, telecoms, governments, and large data centers. It is one of the strongest, most stable IT career paths in the world.",
      steps: [
        {
          label: "STEP 1",
          time: "Weeks 1–2",
          title: "Enterprise Linux Basics",
          desc: "Learn how big company servers are organized — free using RHEL Developer / AlmaLinux / Rocky Linux.",
          points: [
            "File system layout: /etc, /var/log, /opt, /home",
            "User, group & sudo administration",
            "File ownership & permissions (chmod, chown, ACLs)",
            "Safe remote access using SSH keys",
          ],
        },
        {
          label: "STEP 2",
          time: "Weeks 3–4",
          title: "Packages, Services & Logs",
          desc: "Keep business applications installed, updated, healthy, and monitored.",
          points: [
            "Package management with dnf and rpm",
            "Manage services using systemctl (systemd)",
            "Troubleshoot errors using journalctl & /var/log",
            "Manage running processes & CPU/RAM usage",
          ],
        },
        {
          label: "STEP 3",
          time: "Weeks 5–6",
          title: "Storage, Partitions & LVM",
          desc: "Servers never stop growing — learn to add and resize disks without losing data.",
          points: [
            "Inspect disks using lsblk, df -h, du -sh",
            "Partitioning, XFS/ext4 formatting & /etc/fstab",
            "LVM (Logical Volume Manager) basics",
            "Automated backups & disk health checks",
          ],
        },
        {
          label: "STEP 4",
          time: "Weeks 7–8",
          title: "Networking, Firewall & SELinux",
          desc: "Enterprise security is built right into Red Hat — learn to configure it properly.",
          points: [
            "Configure IPs & DNS with nmcli / nmtui",
            "Lock down ports using firewall-cmd (firewalld)",
            "Use SELinux in enforcing mode (never just turn off!)",
            "Harden SSH configuration (disable root password login)",
          ],
        },
        {
          label: "STEP 5",
          time: "Job Prep",
          title: "Automation & Job Preparation",
          desc: "Modern Red Hat admins manage hundreds of servers automatically.",
          points: [
            "Write simple Bash scripts & schedule jobs with cron",
            "Learn Ansible YAML playbooks for automation",
            "Build a home lab simulating a real web + DB server",
            "Prepare for the hands-on RHCSA exam to stand out",
          ],
        },
      ],
      jobs: [
        { role: "Linux System Administrator", path: "Manage company production servers daily" },
        { role: "Red Hat / Infrastructure Engineer", path: "Design reliable enterprise Linux setups" },
        { role: "DevOps / SRE Engineer", path: "Combine Linux + automation + cloud" },
        { role: "OpenShift / Kubernetes Admin", path: "High-salary enterprise container roles" },
      ],
      certs: ["RHCSA (Best practical Linux cert for jobs)", "RHCE (Automation with Ansible)", "Red Hat Certified Specialist in Security"],
    },
    {
      id: "cloud-computing",
      icon: "☁",
      name: "Cloud Computing",
      tagline: "AWS / Azure / GCP → Cloud & Security",
      summary:
        "Cloud Computing means running websites, servers, storage, and AI apps on platforms like AWS, Microsoft Azure, or Google Cloud instead of buying physical servers. It is one of the fastest-growing and highest-paying paths in tech.",
      steps: [
        {
          label: "STEP 1",
          time: "Weeks 1–2",
          title: "Core Cloud Concepts",
          desc: "Learn the simple building blocks every company talks about.",
          points: [
            "IaaS vs PaaS vs SaaS in plain examples",
            "Public, Private & Hybrid cloud models",
            "Regions, Availability Zones & High Availability",
            "Pay-as-you-go pricing & setting billing alerts",
          ],
        },
        {
          label: "STEP 2",
          time: "Weeks 3–4",
          title: "Linux, Networking & Git Basics",
          desc: "Almost every cloud server runs Linux behind virtual networks.",
          points: [
            "Connect to cloud VMs securely over SSH",
            "VPCs, subnets, public/private IPs & DNS routing",
            "Git, GitHub & simple static/app hosting (like Vercel)",
            "Basic JSON/YAML config reading",
          ],
        },
        {
          label: "STEP 3",
          time: "Months 2–3",
          title: "Master ONE Cloud Provider",
          desc: "Start with AWS (biggest job market) or Azure (great for enterprise). Don't jump around.",
          points: [
            "Compute: Launch virtual servers (EC2 / Azure VM)",
            "Storage: Object buckets (S3 / Blob) with safe access",
            "Databases: Basic managed SQL / NoSQL service",
            "Monitoring: CloudWatch / Azure Monitor logs & alerts",
          ],
        },
        {
          label: "STEP 4",
          time: "Month 4",
          title: "Cloud Security (Huge Demand!)",
          desc: "Most cloud data leaks come from wrong permissions — not Hollywood hackers.",
          points: [
            "IAM & Least Privilege: minimal access per user/app",
            "Enable MFA & never upload API keys to GitHub",
            "Keep storage private & lock firewall Security Groups",
            "Encryption at rest and in transit (HTTPS/TLS)",
          ],
        },
        {
          label: "STEP 5",
          time: "Job Prep",
          title: "DevOps Tools & Portfolio Projects",
          desc: "Show recruiters real working cloud projects you built yourself.",
          points: [
            "Learn Docker containers & simple CI/CD (GitHub Actions)",
            "Explore Terraform (Infrastructure as Code) & Kubernetes",
            "Deploy 2–3 mini projects (web app + DB + monitoring)",
            "Earn 1 entry cert + 1 associate cert for interviews",
          ],
        },
      ],
      jobs: [
        { role: "Cloud Support Engineer", path: "Great entry role solving real customer issues" },
        { role: "Cloud Solutions Architect", path: "Design scalable, cost-safe cloud systems" },
        { role: "DevOps / Platform Engineer", path: "Automate builds, Docker, CI/CD & Terraform" },
        { role: "Cloud Security Engineer", path: "Protect AWS/Azure/GCP — top-tier salary" },
      ],
      certs: ["AWS Cloud Practitioner / Azure AZ-900", "AWS Solutions Architect Associate", "Terraform Associate", "AWS Security Specialty"],
    },
    {
      id: "black-hat",
      icon: "⚠",
      name: "Black Hat Hacker",
      tagline: "Why it is NOT a career · Switch safely",
      warn: true,
      summary:
        "A Black Hat Hacker breaks into computers, networks, or accounts WITHOUT permission to steal money, data, or cause damage. There is NO legal job future here — this guide simply explains what it is, the real-world risks, and how to turn that exact interest into a safe, respected White Hat career.",
      alert:
        "Cybercrime Warning: This guide does NOT teach illegal hacking. Accessing any system, Wi-Fi, or account without written permission leads to tracing, arrest, fines, jail, and a ruined tech career.",
      compare: [
        ["White Hat (Ethical)", "Yes — written permission", "Find & fix bugs safely", "Legal · High-paying career"],
        ["Grey Hat", "No permission first", "Curiosity / reports later", "Risky · Often illegal"],
        ["Black Hat (Criminal)", "No permission", "Money theft, data leak or harm", "Illegal · Arrest & jail"],
      ],
      steps: [
        {
          label: "INFO 1",
          time: "Awareness",
          title: "What Black Hat Hackers Do (Overview)",
          desc: "Knowing the threat types helps defenders protect everyday users and companies.",
          points: [
            "Phishing: fake messages stealing logins or banking info",
            "Ransomware: malware locking files to demand money",
            "Data breaches: stealing private customer records",
            "Account takeover: reusing leaked passwords",
          ],
        },
        {
          label: "INFO 2",
          time: "Reality Check",
          title: "Why There Is No Real Future Here",
          desc: "Movies make it look cool — real life brings serious consequences.",
          points: [
            "Every action leaves digital trails (IP, ISP, device logs)",
            "Law enforcement actively investigates cybercrime",
            "A criminal record permanently blocks IT jobs & visas",
            "Constant stress instead of stable income & growth",
          ],
        },
        {
          label: "INFO 3",
          time: "Defense",
          title: "How Organizations Defend Against Them",
          desc: "Simple, smart security stops most real-world attacks.",
          points: [
            "Unique strong passwords + MFA on every account",
            "Regular OS, browser, router & server updates",
            "Firewalls, log monitoring & user phishing training",
            "Offline 3-2-1 backups to recover from ransomware",
          ],
        },
        {
          label: "BETTER PATH",
          time: "Legal Career",
          title: "Turn Your Interest Into a Legal Career",
          desc: "Use the same curiosity legally — get paid well, win awards, and sleep peacefully.",
          points: [
            "Follow the Ethical Hacker Roadmap tab right here",
            "Practice legally on TryHackMe, HTB & OverTheWire",
            "Earn legal rewards on HackerOne / Bugcrowd",
            "Target roles: SOC Analyst, Pentester, AppSec, DFIR",
          ],
        },
      ],
      jobs: [
        { role: "Ethical Hacker / Pentester", path: "Legal version of offensive security" },
        { role: "SOC / Blue Team Analyst", path: "Detect & stop black hat attacks in real time" },
        { role: "Incident Response (DFIR)", path: "Investigate real breaches & help companies recover" },
        { role: "Bug Bounty Hunter", path: "Get legally paid by Google, Meta, Apple & startups" },
      ],
      certs: ["Switch safely: CompTIA Security+", "eJPT (Ethical Hacking)", "Blue Team Level 1 (BTL1)"],
    },
  ];

  const $ = (id) => document.getElementById(id);
  function tr(key) { return window.HT_I18N ? window.HT_I18N.t(key) : key; }
  function getLang() { return window.HT_I18N ? window.HT_I18N.getLang() : "en"; }
  function localizedTrack(base) {
    const lang = getLang();
    if (lang === "en") return base;
    const pack = window.HT_ROADMAP_I18N && window.HT_ROADMAP_I18N[lang] && window.HT_ROADMAP_I18N[lang][base.id];
    return pack ? { ...base, ...pack } : base;
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let activeId = TRACKS[0].id;

  function renderTabs() {
    const wrap = $("roadmapTrackTabs");
    if (!wrap) return;
    wrap.innerHTML = TRACKS.map((base) => {
      const t = localizedTrack(base);
      const cls = `rm-track-btn ${t.warn ? "warn" : ""} ${activeId === t.id ? "active" : ""}`;
      return `
        <button type="button" class="${cls}" data-rm-track="${t.id}" role="tab" aria-selected="${activeId === t.id}">
          <span class="rm-track-title">
            <span>${t.icon} ${esc(t.name)}</span>
          </span>
          <span class="rm-track-sub">${esc(t.tagline)}</span>
        </button>
      `;
    }).join("");

    wrap.querySelectorAll("[data-rm-track]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeId = btn.dataset.rmTrack;
        renderAll();
      });
    });
  }

  function renderDetail() {
    const wrap = $("roadmapDetail");
    if (!wrap) return;
    const base = TRACKS.find((x) => x.id === activeId) || TRACKS[0];
    const t = localizedTrack(base);

    const compareHtml = t.compare ? `
      <div class="rm-info-box" style="max-width:960px;margin:14px auto 0">
        <h4>${esc(tr("rmCompareTitle"))}</h4>
        <div style="overflow-x:auto">
          <table class="rm-compare-table">
            <thead>
              <tr>
                <th>${esc(tr("rmColType"))}</th>
                <th>${esc(tr("rmColPerm"))}</th>
                <th>${esc(tr("rmColGoal"))}</th>
                <th>${esc(tr("rmColLegal"))}</th>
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
      <div class="rm-hero-card ${t.warn ? "warn" : ""}" style="max-width:960px;margin:0 auto 18px">
        <span class="badge-accent">${esc(t.tagline)}</span>
        <h3>${t.icon} ${esc(t.name)} — ${esc(tr("rmGuideSuffix"))}</h3>
        <p>${esc(t.summary)}</p>
        ${t.alert ? `<div class="rm-alert"><strong>⚠ ${esc(tr("rmNotice"))}</strong> ${esc(t.alert)}</div>` : ""}
      </div>

      <div class="rm-flow ${t.warn ? "warn" : ""}">
        ${t.steps.map((s) => `
          <div class="rm-node ${t.warn ? "warn" : ""}">
            <div class="rm-node-dot">${esc(s.label)}</div>
            <div class="rm-node-box">
              <span class="rm-step-time">${esc(s.time)}</span>
              <h4>${esc(s.title)}</h4>
              <p>${esc(s.desc)}</p>
              <ul class="rm-point-list">
                ${s.points.map((p) => `<li>${esc(p)}</li>`).join("")}
              </ul>
            </div>
          </div>
        `).join("")}

        <div class="rm-node goal">
          <div class="rm-node-dot">${esc(tr("rmGoal"))}</div>
          <div class="rm-node-box">
            <span class="rm-step-time" style="color:#6ee7b7">${esc(tr("rmWhereToGo"))}</span>
            <h4>${esc(t.warn ? tr("rmJobsTitleWarn") : tr("rmJobsTitle"))}</h4>
            <div class="rm-job-grid">
              ${t.jobs.map((j) => `
                <div class="rm-job-card">
                  <strong>${esc(j.role)}</strong>
                  <span>${esc(j.path)}</span>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </div>

      ${compareHtml}

      <div class="rm-info-box" style="max-width:960px;margin:14px auto 0">
        <h4>${esc(tr("rmCertsTitle"))}</h4>
        <ul>
          ${t.certs.map((c) => `<li>${esc(c)}</li>`).join("")}
        </ul>
      </div>
    `;
  }

  function renderAll() {
    renderTabs();
    renderDetail();
  }

  if (!$("view-roadmap")) return;
  window.addEventListener("ht-lang-changed", renderAll);
  renderAll();
})();
