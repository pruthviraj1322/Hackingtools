# Hackingtools — Web Console

An offline, browser-based cybersecurity toolkit catalog, command reference, and simulated ethical-hacking practice lab. Built strictly for **authorized security testing and educational use**.

## Features

1. **Catalog (`215` tools · `21` categories · `63` tags)**
   - Instant search, category & tag filtering, favorites (`localStorage`), and a tool detail modal with install/run commands, usage cheatsheets, lab-safe notes, and automatic `<target>` placeholder substitution.
2. **Smart Recommender**
   - Offline plain-English intent matcher that ranks matching tools and cheatsheets for your goal.
3. **Career & Learning Roadmaps (`roadmap.sh`-style)**
   - Visual step-by-step flowchart guides in simple words (showing learning stages, job preparation, future job roles, and certifications):
     - **Kali Linux** (VM setup, terminal, permissions, networking, core tools, entry roles)
     - **Ethical Hacker** (White Hat legal career, OWASP Top 10, reporting, certs & roles)
     - **Red Hat Linux** (RHEL enterprise servers, `dnf`, `systemctl`, `firewalld`, SELinux, Ansible & `RHCSA`/`RHCE`)
     - **Cloud Computing** (AWS/Azure/GCP, IAM security, Docker/Kubernetes/CI-CD, certs & roles)
     - **Black Hat Hacker (Awareness & Defense Only)** (risks, legal consequences, comparison table, safe legal career alternatives)
4. **Commands & Troubleshooting Guide**
   - Complete reference for all 215 tools showing **how each tool works**, **install/run/usage commands** (with live `<target>` auto-fill and copy buttons), and **common error fixes** (Go `PATH`, Python `venv`/`pipx`, `git`, `apt`, `chmod`, wireless adapters, Docker, Ruby, timeouts).
5. **Notes & Report**
   - Save authorized lab findings locally in `localStorage` and export clean **Markdown** or **JSON** reports.

## How to Run

### Option 1: Open directly
Double-click `index.html` in any modern browser. Everything works offline with no backend or install required.

### Option 2: Local server
```bash
python -m http.server 8000
```
Then open `http://localhost:8000`.

### Option 3: GitHub Pages
Enable **Settings → Pages → Deploy from a branch → `main` / `/ (root)`** to host it directly online.

## Disclaimer
Use all referenced commands and tools **only** on systems you own or have explicit written authorization to test. The Practice Lab is a fully simulated offline sandbox that sends no real network traffic.
