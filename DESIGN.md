---
name: 예그린아 랜덤 매치
description: 경기 전 다섯 명의 조합을 정하고 순서대로 결과를 공개하는 사이퍼즈 내전 도구.
colors:
  ink: "#0b161f"
  surface-navigation: "#101f29"
  surface-inset: "#0e1c25"
  panel: "#14242f"
  surface-slot: "#152732"
  panel-raised: "#1b2e39"
  surface-hover: "#1a303a"
  surface-running: "#192c36"
  surface-locked: "#18323a"
  line: "#2a414a"
  line-strong: "#40565c"
  paper: "#edf3ef"
  muted: "#9aafb2"
  mint: "#9ae4d1"
  amber: "#f0c472"
  coral: "#ec806d"
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "clamp(32px, 4vw, 51px)"
    fontWeight: 760
    lineHeight: 1.13
    letterSpacing: "-0.055em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.5
  micro:
    fontFamily: "-apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "7px"
    fontWeight: 750
  slot-label:
    fontFamily: "-apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "8px"
    fontWeight: 800
  section-label:
    fontFamily: "-apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "9px"
    fontWeight: 750
  helper:
    fontFamily: "-apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "10px"
    fontWeight: 400
  control:
    fontFamily: "-apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "11px"
    fontWeight: 700
  player-name:
    fontFamily: "-apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "12px"
    fontWeight: 650
  supporting-copy:
    fontFamily: "-apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "13px"
    fontWeight: 400
  brand:
    fontFamily: "-apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "15px"
    fontWeight: 800
  mobile-title:
    fontFamily: "-apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "16px"
    fontWeight: 760
  panel-title:
    fontFamily: "-apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "18px"
    fontWeight: 760
  mobile-display:
    fontFamily: "-apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "clamp(31px, 9vw, 43px)"
    fontWeight: 760
  slot-number:
    fontFamily: "-apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "clamp(36px, 4vw, 52px)"
    fontWeight: 760
rounded:
  xxs: "2px"
  xs: "4px"
  sm: "6px"
  md: "8px"
  lg: "10px"
  xl: "13px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "34px"
components:
  draw-button:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0 14px"
    height: "42px"
  panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.paper}"
    rounded: "{rounded.lg}"
    padding: "20px 21px"
---

# Design System: 예그린아 랜덤 매치

## Overview
**Creative North Star: "Arena Run of Show"**

The screen borrows the clear sequencing of an arena's run-of-show and match signage. It gives the group a working lineup desk first, then brings in stage energy when the character draw begins. Player names, roles, bans, and portraits stay readable while the reveal moves through its five lock-ins.

The interface uses a deep blue-green field, pale scoreboard text, amber ready states, and coral bans. Motion carries anticipation through one synchronized reel and five distinct lock-ins. Reduced-motion preferences remove the movement and flashes while preserving the sequence and result states.

**Key Characteristics:**
- Arena-dark shell with calm, legible control surfaces.
- Match rows and numbered slots make the five-player sequence clear.
- Mint marks interaction and confirmed picks; amber marks ready or moving states; coral marks banned characters.
- Character portraits remain the most prominent result content.

## Colors
The palette keeps controls grounded in a deep arena setting and reserves brighter colors for actions and state.

### Primary
- **Arena Ink** (#0b161f): Page ground.
- **Scoreboard Surface** (#14242f): Player and ban panels.
- **Paper Light** (#edf3ef): Headlines and important copy.
- **Quiet Signal** (#9aafb2): Supporting labels and secondary copy.

### Secondary
- **Stage Mint** (#9ae4d1): Primary action, focus ring, and locked slot.
- **Ready Amber** (#f0c472): Section labels and active draw state.

### Tertiary
- **Ban Coral** (#ec806d): Banned count, strike, and impossible-state guidance.

## Typography
**Display / Body Fonts:** The platform sans stack with Korean system fallbacks. Display text is compact and firm; body labels stay plain and highly scannable.

### Hierarchy
- **Display** (760, 32–51px, 1.13 line height, -0.055em tracking): Page title.
- **Title** (650–800, 16–18px): Panel and result headings.
- **Body** (400–700, 10–13px, 1.5 line height): Inputs, names, helper text.
- **Label** (700–800, 8–10px, tracked): Slot state, role, and match metadata.
- **Observed supporting steps:** 7px, 8px, 9px, 10px, 11px, 12px, 13px, 15px, and 16px; the compact values serve roster labels and metadata, while 15px and 16px serve brand and mobile panel titles. Fluid display endpoints also include 31px, 36px, 43px, and 52px.

## Layout
The desktop canvas caps at 1370px and uses a two-column setup area above a five-column result lineup. The player panel gets a slight width advantage over the ban panel. The roster scrolls inside its panel so all 85 characters can be searched without pushing the results far down. At 900px, setup panels stack; at 600px, result slots form two columns with the fifth spanning the row. Spacing uses 7–15px within controls, 20–21px inside panels, and 31–34px between primary regions.

## Elevation & Depth
The interface is mostly flat. Distinct layers come from tonal surfaces and full borders. Portraits use a restrained offset drop shadow to separate the supplied art from the dark slot. The primary action lifts slightly on hover; no ambient glow is used for decoration.

## Shapes
Control rows and buttons use compact 6–8px corners. Main panels use 10–13px corners. Borders stay visible in the low-contrast arena palette. Portraits keep their source silhouette; no geometric masks reshape character art.

## Components
- **Navigation:** A short top bar with a small CY mark, the requested product name, and the five-player status. The always-visible full reset action sits beside the main title.
- **Inputs:** Dark, border-framed player rows with editable nicknames and native role selects; focus adds a mint border.
- **Ban roster:** Compact searchable portrait buttons; selected bans use coral text, a clear strike, and removable chips.
- **Panels:** Tonal rectangles with one full border, small section label, title, and grouped controls.
- **Character slots:** Five equal stage panels show player name and state above the portrait and the assigned character and role below it.
- **Draw button:** Mint primary action with a small reel mark; disabled during the sequence and enabled again when results settle.

## Do's and Don'ts
### Do:
- **Do** keep nicknames and roles visible when the character result is revealed.
- **Do** preserve the shared start and one-by-one stop sequence.
- **Do** use mint for focus and confirmed character slots, amber for readiness, and coral for bans.
- **Do** honor `prefers-reduced-motion` while keeping result order clear.

### Don't:
- **Don't** hide the current ban list behind a separate settings route.
- **Don't** let slot motion obscure character names or role labels.
- **Don't** bring back the removed instruction sentence under the page title.
- **Don't** use decorative status codes without a user-facing meaning.
