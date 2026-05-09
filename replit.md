# Thinking Companion

A quiet personal tool for working through decisions and ideas using structured reasoning frameworks.

## What it does

You bring a decision, a problem, or an idea. The app walks you through it using one of six time-tested frameworks — each one designed to reveal what you already know but haven't clearly articulated. All your thinking is saved locally in your browser.

## Frameworks

- **First Principles** — Strip everything back to what is undeniably true
- **Pre-mortem** — Imagine it failed. Now figure out why.
- **Socratic Method** — The right question is sharper than any answer
- **Devil's Advocate** — Challenge every assumption, including the ones you love
- **10 / 10 / 10** — How will you feel in 10 minutes, 10 months, 10 years?
- **Steel Man** — Build the strongest version of the view you most want to dismiss

## Tech Stack

- React 19 + TypeScript
- Vite (port 5000)
- React Router v7
- Framer Motion (animations)
- Lucide React (icons)
- localStorage (persistence — no backend needed)

## Project Structure

```
src/
  App.tsx          — Router and layout shell
  types.ts         — TypeScript interfaces (ThinkingSession, Framework, etc.)
  frameworks.ts    — The 6 reasoning frameworks with all their questions
  storage.ts       — localStorage read/write helpers
  index.css        — Design system (Playfair Display + DM Sans, warm amber palette)
  pages/
    Home.tsx       — Welcome + recent sessions
    NewSession.tsx — Framework picker + session title
    Session.tsx    — Guided thinking with auto-save and progress sidebar
    History.tsx    — Past sessions, deletable
```

## User Preferences

- No emojis in the UI
- Warm, unhurried aesthetic — textured paper background, serif headings, amber accents
- Everything local — no accounts, no tracking, no backend
