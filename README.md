# Vynqe Dashboard
live url : https://vynqe-enterprise-dashboard.vercel.app/
Vynqe Dashboard is a single-page React dashboard for exploring a decision-operations platform. It presents example client, decision, consistency, AI-usage, signal, policy, report, and integration information in a compact administrative interface.

> **Important:** This repository currently implements a front-end demonstration, not a connected production platform. The dashboard reads hard-coded sample records from `src/data/data.js`. It does not call an API, persist changes, authenticate users, or generate downloadable reports. Several controls are visual demonstrations rather than completed actions.

## Contents

- [Quick start](#quick-start)
- [How the application works](#how-the-application-works)
- [Project structure](#project-structure)
- [File-by-file guide](#file-by-file-guide)
- [Data and behavior boundaries](#data-and-behavior-boundaries)
- [How to extend the project](#how-to-extend-the-project)

## Quick start

The project uses npm, Vite, React 18, Tailwind CSS, Recharts, and Lucide icons.

```bash
npm install
npm run dev
```

Vite prints a local URL (usually `http://localhost:5173`). Open it in a browser to use the dashboard.

Other useful commands:

```bash
npm run build    # Create an optimized production build in dist/
npm run preview  # Serve the production build locally for inspection
```

There is no test or lint script configured in `package.json`.

## How the application works

1. The browser loads `index.html`, which provides the HTML document and an empty element with the ID `root`.
2. `src/main.jsx` finds that element and mounts the React application using `createRoot`. It imports the global stylesheet through `src/index.css`.
3. `src/App.jsx` owns the currently selected page and whether the sidebar is collapsed. It renders the persistent `Sidebar` and `Topbar`, then looks up the selected page in `PAGE_MAP`.
4. The selected page component renders its own layout and imports the sample data and shared components it needs. Most pages are in `src/components/tabs/`.
5. Shared presentation pieces (for example, cards, charts, drawers, and tables) live in `src/components/`. The underlying example records live in `src/data/data.js`.
6. Tailwind utility classes handle much of the spacing and layout. The project-specific design tokens and reusable component classes are defined in `src/styles/globals.css`.

Navigation is implemented with React state, not a URL router. Clicking a sidebar item changes the selected page in memory; the browser address does not change. The `key={page}` on the active page causes that page component to be remounted when switching pages, so its local selections and filters start over when revisited.

## Project structure

```text
.
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── components/
    │   ├── [shared dashboard components]
    │   └── tabs/
    │       └── [one component per dashboard page]
    ├── data/
    │   └── data.js
    ├── styles/
    │   └── globals.css
    └── utils/
        └── helpers.js
```

## File-by-file guide

### Root files

#### `index.html`

The HTML shell Vite serves to the browser. It sets the document language, character encoding, viewport behavior, and browser tab title. The `#root` element is the mount point used by React, and the module script points to `/src/main.jsx`.

The favicon currently points to `/vite.svg`, which is Vite's starter icon path; the repository's listed source files do not include a custom Vynqe favicon. Change that link if the app gets a product favicon.

#### `package.json`

The project manifest names the app, marks it private, declares it as an ES module project, and lists scripts and dependencies.

- `dev`, `build`, and `preview` are Vite commands for local development, production bundling, and local inspection of the production output.
- `react` and `react-dom` provide the UI framework and browser renderer.
- `lucide-react` supplies the icons used in navigation, buttons, and cards.
- `recharts` supplies the charts.
- Vite and its React plugin provide the development server and JSX-aware build pipeline.
- Tailwind CSS, PostCSS, and Autoprefixer provide utility-class generation and CSS processing.
- `@types/react` and `@types/react-dom` are type definitions; the application source itself is JSX/JavaScript rather than TypeScript.

#### `package-lock.json`

The npm-generated dependency lockfile records the resolved dependency tree and versions. Keeping it alongside `package.json` makes installs reproducible across machines. Normally update it through npm when dependencies change; do not hand-edit it.

#### `vite.config.js`

Configures Vite and enables `@vitejs/plugin-react`. That plugin lets Vite process React JSX and supports the React development experience. There are no custom aliases, server settings, or build options here.

#### `tailwind.config.js`

Tells Tailwind which files to scan for class names: `index.html` and JavaScript/TypeScript source under `src/`. Tailwind uses those files to generate only the utility classes the project uses. The theme and plugin lists are currently unextended and empty.

#### `postcss.config.js`

Registers Tailwind and Autoprefixer in the PostCSS pipeline. Tailwind expands the directives in the stylesheet into utility CSS; Autoprefixer adds vendor prefixes where needed for browser compatibility.

### Application entry and shell

#### `src/main.jsx`

The browser entry point. It imports React's `StrictMode`, React DOM's `createRoot`, the CSS entry point, and `App`. It mounts `<App />` inside `#root` and wraps it in `StrictMode`, which helps surface certain problematic patterns during development. `StrictMode` does not add a visible UI feature.

#### `src/App.jsx`

The application shell and page switcher.

- `SettingsPage` is currently defined inline here rather than in a separate tab file. Its local state switches between Access Control, Preferences, and Notification Rules. Its Save button only shows a temporary “Saved” message; it does not persist settings. The displayed users and permission switches are sample presentation and are not wired to real access control.
- `PAGE_MAP` maps the labels in navigation to their page components. This central registry is how the app decides what to display for each selected page.
- `App` stores the active page (initially `Overview`) and the sidebar's collapsed state. It renders the persistent navigation and top bar around the selected page.
- If an unknown page label is selected, the app falls back to `OverviewTab`.

Keeping the page registry in one place makes navigation and page rendering easy to follow for a small app. If routing, deep links, or browser back/forward behavior are needed later, this state-based switch could be replaced with a router.

#### `src/index.css`

A small stylesheet entry point that imports `src/styles/globals.css`. Keeping this import in the React entry path ensures the project's global CSS is included in the Vite build.

### Shared components: `src/components/`

These components hold UI that is reused by one or more pages. They accept props for content or state rather than owning the dashboard's sample records.

#### `src/components/ChartCard.jsx`

A consistent card wrapper for chart-like content. It displays a title, optional subtitle, optional right-side content, and arbitrary child elements. Its purpose is to keep chart panels visually consistent while letting each tab choose its own chart and data.

#### `src/components/DecisionTable.jsx`

The searchable and filterable decision log used by the Decisions page and the Overview page (the latter supplies a row limit).

- It reads records from `DECISIONS`.
- Local React state tracks the text query, status filter, and currently selected row.
- `useMemo` derives the visible rows from the data and current filters.
- Selecting a row opens the local `DecisionDrawer`, which shows its metadata, confidence, a sample reasoning trace, token counts, and a system-status message.
- `limit` optionally truncates the filtered list for compact page placements.

The drawer details are illustrative: the reasoning text and token consumption are not looked up from a service or associated decision-specific fields in the current data.

#### `src/components/Drawer.jsx`

A generic right-side overlay panel. When `open` is false it renders nothing; otherwise it renders a backdrop that closes the drawer when clicked, a title row with a close button, and a scrollable body containing `children`. `DecisionTable` and `ClientsTab` supply their own drawer content.

#### `src/components/KPICard.jsx`

A compact metric card with a label, value, optional subtitle, optional icon, icon color/background classes, and optional percentage trend. It only formats and displays the values passed in; it does not calculate the metrics.

#### `src/components/Sidebar.jsx`

The app's navigation rail. It reads `NAV` from `src/data/data.js`, groups the links into Core, Governance, and System sections, and looks up each icon by name from `lucide-react`. Clicking a link calls the `setActive` callback supplied by `App`. The `collapsed` prop controls whether labels and the user details are visible.

The sidebar does not own the active-page state; keeping that state in `App` ensures the page content and navigation highlight stay in sync.

#### `src/components/SignalsPanel.jsx`

A compact list of open or reviewing signals, used on the Overview page. It filters out resolved signals, applies the optional `limit`, and uses helper functions to color the severity border and severity tag. The full Signals page has its own status filters in `SignalsTab`.

#### `src/components/Timeline.jsx`

A reusable vertical timeline renderer. It expects an array of items with `id`, `type`, `cat`, `time`, `desc`, and `actor` fields. `catColor` maps the category to a tag color. In the current pages, policy history is rendered directly in `PoliciesTab`; this component is available for timeline data matching its expected shape.

#### `src/components/Topbar.jsx`

The persistent header above the page content. It displays the current page breadcrumb, a sidebar collapse button, a decorative “Live” status, a quota indicator, a refresh icon, and a notification bell. Only the collapse button is connected to app state. The live indicator, quota percentage, refresh icon, and bell are currently static visual elements.

### Page components: `src/components/tabs/`

Each tab component is a page-level composition. It generally reads a named dataset from `src/data/data.js`, uses shared cards or other shared components, and defines only the local state needed for its interactions.

#### `AIUsageTab.jsx`

Shows token usage and budget information. It calculates total used tokens and total budget from `TOKEN_BY_CLIENT`, then renders a quota ring and charts for weekly usage, token allocation by decision type, budgets by client, and token-per-decision/cache trends. Its `QuotaRing` and tooltip are local to this page because they are specific to these charts. The displayed data is sample data, not a live meter.

#### `ClientsTab.jsx`

Displays a card for every entry in `CLIENTS`, including stability, flow count, signal count, confidence, and token budget. Selecting a card opens `ClientDrawer`, which shows additional client details such as compliance score, decision-type mix, integrations, and contacts. The selected client is local UI state; no client record is fetched or updated.

#### `ConsistencyTab.jsx`

Displays segment-level consistency scores from `CONSISTENCY_SEGMENTS`, compares each score with its baseline, and marks stable, drifting, and alert states. It charts the eight-week drift series from `DRIFT_TREND` against a five-percent threshold and includes three summary values that are currently hard-coded display strings.

#### `DecisionsTab.jsx`

A page heading and card wrapper around the reusable `DecisionTable`. The table's search, status filtering, and detail drawer are implemented in that shared component.

#### `ExplanationsTab.jsx`

Shows the available `EXPLANATIONS` records in a selectable list. The selected explanation has Summary, Factors, and Context views controlled by local state. Factor bars visualize each factor's weight and label its impact. The initial selected record is the first explanation; selecting another record resets the detail view to Summary.

#### `IntegrationsTab.jsx`

Renders `INTEGRATIONS` as a table containing integration type, health, last sync, sync frequency, record count, and connection status. The colors are display mappings based on the sample status values; there are no connection tests or integration management actions.

#### `OverviewTab.jsx`

The dashboard landing page. It derives total flows, average client stability, and a signal total from `CLIENTS`; shows KPI cards; charts `STABILITY_TREND` and `TIMELINE`; lists active signals through `SignalsPanel`; and shows the five most recent entries in `DECISIONS`.

Some labels are fixed copy rather than values derived from the data (for example, the “2 require attention” subtitle). The “Live” labels and charts should therefore be understood as part of the demo presentation, not as evidence of a live data connection.

#### `PoliciesTab.jsx`

Displays the `POLICIES` records as a vertical change history, with category and impact tags. It is read-only and does not apply or edit policies. Its timeline layout is implemented locally rather than using the more generic `Timeline` component, because the two components currently expect different item field names.

#### `ReportsTab.jsx`

Lists the sample `REPORTS` with description, report type, format, generated time, and size. The Download buttons are currently presentation-only: there are no report files or download handlers.

#### `SignalsTab.jsx`

Lists all `SIGNALS` and lets the user filter by All, open, reviewing, or resolved. Severity, status, and border colors are mapped locally for the page. The Review button shown for open signals has no click handler and does not change a signal's status.

### Data: `src/data/`

#### `src/data/data.js`

The central source of static example records. It exports arrays consumed by navigation, page components, and shared components:

- `NAV`: page labels, icon names, and sidebar groups. The labels must match the keys in `PAGE_MAP` in `App.jsx`.
- `CLIENTS`: client identity, status, scores, volumes, token budgets, decision mix, contacts, integrations, and compliance details.
- `TIMELINE`, `STABILITY_TREND`, and `DRIFT_TREND`: time-series chart values for decision activity, stability, and consistency drift.
- `DECISIONS`: rows shown in the decision log and Overview spotlight.
- `SIGNALS`: alert examples, including severity, status, client, description, and time.
- `AUDIT`: audit-history examples, organized by actor and category.
- `INTEGRATIONS`: connection and sync-health examples.
- `REPORTS`: report descriptions and metadata; not actual downloadable files.
- `CONTEXTS`: context-completeness examples with field and decision counts.
- `TOKEN_USAGE_WEEKLY`, `TOKEN_BY_CLIENT`, `TOKEN_BY_TYPE`, and `TOKEN_RATE_TREND`: chart inputs for AI usage.
- `USAGE_DATA`: a backward-compatibility alias for `TOKEN_USAGE_WEEKLY`.
- `CONSISTENCY_SEGMENTS`: baseline/current scores and statuses for the Consistency page.
- `POLICIES`: policy, rule, and infrastructure change examples.
- `EXPLANATIONS`: decision summaries, confidence, factor weights, context, and policy version for the Explanations page.

The data is kept separate from JSX so it is straightforward to identify what the screens display and eventually replace the fixtures with API responses. Keep field names and value shapes aligned with the components that consume them. Several datasets (including `AUDIT` and `CONTEXTS`) are present but are not currently rendered by a page in the app.

### Helpers: `src/utils/`

#### `src/utils/helpers.js`

Small formatting and presentation helpers shared across components:

- `fmt` formats a number with locale separators and shows an em dash for nullish values.
- `fmtM` abbreviates values in thousands or millions.
- `progressColor` chooses a Tailwind color class based on a score threshold.
- `statusMap` maps known status strings to a color and display label. It is an exported lookup table; current pages mostly define their own small status mappings.
- `budgetPct` computes the percentage of a budget consumed.
- `clamp` constrains a value to an inclusive range.
- `sevBorder` maps signal severity to a border color.
- `catColor` maps audit/policy categories to tag color names.

These functions mostly support display logic. They do not validate or normalize API data, and callers should ensure values such as budgets and percentages are sensible before using them.

### Styling: `src/styles/`

#### `src/styles/globals.css`

The global visual system and reusable CSS classes. It imports the Google Fonts used by the dashboard, enables Tailwind's base/components/utilities layers, and defines:

- CSS custom properties for colors, borders, radii, and shadows.
- Base document, font, and scrollbar styling.
- A few custom Tailwind-compatible color utility classes.
- Shared table, card, badge/tag, button, input, select, filter, navigation, progress, statistic, signal, drawer, and tooltip styles.
- Small keyframe animations used for page appearance, drawers, and “live” dots.

Components combine these semantic classes (such as `nc-card` and `nc-tag`) with Tailwind utilities. The CSS variables let many components share a consistent palette without repeating literal colors. The font import requires network access unless fonts are later self-hosted.

## Data and behavior boundaries

- The UI is currently client-only. There is no backend, API client, database, authentication, or persistence layer in the repository.
- Navigating pages, filtering, searching, selecting a row, expanding the sidebar, and switching explanation/settings subviews are local React state.
- The Settings page's Save button only displays a temporary confirmation. Permission toggles, notification toggles, and the Cancel button are not wired to state or storage.
- The Reports Download, Signals Review, Topbar refresh, and notification buttons do not perform actions.
- “Live” copy and timestamps are static sample content. Do not rely on them as real operational status.
- Several computed dashboard values are derived from sample data, while some descriptive counts and AI-usage KPI labels are fixed strings. If you connect real data, decide which metrics are authoritative and derive display summaries from the same source.
- The repository does not define automated tests or linting commands yet.

## How to extend the project

### Add a page

1. Create a component under `src/components/tabs/`.
2. Import it in `src/App.jsx` and add a matching entry to `PAGE_MAP`.
3. Add a matching navigation item to `NAV` in `src/data/data.js`. The `NAV` label and `PAGE_MAP` key need to be identical.
4. If the page needs new sample records, add them to `data.js`; keep presentation and data separate where practical.

### Add a reusable UI component

Put it under `src/components/` when more than one page can use it or when it represents a clear shared dashboard pattern. Prefer passing data and callbacks as props instead of having a shared component import page-specific state.

### Replace sample data with an API

Introduce an explicit data-fetching boundary (for example, page-level loading/error states plus an API module) rather than adding network calls throughout presentational components. Preserve the existing field shapes where they remain useful, and handle loading, empty, and error states deliberately. Remove or relabel static “Live” claims once they no longer describe the actual behavior.

### Change the design system

Update the CSS variables and shared classes in `src/styles/globals.css` for global visual changes. Use Tailwind utilities for one-off layout details and shared classes for repeated dashboard patterns, so components remain consistent.
