# Pyramid Puzzle (Tower of Hanoi)

A modern, theme-aware **React + TypeScript** implementation of the classic **Tower of Hanoi** puzzle; built with **Vite** for a fast development and deployment experience.

**Repo:** [https://github.com/crissa-owens/Pyramid-Puzzle](https://github.com/crissa-owens/Pyramid-Puzzle)

---

## Project Background

This app began as a project for my **Freshman-Year Intro to Computer Science Class**, originally written using a framework called **WebEZ**. I later **rewrote the entire application in React + TypeScript**, which improved structure, UI, and user experience.

Because of this rewrite, the commit history doesn’t reflect the full development timeline. A lot of early work happened outside of this repository.

---

## Live Demo

**Demo:** [https://crissa-owens.github.io/Pyramid-Puzzle/](https://crissa-owens.github.io/Pyramid-Puzzle/)


---

## Key Features

* Three difficulty levels (3, 5, or 7 rings)
* Enforced Tower of Hanoi rules
* Move counter + optimal moves display
* Win detection with modal feedback
* Light / Dark theme with preference saving
* Persistent game state via localStorage
* Toggleable instructions panel
* Built using **React, TypeScript, and Vite**

---

## How to Play

1. Click a rod to select the **top ring**
2. Click another rod to move the ring there
3. A ring can only be placed on a **larger ring or an empty rod**
4. Move all rings from **Rod 1 → Rod 3** to complete the puzzle
5. Try to match or beat the minimum possible moves:
   [
   2^n - 1
   ]

---

## Getting Started

### Clone & Install

```bash
git clone https://github.com/crissa-owens/Pyramid-Puzzle.git
cd Pyramid-Puzzle
npm install
```

### Run Locally

```bash
npm run dev
```

Navigate to the local server address printed in your terminal.

### Build for Production

```bash
npm run build
```

### Preview the Production Version

```bash
npm run preview
```

---

## Tech Stack

* **React**
* **TypeScript**
* **Vite**
* **CSS**
* **LocalStorage**

---

## Persistent Storage

Your game progress is saved automatically:

* Ring positions
* Move count
* Difficulty level
* Theme preference
* Instructions panel visibility

So you can refresh or come back later without losing progress.

---

## Enforced Rules & Feedback

Illegal moves (like placing a larger ring on a smaller one) are prevented.

---

## Theme Support

Switch between **Light** and **Dark** mode.

---

## AI Assistance & Documentation

AI tools supported parts of this project:

* **GitHub Copilot helped generate documentation sections**
* **GitHub Copilot assisted with debugging and CSS improvements**
* **ChatGPT assisted with completing and polishing this `README.md` document**

All logic, design choices, and code structure decisions were controlled and reviewed by me.

---

## Code Structure

```
src/
 ├── components/
 │   ├── header/
 │   ├── modal/
 │   ├── ring/
 │   └── rod/
 ├── App.tsx
 ├── App.css
 └── main.tsx
```

* **App.tsx** — central state + logic
* **components/** — reusable UI elements

---

## Future Enhancements

* Timer / challenge mode
* Mobile friendly design
* Persistent best scores or leaderboard

---

## Acknowledgments

Inspired by the classic **Tower of Hanoi**, a logic puzzle and an exercise in recursion and problem-solving.

