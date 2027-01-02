# GenZprep — IBM Track Frontend Sandbox

Isolated frontend sandbox for building the **IBM Placement Track** (all rounds & assessments) matching GenZprep's Navbar + EPAM-style company page UI.

## Quick Start
```bash
npm install
npm run dev
```

## Where to Work
- Open **Placement → IBM** in the navbar (`src/pages/IBM/IBMOptions.jsx`).
- Open **Practice → Digit Challenge** in the navbar to play the timed arithmetic sprint (`src/pages/DigitChallenge/DigitChallenge.jsx`).
- Add IBM round cards, assessment workspaces, and question data inside `src/pages/IBM/`.
- Use `useTheme()` from `../../providers/ThemeContext` so Light/Dark mode works automatically.

## Deliver Back
Run `npm run build` to verify zero errors, then zip **only** `src/pages/IBM/` and send it back.
