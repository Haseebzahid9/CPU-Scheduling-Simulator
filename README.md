<div align="center">

<img src="assets/favicon.svg" width="90" alt="CPU Scheduler Logo" />

<h1>CPU Scheduling Simulator</h1>

<p>
  A professional, fully interactive CPU scheduling simulator built with pure HTML, CSS &amp; Vanilla JavaScript.<br/>
  Visualize <strong>FCFS</strong>, <strong>SJF</strong>, <strong>Round Robin</strong>, and <strong>Priority Scheduling</strong> — with animated Gantt charts,<br/>
  real-time performance metrics, dark/light mode, and live algorithm comparison.
</p>

<p>
  <a href="https://cpu-scheduling-simulator-ten.vercel.app/">
    <img src="https://img.shields.io/badge/Live%20Demo-Vercel-000000?logo=vercel&logoColor=white" alt="Live Demo"/>
  </a>
  <a href="https://github.com/Haseebzahid9/cpu-scheduling-simulator">
    <img src="https://img.shields.io/badge/GitHub-Haseebzahid9-181717?logo=github&logoColor=white" alt="GitHub"/>
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="MIT License"/>
  </a>
  <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5"/>
  <img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3"/>
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript"/>
  <img src="https://img.shields.io/badge/Dependencies-None-brightgreen" alt="No Dependencies"/>
  <img src="https://img.shields.io/badge/PRs-Welcome-brightgreen" alt="PRs Welcome"/>
</p>

<p>
  <a href="https://cpu-scheduling-simulator-ten.vercel.app/">🚀 Live Demo</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/Haseebzahid9/cpu-scheduling-simulator/issues/new?template=bug_report.md">Report a Bug</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/Haseebzahid9/cpu-scheduling-simulator/issues/new?template=feature_request.md">Request a Feature</a>
</p>

---

</div>

## Table of Contents

