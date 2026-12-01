# Pulse template: rules for customising

This repo is a template. It gets copied and re-skinned for each client (new name, data, labels, colours).
When customising, follow these rules. They override anything a client brief implies.

## Locked layout (never change)

1. **Side rail order starts Home, Agents.** Agents always sits directly under Home.
   `PulseLogic.js` enforces this (`NAV` guard near the top). Don't remove the guard.
2. **Records: Ontology is the first tab and is never removed.**
   Order is Ontology, Files, Contacts, then any client tabs. Records opens on Ontology.
   Keep `src/views/pages/RecordsOntology.tsx` and its layout exactly as it is: the graph, the panels, the interactions.
   You may re-theme it (colours come from the theme tokens) and re-label entities and edges in `ONTO_NODES` / `ONTO_EDGES` in `data.js` to fit the client.
   Don't delete, simplify or replace it. `PulseLogic.js` puts it back if `REC_SECTIONS` drops it.
3. **Home centre column stays clean.** In `src/views/pages/Home.tsx` the centre holds only:
   the status pill, the greeting, one subline, the ask box and the chat thread.
   Do NOT add KPI tiles, stat grids, briefing cards, charts or lists there.
   - Numbers and KPIs go on the **Dashboard** (`DashboardKpiBand.tsx`, `KPI_DEFS` in `data.js`).
   - Briefings, inbox items and to-dos go in the **right widget rail** (`HomeWidgetRail.tsx`).

## Top bar tabs

Tabs come from `contextNav` in `PulseLogic.js`. Add as many as you like with any label length.
The sliding highlight (`src/components/NavThumb.tsx`) measures the active tab, so it always sits on it.
Don't go back to a fixed-width or index-based highlight.

## Work tabs

Work's tabs are Tasks, Canvas, Signatures, Calendar (`WORK_SECTIONS` in `data.js`; Calendar keeps the id `schedules`). Approvals live under Agents as a top-bar tab, not in Work.

- **Canvas** (pages, sheets, trackers, pipelines, files): `src/views/pages/work/canvas/`. Seed data: `src/logic/canvasData.js`.
- **Signatures** (prepare, send, sign, certificate): `src/views/pages/work/Signatures.tsx` and `work/signatures/`. Seed data: `src/logic/signData.js`.
- **Calendar** (week, day and month views, agent routines, Up next tasks, Plan my day): `src/views/pages/work/calendar/`. Seed data: `src/logic/calendarData.js`, with days relative to the current week so the demo always opens on a full week.

Re-skin all three through their data files, the same way as `data.js`. All three are frontend only: state lasts for the session (`usePersist`) and resets on reload.

## Brief

The owner's morning brief is a top-bar tab in the Home group: Home, Brief, Dashboard. Keep it between the two.
Page: `src/views/pages/brief/`. Seed data: `src/logic/briefData.js`. Design: `docs/superpowers/specs/2026-11-28-morning-brief-design.md`.

- Re-skin it through `briefData.js` only. The sections are fixed, in this order: headline and voice note, Needs you, the five areas (`areas` ids `inbox`, `messages`, `money`, `customers`, `operations`), Agents overnight, All clear, and the rail (Coming up, Team, Read from). Reword or empty them; don't add new ones. The sticky section bar is built from them.
- The top is the thirty-second read: one headline sentence under the greeting, at most 3 Needs you. Don't open the headline with a greeting or a verdict like "Good week"; the status chip carries the mood. The areas below can run long and should: every item says who, what happened (`text`), why it matters or what Pulse did (`note`), its source and at most one action. Numbers go in an area's `numbers`, never as tiles.
- Every item names its source (a key of `BRIEF_SOURCES`). Use the owner's real name through `greetingName` in `PulseLogic.js`; the brief and Home both read it.
- Make one Needs you item join two or more tools on one record (`joined`). That is the line that sells.
- `sync` ties an item to the rest of Pulse: `inbox` is an `ITEMS` key, `approval` an Approvals id. Acting in the brief then updates the inbox, the Home pill and Agents › Approvals.
- Write `voice.script` for the ear: numbers the way people say them, one line per target id. Put the client's accent first in `voice.lang` (`en-IE` for Irish clients).
- Use `{today}`, `{in:N}` and `{owner}` instead of fixed days or names, so the demo always reads as this morning.
- Coming up reads the Work calendar seed (`calendarData.js`), so keep the two in step.

## Backgrounds

Change them in `src/App.tsx`, one colour each:

- `dashboardBackdrop`: the abstract background behind the Dashboard KPIs.
- `recordsBackdrop`: the wash behind the Records hero and the New record dialog. `""` uses the theme's gradient.

Theme colours (accent, surfaces, text) live in `src/styles/pulse.css` per `[data-theme]`. The default theme is `harbour`.

## Re-importing from Claude Design

`npm run import-design` overwrites `src/views/`, `src/styles/pulse.css`, `src/styles/interactions.css` and `src/logic/`.
That wipes the guards above. Don't run it on a customised copy.

## Before saying done

- `npm run typecheck` passes.
- Check Home, Brief, Dashboard and every Records tab in the browser: highlight on the right tab, Ontology first, Agents under Home, nothing extra in the Home centre.
