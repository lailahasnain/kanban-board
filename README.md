# Kanban Board – Order Management System

## Live Demo
[Link to be added after Vercel deployment]

---

## Reviewer Guide
Here's where to find each feature when evaluating the app:

- **Drag and drop** — grab any order card and drag it to a different column or position within the same column
- **Create order** — click the file/pen icon in the left sidebar; fill in Order Number and Part (required), select a column, and submit
- **Delete order** — click any card to open the detail modal, scroll to the bottom, click "Delete Order"
- **Change priority** — open any card modal; click one of the three priority buttons (Standard, High Priority, Critical Path) under Order Details — the card badge updates immediately
- **Sort and filter** — click any column header to reveal a sort and filter dropdown; sort by priority ascending/descending or filter to show only one priority level
- **View order details** — click any card to open the full detail modal with Order Details, Process Details, and department file tabs

---

## Setup
```bash
npm install
npm run dev
```
Runs locally at `http://localhost:5173`

---

## Tech Stack
- **React 19**
- **TypeScript** — strict typing throughout, `verbatimModuleSyntax` enforced
- **Tailwind CSS v3** — utility-first styling, no CSS files beyond base setup
- **Vite 8** — build tool and dev server
- **UUID** — order ID generation
- **React Icons** — icon library
- **HTML5 Drag and Drop API** — native browser API, no DnD library
- **localStorage** — client-side persistence, no backend

---

## What I Built
From the listed interactive features I implemented:
- **Create order** — via sidebar icon, full modal with order + process details, column selection, required field validation
- **Delete order** — from within the order detail modal
- **Change priority** — inline from the detail modal, updates card badge immediately
- **Sort and filter** — per column, toggled from the column header; drag and drop correctly handles filtered views
- **Drag and drop** — between and within columns using the native HTML5 API

`react-beautiful-dnd` is unmaintained and incompatible with React 19. Rather than pin to an older React version or force-install a broken dependency, I implemented drag and drop natively — fewer dependencies, no version lock-in, and direct control over the drop logic.

---

## Architecture Decisions

**State management — `useState` only**
The board is a single nested object. All mutations (drag, add, delete, priority change) are pure transformations on that object. A state library like Redux or Zustand would add overhead without simplifying anything at this scale.

**Form state — single state object**
`CreateOrderModal` manages all fields in a single `FormState` object with one `update()` helper rather than individual `useState` calls per field. Keeps the component readable and makes validation straightforward.

**Data model**
Orders are typed end-to-end from `src/types/index.ts` — the same `Priority` union type drives the card badge, the filter dropdown, and the modal picker with no duplication. Shared display constants like `priorityStyles` live in `src/utils/priority.ts` and are imported where needed.

**localStorage persistence**
A `useEffect` syncs board state to localStorage on every change. On load, the board is initialised from localStorage if available, falling back to seed data. This makes the app feel stateful without a backend.

**Component breakdown**
- `App.tsx` owns all state and handlers — no prop drilling beyond one level
- `Column` handles its own sort/filter state locally since it doesn't affect other columns
- `Card` is purely presentational
- Modals receive only what they need via props

**Accessibility**
All icon-only buttons have `aria-label` attributes. Modals use `role="dialog"`, `aria-modal`, and `aria-labelledby`. Form inputs are wired to labels via `htmlFor`. The order detail modal closes on Escape key.

**No routing**
Single-page app with one view. React Router would add complexity without benefit here.

---

## What I Skipped and Why
- **Backend / real API** — out of scope for the assessment timeframe; data is seeded and persisted client-side
- **File upload in modal** — the Files section renders placeholder entries; actual upload functionality would require a backend
- **Tag editing** — tags display as `+Tag` placeholders; editable tags were deprioritised in favour of the core CRUD and drag/drop interactions
- **Tests** — given the 2-3 hour timeframe, tests were deprioritised; the drag logic and priority sort would be the first candidates

---

## AI Usage Disclosure
I used Claude (Anthropic) as a development aid during this project, specifically to accelerate setup and debug configuration issues (dependency conflicts, TypeScript `verbatimModuleSyntax` enforcement, Tailwind v3/v4 differences).

The data model, component architecture, and feature prioritisation decisions were mine. I can walk through any part of the codebase and explain the reasoning behind it.

---

## What I'd Add With More Time
- Real API integration with persistent backend storage
- Editable order fields directly in the modal
- Tag creation and filtering
- Animations on card drag and modal open/close
- Unit tests for drag logic and state mutations
- Mobile responsive layout
- Keyboard navigation for the Kanban board itself

---

## Known Limitations / Tradeoffs
- **Background image** — using a stock photo substitute; the original asset was not provided
- **Joby icon** — using a close approximation; would use the exact asset from the Figma file in a work environment
- **localStorage only** — board state is browser-specific; a reviewer on a different machine sees seed data, not local changes
- **No optimistic updates** — all state changes are synchronous and local; in a real app with an API these would need error handling and rollback
- **Styling fidelity** — approximated from screenshots; exact typography, spacing, and iconography would be pulled from the Figma file in a real work environment
