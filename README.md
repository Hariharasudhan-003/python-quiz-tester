# Project 3: Interactive Python Quiz & Knowledge Tester

A dynamic multiple-choice quiz engine testing **Python, OOPs, DSA & Algorithms, and SQL/CS Core** fundamentals, built in **two versions**:
1. **Interactive Web App (`index.html`)** — Ready to deploy on **Netlify** or **GitHub Pages** for your portfolio live link.
2. **Python CLI (`main.py`)** — Original OOP quiz engine using `random`, `time`, and `json`.

## Features
- **30 curated MCQs** across `Python Basics`, `OOPs`, `DSA & Algorithms`, and `SQL & CS Core` *(20 in CLI + 30 in Web App)*
- **Randomized question order & randomized options** (Fisher-Yates shuffle / `random.shuffle`)
- Configurable **Category**, **Difficulty** (`Easy`, `Medium`, `Hard`), **Question Count** (`5`, `10`, `15`, `20`), and **Per-question Countdown Timer** (`15s`, `20s`, `30s`, `Off`)
- Live circular **SVG Timer Ring**, **Streak Counter**, syntax-styled Python code blocks, and instant explanations
- **Keyboard shortcuts**: `1`–`4` or `A`–`D` to pick an option, `Enter` for Next Question
- Detailed **Results Dashboard** with animated score ring, accuracy, time taken, best streak & full answer review
- Persistent **High Score Leaderboard** (`localStorage` in browser / `highscores.json` in Python CLI) with JSON export
- **Light / Dark theme** toggle matching the portfolio Purple & White theme

## Project Structure
```text
Project3/
├── index.html   # Web app UI (Netlify / GitHub Pages entry point)
├── style.css    # Responsive Purple & White / Dark theme styles
├── app.js       # QuizEngine, Fisher-Yates shuffle, timer & leaderboard
├── main.py      # Python 3 CLI quiz engine (random, time, json)
└── README.md    # Documentation & deploy instructions
```

## Run Locally
### Web App
Open [index.html](index.html) directly in any browser.

### Python CLI
```bash
python main.py
```

## Deploy (Netlify / GitHub Pages)
Push this folder to a new GitHub repo (e.g. `python-quiz-tester`), then:
- **Netlify:** Connect repo → Build command: *(empty)* → Publish directory: `.` → **Deploy**
- **GitHub Pages:** Settings → Pages → Branch: `main`, Folder: `/ (root)` → **Save**
