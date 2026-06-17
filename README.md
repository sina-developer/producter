# Product Management Dashboard

A product management interface built with Next.js 16 (App Router), React 19, and TypeScript. Supports listing, filtering, creating, editing, and deleting products backed by a JSON file data store.

---

## Install & Run

**Requirements:** Node.js 20+

```bash
npm install
npm run seed      # populate data.json with sample products
npm run dev       # http://localhost:3000
```

Other commands:

```bash
npm run build     # production build
npm run start     # serve production build
npm run lint      # ESLint
```

---

## Folder Structure

```
├── app/
│   ├── products/         # /products route (layout + page)
│   ├── api/products/     # REST API — list/create, get/patch/delete, check-sku
│   ├── layout.tsx
│   └── globals.css       # Tailwind v4 entry + shadcn theme tokens
│
├── containers/
│   └── products/
│       ├── products-container.tsx   # root feature component
│       ├── components/              # table, rows, filter bar, status badge
│       ├── modals/                  # new / edit / delete modals + shared form parts
│       ├── hooks/                   # use-products (TanStack Query infinite fetch)
│       └── types.ts
│
│
├── components/
│   ├── ui/               # shadcn primitives (button, dialog, input, …)
│   └── layout/           # sidebar, header, dashboard shell
│
├── services/products/    # data-access layer — all reads/writes against data.json
├── hooks/                # shared hooks (intersection observer,debouncing , …)
├── lib/                  # utils, React Query client
├── providers/            # app-level provider tree
└── scripts/seed.ts       # seeds data.json via faker
```

---

## Key Architectural Decisions

**App Router + Route Handlers for the API**
All CRUD operations live in `app/api/products/`. This keeps the API co-located with the UI, removes the need for a separate backend process, and lets Next.js handle both in a single `npm run dev`.

**`data.json` as the data store**
Chosen for zero-dependency persistence during development. The service layer (`services/products/`) isolates all file I/O behind plain async functions, so swapping in a real database only requires touching that layer.

**Container / UI split**
Feature logic lives in `containers/products/` (queries, state, modals) and pure presentational components live in `components/`. This keeps the shadcn primitives reusable and makes the product feature self-contained — moving or deleting it touches one folder.

**TanStack Query infinite scroll instead of pagination controls**
`useInfiniteQuery` + an `IntersectionObserver` sentinel at the bottom of the table loads the next page automatically on scroll. This gives a smoother UX than page buttons and keeps the URL clean for filtering.

**Virtualised `<table>` with padding rows**
`@tanstack/react-virtual` renders only the rows in the viewport. The padding-rows technique (two spacer `<tr>` elements above and below the visible window) is used instead of `position: absolute` rows, which preserves the real HTML table layout algorithm so columns stay aligned. `measureElement` lets the virtualizer measure actual DOM heights, which means the same code handles both the desktop table layout and the mobile card layout without any JavaScript breakpoint detection.

**`table-fixed` + `<colgroup>` for stable column widths**
Without this, the browser recalculates column widths from whatever cells are visible as the user scrolls — causing constant layout shift. `table-fixed` locks widths to the `<colgroup>` definition and ignores cell content entirely.

**Responsive without a JS breakpoint hook**
The table is responsive via Tailwind utility classes only (`block md:table-row`, `flex md:table-cell`, `hidden md:table-header-group`). No `useState` or `matchMedia` listener is needed; the browser handles it through CSS.

---

## What I Would Improve With More Time

- **Real database** — replace `data.json` with SQLite or Postgres. The service layer is already the only thing that needs to change.
- **Auth** — add Auth.js so the API routes are protected and the dashboard is user-scoped.
- **Column sorting** — the table header is static; adding `ORDER BY` to the API and wiring sort state to the URL params would be a natural next step given the filter bar already uses `useUrlFilters`.
- **Tests** — add Cypress unit tests for the service layer and React Testing Library tests for the form validation and modal flows.
- **Error boundaries** — the current error handling surfaces toast messages but there are no React error boundaries to gracefully recover from render errors in the table.
