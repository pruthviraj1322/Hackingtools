# Hackingtools — Web Console

An offline, browser-based cybersecurity toolkit catalog, command reference, and simulated ethical-hacking practice lab. Built strictly for **authorized security testing and educational use**.

## Features

1. **Catalog (`215` tools · `21` categories · `63` tags)**
   - Instant search, category & tag filtering, favorites (`localStorage`), and a tool detail modal with install/run commands, usage cheatsheets, lab-safe notes, and automatic `<target>` placeholder substitution.
2. **Smart Recommender**
   - Offline plain-English intent matcher that ranks matching tools and cheatsheets for your goal.
3. **Practice Lab (Simulated Offline Sandbox)**
   - 10 hands-on missions (1,240 XP) against a safe virtual target (`10.10.10.5` / `lab.local`) with zero real network traffic.
   - Interactive simulated shell supporting `sudo`, `nmap`, `subfinder`, `dig`, `curl`, `ffuf`, `gobuster`, `whatweb`, `nikto`, `ping`, `ip`, `ss`, `grep`, `head`, `tail`, `wc`, pipes, `chmod`, `audit-headers`, `jwt-check`, `sqli-lesson`, `xss-lesson`, real `haiti` / `base64` / `md5sum` / `sha256sum`, and a built-in `nano` editor backed by `localStorage`.
   - 5-phase **Ethical Hacker Learning Roadmap** checklist.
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
