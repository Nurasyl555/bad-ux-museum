# The Unusable UI Museum (Музей худшего UX)

**Live Demo:** [https://Nurasyl555.github.io/bad-ux-museum](https://Nurasyl555.github.io/bad-ux-museum)

---

## Project Idea Description

**The Unusable UI Museum** is an interactive comedy puzzle game inspired by *Bad UI Battles* and *Neal.fun*. Players tour 6 exhibits inside a satirical museum of dark patterns and cursed web forms, guided by a sarcastic clip-style assistant (**UX-Bot Boris**). Every exhibit is a playable React challenge where everyday UI tasks—closing a cookie banner, adjusting volume to 50%, typing a 4-digit SMS code, creating a password, passing a CAPTCHA, and accepting Terms of Service—actively fight back with physics, runaway buttons, hungry bugs, and deceptive traps.

### Key Highlights
- **6 Distinct Playable Exhibits:**
  1. **Cookie Apocalypse:** Catch a runaway "Reject Optional" button (exhausts after 5 dodges) or discover the hidden Accessibility "Freeze Runaway UI" toggle.
  2. **Gravity Volume Seesaw:** Balance a rolling marble inside `48–52%` for 1.5 seconds on a `requestAnimationFrame` tilting beam.
  3. **4-Dimensional SMS Code:** Match a sticky-note 4-digit code using a leaky air pump, a slot machine reel, an inverted slider, and a `+1` button that swaps places with `Reset` after every click.
  4. **Paranoid Password Vault:** Satisfy 5 live rules simultaneously while feeding **Vasily the Bug (`🐛`)** lettuce before he eats characters from your input.
  5. **Live "Not a Toaster" CAPTCHA:** Click 3 traffic lights *only* during their GREEN phase while tiles periodically shuffle.
  6. **Final Boss — Legal Dragon:** Break the Legal Dragon's 5-HP shield by checking absurd clauses, then identify the ONE real submit button among 3 lookalike traps.
- **Zero-Asset Web Audio Arcade SFX:** Procedural boings, air-pump puffs, error buzzes, and victory fanfares.
- **Bilingual (`RU` / `EN`) + Survivor Certificate:** Instant language switcher, Gallery Jump menu, Rage Clicks & Sanity meter, and a personalized completion certificate.

---

## Exact Prompt Used

```text
Create a completely original, hilarious, interactive, and mobile-responsive React + Vite game called "The Unusable UI Museum — Bad UX Battles" with zero external audio assets or backend dependencies.

Concept & Core Experience:
Design a satirical museum of terrible user interfaces and dark patterns where the player must survive 6 escalating UI challenges while guided by a sarcastic AI assistant ("UX-Bot Boris"). Track live Elapsed Time, Rage Clicks, and a Sanity Meter (%), include synthesized Web Audio arcade sound effects, support both Russian and English via a 1-click RU/EN header toggle, and award a personalized Survivor Certificate at the end.

Requirements:
1. Exhibit #1 — Cookie Apocalypse:
   - Display a huge glowing "Accept All & Surrender Soul (847 ad partners)" trap button and a tiny "Reject Optional" button that dodges the cursor/taps around the arena.
   - Make it fairly solvable in two ways: either chase the button 5 times until it gets exhausted and stops moving, OR find a hidden "Freeze Runaway UI" switch inside a collapsible Accessibility corner menu.

2. Exhibit #2 — Gravity Volume Seesaw:
   - Implement a real-time 60 FPS physics seesaw using requestAnimationFrame where a volume marble rolls under gravity and friction along a tilting beam (-22° to +22°).
   - Players must tilt the beam using buttons or an angle slider to hold the marble between 48% and 52% for 1.5 continuous seconds.

3. Exhibit #3 — 4-Dimensional SMS Code:
   - Generate a random 4-digit code on a tilted yellow sticky note and force the user to enter it via 4 cursed widgets:
     1) A leaky air pump that loses pressure over time unless locked;
     2) A spinning slot-machine digit reel with a Stop button;
     3) An inverted slider (dragging left increases the digit);
     4) A "+1" counter button that swaps positions with a "Reset" trap button after every click.

4. Exhibit #4 — Paranoid Password Vault:
   - Live rule checklist (min 6 chars, uppercase letter, digits summing to 21, cosmic snack/cat emoji with quick-insert chips) PLUS an interactive bug pet ("Vasily 🐛") with a draining fullness bar who eats the last character of the password if not fed lettuce in time.

5. Exhibit #5 — Live "Not a Toaster" CAPTCHA:
   - A 3x3 grid of cycling traffic lights and decoy emojis (toasters, croissants, robots) that shuffles every 2.4 seconds. Players must click 3 traffic lights specifically while they are GREEN; clicking red lights or decoys deducts a point.

6. Exhibit #6 — Final Boss: Terms of Service:
   - Display a "Legal Dragon" boss with a 5-HP bar. Checking 5 absurd legal clauses drops the shield, unlocking 4 bottom submit buttons where 3 are malicious lookalikes ("Complete Degradation", "Delete Account Forever", "Cancel & Restart") and only 1 is genuine.

7. Museum HUD & Victory Screen:
   - Include a top progress stepper, a "Jump to Room" gallery dropdown so reviewers can inspect any exhibit freely, sound mute toggle, and a final Survivor Certificate showing player name, time, rage clicks, remaining sanity, and earned rank.
```

---

## Tech Stack

- **React 19** & **Vite**
- **Web Audio API** (synthesized arcade SFX)
- **Lucide React** (icons)

## Running Locally & Deploying

```bash
npm install
npm run dev
npm run build
npm run deploy
```
