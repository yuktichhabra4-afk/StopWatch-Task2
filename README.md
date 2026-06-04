# ⏱️ Interactive Stopwatch

A modern, user-friendly web application for accurate time tracking and lap recording.

## 📌 Overview

This project implements a responsive stopwatch with start, pause, reset, and lap tracking features. It is built using vanilla HTML, CSS, and JavaScript with clean separation between presentation and behavior.

## ✨ Features

- Start, pause, and reset the stopwatch
- Record multiple laps with lap duration tracking
- Display total elapsed time and lap durations
- Remove individual lap entries
- Automatic fastest and slowest lap statistics
- Responsive design for desktop and mobile devices
- Smooth UI animations and gradient styling

## 📁 Project Files

- `index.html` — Main application markup
- `style.css` — Styling and responsive layout
- `script.js` — Stopwatch and lap tracking logic
- `package.json` — Project metadata and scripts
- `README.md` — Project documentation

## 🚀 Getting Started

### Option 1: Open Locally

1. Open `index.html` in your web browser.

### Option 2: Run a Local Development Server

If you want to run the app locally through a server, use Python:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## ▶️ Usage

- Click **Start** to begin timing.
- Click **Lap** while running to record the current interval.
- Click **Pause** to stop the timer temporarily.
- Click **Reset** to clear the timer and lap history.
- Delete individual laps using the **Delete** button next to each lap.

## 🛠 Scripts

The `package.json` includes basic convenience scripts:

- `npm run dev` — Start a local server using Python
- `npm run build` — Show a message that no build is required

## 📄 Notes

- The stopwatch updates in 10ms increments.
- Lap times are displayed newest first.
- Fastest and slowest lap statistics update automatically.

## 📝 License

This project is provided under the MIT License.
