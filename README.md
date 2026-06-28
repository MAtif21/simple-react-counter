# Simple React Counter

A minimal counter application built with React and Vite. It demonstrates basic state management using the `useState` hook, with bounded increment and decrement controls.

## Features

- **Interactive counter** — Displays a numeric counter that updates in real time as you interact with the app.
- **Increment control** — "Add Value" button increases the counter by 1 on each click.
- **Decrement control** — "Remove Value" button decreases the counter by 1 on each click.
- **Bounded range** — Counter is clamped between **0** (minimum) and **20** (maximum); buttons stop changing the value at those limits.
- **Default starting value** — Counter initializes at **10**.
- **Tailwind CSS styling** — Buttons and layout styled with utility classes (blue increment, red decrement).
- **Fast development** — Powered by Vite with Hot Module Replacement (HMR) for instant feedback during development.
- **Light/dark theme support** — Base styles adapt to the user's system color preference.

## Tech Stack

| Technology   | Purpose                          |
| ------------ | -------------------------------- |
| React 19     | UI components and state management |
| Vite 7       | Build tool and dev server        |
| Tailwind CSS 4 | Utility-first styling          |
| ESLint       | Code linting                     |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm (included with Node.js)

### Installation

```bash
npm install
```

### Development

Start the development server with HMR:

```bash
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`) in your browser.

### Build

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

### Lint

Run ESLint across the project:

```bash
npm run lint
```

## Project Structure

```
simple-react-counter-main/
├── public/              # Static assets
├── src/
│   ├── assets/          # Images and other media
│   ├── App.jsx          # Main counter component
│   ├── App.css          # App-specific styles (Tailwind imports)
│   ├── main.jsx         # Application entry point
│   └── index.css        # Global base styles
├── index.html           # HTML shell
├── vite.config.js       # Vite configuration
└── package.json         # Dependencies and scripts
```

## How It Works

The counter logic lives in `src/App.jsx`:

- `useState(10)` holds the current count, starting at 10.
- **Add Value** calls `setCounter` and only increments when the current value is below 20.
- **Remove Value** calls `setCounter` and only decrements when the current value is above 0.
