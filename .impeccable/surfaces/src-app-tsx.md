---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: ["src/App.css","src/index.css"]
---

# Surface brief — Cyphers Random Match

- **Scope:** One responsive web screen for configuring and revealing a five-player Cyphers character draw.
- **Mode:** Operate.
- **Audience and job:** A group of five friends sets player names and optional roles, excludes banned characters, then chooses characters together.
- **Proof:** The app uses the supplied 85 local character profiles and role data; all five assignments obey roles, bans, and no-duplicate rules.
- **Constraints:** Desktop-first but usable on phones; keyboard accessible; Korean labels; no remote character assets. A missing valid assignment must explain how to recover.

## Direction contract

**THESIS:** Five player choices become a readable match lineup as the five slots settle one after another, with each lock-in staged like a live match reveal.

**OWN-WORLD:** Arena run-of-show graphics supply a deep blue-green shell, pale scoreboard text, amber ready states, coral bans, clear schedule rows, and a stage-light reveal cue. Motion builds anticipation through a synchronized reel, staggered locks, and a brief light sweep; reduced-motion settings remove travel and flashing.

**STORY:** Set each player's nickname and optional role, mark any banned characters, start the draw, and read each large portrait as its slot locks.

**FIRST VIEWPORT:** A compact header leads to a full-width title row with the full reset action at its far right, then a seven-column player setup with five editable rows and a five-column ban area with search and selected bans. Five large portrait slots fill the next region, with the primary draw control centered beneath them. On narrow screens, setup, bans, and the result lineup stack in that order.

**FORM:** Arena run-of-show and stage wayfinding, assigned candidate 7 of 7; seed:1b435b2b29a6601e. The remote challenger service was unavailable, so this assignment has no challenger cards or quality-bar boards.

**FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