1. [About the Project](#1-about-the-project)
2. [Key Features](#2-key-features)
3. [Algorithms Implemented](#3-algorithms-implemented)
   - 3.1 [FCFS — First Come First Served](#31-fcfs--first-come-first-served)
   - 3.2 [SJF — Shortest Job First](#32-sjf--shortest-job-first-non-preemptive)
   - 3.3 [Round Robin](#33-round-robin)
   - 3.4 [Priority Scheduling](#34-priority-scheduling-non-preemptive)
4. [Tech Stack](#4-tech-stack)
5. [Getting Started](#5-getting-started)
   - 5.1 [Prerequisites](#51-prerequisites)
   - 5.2 [Installation & Running](#52-installation--running)
   - 5.3 [Using a Local Dev Server](#53-using-a-local-dev-server-optional)
6. [Project Structure](#6-project-structure)
7. [How It Works](#7-how-it-works)
   - 7.1 [Data Flow](#71-data-flow)
   - 7.2 [Algorithm Output Format](#72-algorithm-output-format)
8. [Metrics Reference](#8-metrics-reference)
9. [Responsive Design](#9-responsive-design)
10. [Roadmap](#10-roadmap)
11. [Contributing](#11-contributing)
12. [License](#12-license)
13. [Author](#13-author)
14. [Acknowledgements](#14-acknowledgements)

---

## 1. About the Project

**CPU Scheduling Simulator** is an open-source educational tool designed for **university students**, **teaching assistants**, and **Operating Systems instructors** who want a visual, hands-on way to understand how CPU scheduling algorithms work.

The simulator runs **100% in the browser** — no server, no installation, no configuration. Open `index.html` and it works instantly.

> Designed with a premium iOS/macOS-inspired aesthetic — frosted glass surfaces, spring physics animations, and a full dark/light mode token system — to feel like a serious piece of academic software rather than a homework project.

**Why this project?**

- Most OS simulators are command-line only, making them inaccessible to beginners
- Textbook diagrams are static — this tool lets you see algorithms run on your own data
- All four major non-preemptive scheduling strategies are implemented from scratch as pure functions, making the code highly readable and educational

---

## 2. Key Features

| Feature | Details |
|---|---|
| **4 Scheduling Algorithms** | FCFS · SJF (Non-Preemptive) · Round Robin · Priority Scheduling |
| **Animated Gantt Chart** | Spring-physics stagger animation · hover tooltips with start/end/duration |
| **Performance Metrics Table** | CT · WT · TAT · RT per process · best-WT row highlighted in green |
| **Stat Cards with Count-Up** | Avg Waiting Time · Avg Turnaround · CPU Utilization — animate from 0 on render |
| **Algorithm Comparison Panel** | All 4 algorithms run simultaneously · best card gets green "Best" badge |
| **Comparative Bar Charts** | Animated WT and TAT bar charts across all 4 algorithms |
| **Dark / Light Mode** | Full CSS custom-property token system · smooth 300ms theme transition |
| **CSV Export** | One-click download of results as a `.csv` spreadsheet |
| **Clipboard Copy** | Copy formatted results table to clipboard |
| **Toast Notifications** | Non-blocking feedback for every action · auto-dismiss after 3s |
| **Inline Input Validation** | Red underlines on invalid fields · error message below table · no browser alerts |
| **Randomize Processes** | Generate 5 random processes (AT 0–8, BT 1–10, Priority 1–5) instantly |
| **Add / Remove Processes** | Dynamic row management · Row entry slide-in animation |
| **Fully Responsive** | Desktop (1100px) → Tablet (900px) → Mobile (600px) |
| **Zero Dependencies** | No React · No Vue · No jQuery · No npm · No build step |

---

## 3. Algorithms Implemented

### 3.1 FCFS — First Come, First Served

The simplest and most intuitive scheduling algorithm. Processes are executed strictly in the order they arrive in the ready queue. Once a process starts, it runs to completion with no preemption.

| Property | Value |
|---|---|
| **Selection Rule** | Earliest arrival time (AT); ties broken by Process ID |
| **Preemptive** | No |
| **Starvation Risk** | None |
| **Optimal For** | Batch systems, jobs with similar burst times |
| **Weakness** | Convoy effect — short processes stuck behind long ones |

**Formula applied:**
```
Start Time   = max(current_time, arrivalTime)
CT  = Start + BT
TAT = CT − AT
WT  = TAT − BT
RT  = Start − AT
```

---

### 3.2 SJF — Shortest Job First (Non-Preemptive)

At each scheduling decision point (when the CPU becomes free), the algorithm selects the **arrived process with the shortest burst time**. Provably optimal for minimizing average waiting time among all non-preemptive algorithms.

| Property | Value |
|---|---|
| **Selection Rule** | Minimum BT among arrived processes; ties: AT then ID |
| **Preemptive** | No |
| **Starvation Risk** | Yes — long processes can starve if short ones keep arriving |
| **Optimal For** | Batch systems where burst times are known |
| **Weakness** | Requires advance knowledge of burst times |

---

### 3.3 Round Robin

Each process gets a fixed **Time Quantum** of CPU time. If the process doesn't finish within its quantum, it is preempted and placed back at the end of the ready queue. The Time Quantum is configurable (default: 3 units).

| Property | Value |
|---|---|
| **Selection Rule** | Cyclic — first process in ready queue |
| **Preemptive** | Yes (time-sliced) |
| **Starvation Risk** | None |
| **Optimal For** | Time-sharing systems, interactive environments |
| **Key Parameter** | Time Quantum — small quantum → more context switches; large → approaches FCFS |

**Queue rule used:** When a process exhausts its quantum, newly arrived processes are enqueued **before** the preempted process is re-added.

---

### 3.4 Priority Scheduling (Non-Preemptive)

Each process is assigned a **priority number**. At each scheduling decision, the arrived process with the **lowest priority number** (highest urgency) is selected. Ties broken by arrival time, then Process ID.

| Property | Value |
|---|---|
| **Selection Rule** | Lowest priority number (1 = highest urgency); ties: AT then ID |
| **Preemptive** | No |
| **Starvation Risk** | Yes — low-priority processes may never execute |
| **Optimal For** | Real-time systems where task urgency varies |
| **Weakness** | Without aging, low-priority processes can starve indefinitely |

---

## 4. Tech Stack

| Technology | Role |
|---|---|
| **HTML5** | Semantic document structure — no inline styles or scripts |
| **CSS3** | Custom properties, Flexbox, Grid, keyframe animations, `backdrop-filter` |
| **Vanilla JavaScript (ES6+)** | All business logic, DOM manipulation, algorithm implementations |
| **CSS Custom Properties** | Full design token system (`--accent`, `--bg-surface`, etc.) for light/dark theming |
| **Google Fonts** | [Inter](https://fonts.google.com/specimen/Inter) for UI · [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) for numeric data |

> **Zero npm packages. Zero frameworks. Zero build tools.**  
> The entire project is 27 files — all plain text, fully readable.

---

## 5. Getting Started

### 5.1 Prerequisites

A modern web browser is the only requirement:

| Browser | Minimum Version |
|---|---|
| Google Chrome | 90+ |
| Mozilla Firefox | 88+ |
| Apple Safari | 14+ |
| Microsoft Edge | 90+ |

No Node.js, Python, or any runtime is required to open the project.

---

### 5.2 Installation & Running

**Step 1 — Clone the repository**

```bash
git clone https://github.com/Haseebzahid9/cpu-scheduling-simulator.git
```

**Step 2 — Navigate into the project folder**

```bash
cd cpu-scheduling-simulator
```

**Step 3 — Open the simulator**

```bash
cd cpu-scheduler
```

Now open `index.html` in your browser. You can do this in two ways:

**Option A — File Explorer / Finder (easiest)**
```
Double-click  →  cpu-scheduler/index.html
```

**Option B — Command line (macOS / Linux)**
```bash
open index.html
```

**Option B — Command line (Windows)**
```bash
start index.html
```

The simulator opens immediately. No installation, no loading screen, no login.

---

### 5.3 Using a Local Dev Server (Optional)

A local server is not required, but if you are making code changes and want live-reload, any of these work:

**Using Node.js `serve`**
```bash
# Install once globally
npm install -g serve

# Run from the cpu-scheduler folder
cd cpu-scheduler
serve .
# Open http://localhost:3000
```

**Using Python (built-in)**
```bash
cd cpu-scheduler

# Python 3
python -m http.server 8080

# Python 2
python -m SimpleHTTPServer 8080

# Open http://localhost:8080
```

**Using VS Code Live Server extension**
```
1. Install the "Live Server" extension in VS Code
2. Right-click index.html in the Explorer panel
3. Select "Open with Live Server"
4. Browser opens automatically at http://127.0.0.1:5500
```

---

## 6. Project Structure

```
cpu-scheduling-simulator/
│
└── cpu-scheduler/                  ← Root of the web project
    │
    ├── index.html                  ← App entry point (HTML shell only — no inline CSS/JS)
    │
    ├── assets/
    │   └── favicon.svg             ← SVG CPU chip icon (vector, theme-aware)
    │
    ├── css/
    │   ├── reset.css               ← Universal box-sizing reset, margin/padding zero
    │   ├── variables.css           ← All CSS custom properties — colors, spacing,
    │   │                              fonts, shadows, radii, easing curves
    │   ├── layout.css              ← App shell, panel cards, containers, grid
    │   ├── header.css              ← Header bar, brand logo, nav controls, buttons
    │   ├── input-panel.css         ← Process table, number inputs, PID badges,
    │   │                              delete buttons, validation messages
    │   ├── gantt.css               ← Gantt blocks, time axis, legend, tooltips,
    │   │                              empty state, hover animations
    │   ├── metrics.css             ← Results table, best-row highlight, stat cards,
    │   │                              count-up value display
    │   ├── comparison.css          ← Algorithm comparison grid, algo cards,
    │   │                              "Best" badge, execution order pills
    │   ├── charts.css              ← Horizontal bar chart rows, fill animation,
    │   │                              best-bar green highlight
    │   ├── animations.css          ← All @keyframes (slide-in-up, fade-in,
    │   │                              scale-in, toast-in/out), panel stagger delays,
    │   │                              toast container & styles
    │   └── responsive.css          ← Media queries for tablet (≤900px) and
    │                                  mobile (≤600px) breakpoints
    │
    ├── js/
    │   ├── state.js                ← Central STATE object + getState() /
    │   │                              setState() / resetState() helpers
    │   ├── validation.js           ← validateInputs() — checks AT ≥ 0, BT ≥ 1,
    │   │                              Priority ≥ 1, Quantum ≥ 1, min 2 processes
    │   │
    │   ├── algorithms/
    │   │   ├── fcfs.js             ← runFCFS(processes) — pure function
    │   │   ├── sjf.js              ← runSJF(processes) — pure function
    │   │   ├── roundRobin.js       ← runRoundRobin(processes, quantum) — pure function
    │   │   └── priority.js         ← runPriority(processes) — pure function
    │   │
    │   ├── scheduler.js            ← runAlgorithm() dispatcher +
    │   │                              runAllAlgorithms() + computeStats()
    │   ├── gantt.js                ← renderGanttChart() — builds blocks, axis,
    │   │                              legend, stagger animation
    │   ├── metrics.js              ← renderMetricsTable() + renderStatCards()
    │   │                              with rAF count-up animation
    │   ├── comparison.js           ← renderComparison() + renderBarCharts()
    │   │                              with animated bar fills
    │   ├── export.js               ← exportCSV() download + copyResults()
    │   │                              clipboard write
    │   ├── ui.js                   ← showToast() · toggleTheme() · setRunButtonLoading()
    │   │                              · showElement() / hideElement() helpers
    │   └── main.js                 ← DOMContentLoaded entry point — row creation,
    │                                  event listeners, simulation orchestration
    │
    ├── .gitignore                  ← Ignores OS files, editors, node_modules, dist
    ├── LICENSE                     ← MIT License
    └── README.md                   ← This file
```

---

## 7. How It Works

### 7.1 Data Flow

```
┌─────────────────────────────────────────┐
│           User: Process Table           │
│   P1 AT=0 BT=6  P2 AT=2 BT=4  ...      │
└────────────────────┬────────────────────┘
                     │
                     ▼
            validateInputs()
            ─────────────────
            • AT ≥ 0
            • BT ≥ 1
            • Priority ≥ 1 (if priority mode)
            • Quantum ≥ 1  (if Round Robin)
            • At least 2 processes
                     │
          ┌──────────┴──────────┐
          │                     │
          ▼                     ▼
   runAlgorithm()        runAllAlgorithms()
   (selected algo)       (all 4 simultaneously)
          │                     │
          ▼                     ▼
  { timeline,           { fcfs, sjf,
    processes,            rr, priority }
    avgWT, avgTAT,              │
    cpuUtil }                   │
          │                     │
          ├──► renderGanttChart()          ──► Animated Gantt blocks
          ├──► renderMetricsTable()        ──► CT / WT / TAT / RT table
          ├──► renderStatCards()           ──► Count-up stat boxes
          │                     │
          │             renderComparison() ──► 4 algo cards, Best badge
          └──►          renderBarCharts()  ──► Animated WT + TAT bars
```

### 7.2 Algorithm Output Format

Every algorithm function is a **pure function** — no DOM access, no side effects. It takes an array of process objects and returns a standardised result object:

```javascript
// Input
const processes = [
  { id: 'P1', arrivalTime: 0, burstTime: 6, priority: 2 },
  { id: 'P2', arrivalTime: 2, burstTime: 4, priority: 1 },
];

// Output — same shape for all four algorithms
{
  timeline: [
    { id: 'P1',   start: 0,  end: 6  },   // Execution slice
    { id: 'P2',   start: 6,  end: 10 },
    { id: 'IDLE', start: 10, end: 12 },   // CPU idle gap
  ],
  processes: [
    {
      id:             'P1',
      arrivalTime:    0,
      burstTime:      6,
      completionTime: 6,    // CT
      waitingTime:    0,    // WT
      turnaroundTime: 6,    // TAT
      responseTime:   0     // RT
    },
    // ...
  ]
}
```

---

## 8. Metrics Reference

| Metric | Abbr. | Formula | Definition |
|---|---|---|---|
| Arrival Time | AT | — | Time when the process enters the ready queue |
| Burst Time | BT | — | Total CPU time required by the process |
| Completion Time | CT | — | Time at which the process finishes execution |
| Turnaround Time | TAT | CT − AT | Total elapsed time from arrival to completion |
| Waiting Time | WT | TAT − BT | Time spent waiting in the ready queue (not executing) |
| Response Time | RT | First CPU start − AT | Time from arrival until the process first gets the CPU |

**Summary statistics computed after each run:**

| Statistic | Formula |
|---|---|
| Average Waiting Time | Σ WT / n |
| Average Turnaround Time | Σ TAT / n |
| CPU Utilization | (Total Time − Idle Time) / Total Time × 100% |

---

## 9. Responsive Design

The simulator adapts to all screen sizes:

| Breakpoint | Layout Changes |
|---|---|
| **Desktop** ≥ 900px | 4-column comparison grid · sticky header · full-width Gantt |
| **Tablet** 600–899px | 2-column comparison grid · non-sticky header |
| **Mobile** < 600px | 1-column comparison grid · 1-column stat cards · stacked header · scrollable Gantt and process table |

---

## 10. Roadmap

**Completed:**
- [x] FCFS algorithm with idle gap handling
- [x] SJF Non-Preemptive with shortest-burst selection
- [x] Round Robin with configurable time quantum
- [x] Priority Scheduling Non-Preemptive
- [x] Animated Gantt chart with stagger and spring physics
- [x] Performance metrics table (CT, WT, TAT, RT)
- [x] Animated stat cards with count-up numbers
- [x] Algorithm comparison panel with Best badge
- [x] Comparative bar charts (WT and TAT)
- [x] Dark / Light mode with CSS token system
- [x] CSV export and clipboard copy
- [x] Inline input validation (no browser alerts)
- [x] Toast notification system
- [x] Fully responsive layout

**Planned:**
- [ ] SJF Preemptive — Shortest Remaining Time First (SRTF)
- [ ] Priority Scheduling Preemptive
- [ ] Multilevel Queue Scheduling
- [ ] Step-by-step execution mode (advance one time unit at a time)
- [ ] Process aging visualization (to combat starvation)
- [ ] Save/load process configurations via `localStorage`
- [ ] Print-friendly Gantt chart view (`@media print`)
- [ ] Shareable URL encoding of process configurations
- [ ] Accessibility improvements (ARIA labels, keyboard navigation)

---

## 11. Contributing

Contributions are what make open source such a powerful learning environment. All contributions are **warmly welcomed** — from bug fixes to new algorithms to UI improvements.

### How to Contribute

**1. Fork the repository**

Click the **Fork** button at the top right of the GitHub page.

**2. Clone your fork**
```bash
git clone https://github.com/YOUR-USERNAME/cpu-scheduling-simulator.git
cd cpu-scheduling-simulator
```

**3. Create a feature branch**
```bash
git checkout -b feature/add-srtf-algorithm
# or
git checkout -b fix/gantt-tooltip-overlap
# or
git checkout -b docs/improve-sjf-explanation
```

**4. Make your changes**
```bash
# Edit files in your editor
# Test by opening cpu-scheduler/index.html in a browser
```

**5. Stage and commit your changes**
```bash
git add .
git commit -m "feat: add SRTF (Shortest Remaining Time First) algorithm"
```

**6. Push to your fork**
```bash
git push origin feature/add-srtf-algorithm
```

**7. Open a Pull Request**

Go to the original repository on GitHub and click **"New Pull Request"**. Select your branch and describe what you changed and why.

---

### Commit Message Convention

This project follows [Conventional Commits](https://www.conventionalcommits.org/):

| Prefix | When to Use | Example |
|---|---|---|
| `feat:` | New algorithm, new UI feature | `feat: add SRTF algorithm` |
| `fix:` | Bug fix | `fix: round robin queue order on tied arrivals` |
| `style:` | CSS/visual changes only | `style: improve dark mode contrast ratios` |
| `refactor:` | Code restructuring, no feature change | `refactor: extract gantt block builder to helper` |
| `docs:` | README or code comment changes | `docs: add metrics formula reference` |
| `chore:` | Tooling, .gitignore, project config | `chore: add .editorconfig` |
| `test:` | Adding or fixing tests | `test: add fcfs idle gap edge case` |

### Code Style Guidelines

- Use `const` and `let` — never `var`
- Algorithm functions must be **pure** (no DOM access, no side effects, no global mutation)
- CSS class names: **kebab-case** only (e.g. `gantt-block`, `algo-card`)
- One CSS file per feature area — do not add styles to unrelated files
- No inline `style=""` attributes in HTML
- No inline `onclick=""` handlers — all events bound in `main.js`
- All numbers displayed in tables must use `font-family: var(--font-mono)`

---

## 12. License

Distributed under the **MIT License**.

```
MIT License — Copyright (c) 2025 Haseeb Zahid

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is furnished
to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

See the full [LICENSE](LICENSE) file for details.

---

## 13. Author

<div align="center">

<h3>Haseeb Zahid</h3>

<p>
  Computer Science Student &amp; Open Source Developer
</p>

<p>
  <a href="mailto:haseebzahid4998@gmail.com">
    <img src="https://img.shields.io/badge/Email-haseebzahid4998%40gmail.com-EA4335?logo=gmail&logoColor=white" alt="Email"/>
  </a>
  &nbsp;
  <a href="https://github.com/Haseebzahid9">
    <img src="https://img.shields.io/badge/GitHub-Haseebzahid9-181717?logo=github&logoColor=white" alt="GitHub"/>
  </a>
  &nbsp;
  <a href="https://www.linkedin.com/in/haseebraza4998/">
    <img src="https://img.shields.io/badge/LinkedIn-haseebraza4998-0A66C2?logo=linkedin&logoColor=white" alt="LinkedIn"/>
  </a>
</p>

<p>
  If this project helped you learn about CPU scheduling,<br/>
  consider giving it a ⭐ on GitHub — it means a lot!
</p>

</div>

---

## 14. Acknowledgements

- [Inter Typeface](https://rsms.me/inter/) — Beautiful open-source UI typeface by Rasmus Andersson
- [JetBrains Mono](https://www.jetbrains.com/lp/mono/) — Monospace font optimised for data readability
- Apple Human Interface Guidelines — Design language inspiration
- [Linear.app](https://linear.app) — UI/UX polish and interaction design inspiration
- *Operating System Concepts* (10th ed.) — Silberschatz, Galvin & Gagne — algorithm reference
- *Modern Operating Systems* (4th ed.) — Andrew S. Tanenbaum — scheduling theory reference
- The open-source community for making learning-by-doing possible

---

<div align="center">

**Built with ❤️ by [Haseeb Zahid](https://github.com/Haseebzahid9)**

*For Operating Systems students and educators everywhere*

<br/>

[![GitHub stars](https://img.shields.io/github/stars/Haseebzahid9/cpu-scheduling-simulator?style=social)](https://github.com/Haseebzahid9/cpu-scheduling-simulator)
&nbsp;
[![GitHub forks](https://img.shields.io/github/forks/Haseebzahid9/cpu-scheduling-simulator?style=social)](https://github.com/Haseebzahid9/cpu-scheduling-simulator/fork)

</div>
