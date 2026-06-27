# Plan: Zaria Market Pulse - Lightweight Community Web App

## Scope Summary
Build a mobile-first, ultra-lightweight web application for commodity price tracking and trader discovery in Zaria, optimized for 2G/3G networks. The app will feature a multilingual UI (English/Hausa), high-contrast light/dark modes, and a minimalist design using native system fonts and blocky components.

## Non-Goals
- Remote database persistence (client-side only for this session).
- External font loading.
- Complex animations or heavy graphical assets.
- Real-time price API integration (using static/mock data for comparison).

## Assumptions
- The app is a single-page application (SPA).
- Persistence of user preferences (language/theme) will use `localStorage`.
- Commodity prices and trader data will be defined as static constants within the application.

## Affected Areas
- **Frontend**: All UI components, state management for language and theme, layout.
- **Data Layer**: Static JSON/Constants for commodities and traders.
- **Styling**: Tailwind CSS for high-contrast themes and minimalist layout.

## Ordered Phases

### Phase 1: Foundation & Theming
- Set up high-contrast light/dark mode variables in CSS.
- Implement the "Global App Controls" (Sticky header with Language and Theme toggles).
- **Owner**: `frontend_engineer`

### Phase 2: Multilingual Infrastructure
- Create a localization mapping for English and Hausa based on the provided requirements.
- Implement a hook or context to manage the active language across the app.
- **Owner**: `frontend_engineer`

### Phase 3: Commodity Price Tracking
- Define the commodity data structure (Maize, Rice, Beans, Yam, Fuel).
- Build the "Market Pulse" comparison matrix (Sabon Gari vs. Samaru).
- Implement high-contrast visual trend indicators (Up/Down arrows).
- **Owner**: `frontend_engineer`

### Phase 4: Trader Directory
- Define the Trader data structure.
- Build the directory list with large interactive "Click-to-Call" buttons.
- Ensure 48x48 pixel minimum hit areas for all interactive elements.
- **Owner**: `frontend_engineer`

### Phase 5: Optimization & Cleanup
- Ensure only native system fonts are used.
- Final accessibility check (contrast ratios, hit areas).
- Remove any unused boilerplate components/styles.
- **Owner**: `quick_fix_engineer`

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Implementation of core features, theming, and multilingual support.
2. quick_fix_engineer — Final optimization and accessibility polish.

**Per-agent instructions:**

### 1. frontend_engineer
- **Phases:** 1, 2, 3, 4
- **Scope:** 
    - Implement the sticky header with Language/Theme toggles.
    - Setup Tailwind for pure black (#000000) vs pure white (#FFFFFF) themes.
    - Create the localized data constants for commodities and traders.
    - Build the Price Comparison Matrix and Trader Directory using blocky, high-contrast UI.
    - Ensure `tel:` links are used for trader call buttons.
- **Files:** `src/App.tsx`, `src/index.css`, `src/components/` (new components as needed)
- **Depends on:** none
- **Acceptance criteria:** App toggles themes and languages instantly. Prices are compared side-by-side. Trader buttons are large and functional.

### 2. quick_fix_engineer
- **Phases:** 5
- **Scope:** 
    - Audit CSS to ensure no external fonts or heavy styles (shadows/gradients) remain.
    - Verify hit areas (min 48px).
    - Ensure contrast ratios meet 4.5:1.
- **Files:** `src/index.css`, `src/App.tsx`
- **Depends on:** frontend_engineer
- **Acceptance criteria:** No external asset requests (fonts/images) in network tab. Perfect high-contrast accessibility scores.
