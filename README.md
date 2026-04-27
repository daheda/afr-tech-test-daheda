# afr-tech-test-daheda

A modern **Contact Management** web application built as a technical assessment.
Full-width stacked layout · CRUD forms with validation · search & filter · Vitest unit tests.

---

## Table of Contents

1. [Getting Started](#getting-started)
2. [Project Commands](#project-commands)
3. [Libraries & Tools](#libraries--tools)
4. [Design Choices](#design-choices)
5. [Theme System](#theme-system)
6. [Features](#features)
7. [Testing](#testing)
8. [Project Structure](#project-structure)
9. [Difficulties Encountered](#difficulties-encountered)

---

## Getting Started

### Prerequisites

- **Node.js** >= 18 (tested on v22)
- **npm** >= 9

### Installation

```bash
cd afr-tech-test-daheda
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## Project Commands

| Command | Description |
|---|---|
| `npm run dev` | Start dev server with hot reload (port 3000) |
| `npm run build` | Create optimised production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint on the codebase |
| `npm test` | Run Vitest unit tests (single run) |
| `npm run test:watch` | Run Vitest in watch mode |

### Setup commands used from scratch

```bash
# 1. Bootstrap Next.js 15
npx create-next-app@15 afr-tech-test-daheda \
  --typescript --tailwind --eslint --app \
  --no-src-dir --import-alias "@/*" --no-git

# 2. shadcn-compatible primitives
npm install class-variance-authority clsx tailwind-merge \
  @radix-ui/react-slot @radix-ui/react-label \
  @radix-ui/react-dialog @radix-ui/react-dropdown-menu

# 3. Fonts & icons
npm install @fontsource/space-grotesk remixicon

# 4. Testing
npm install -D vitest @vitejs/plugin-react \
  @testing-library/react @testing-library/dom jsdom
```

---

## Libraries & Tools

### Next.js 15 (App Router)
Chosen for file-based routing, React Server Components, Server Actions, and built-in TypeScript. The App Router enables co-location of data-fetching with UI, removing the need for a separate API layer.

### Tailwind CSS v4
v4 ships with a CSS-first config model (`@theme inline`), eliminating `tailwind.config.js`. All design tokens are defined as CSS custom properties in `globals.css`, making the theme transparent and easy to customise.

### shadcn/ui (Maia base, manual install)
Composable, accessible UI primitives on Radix UI. Only needed components were installed (Button, Input, Label, Card, Badge). **Maia** was the starting theme for its clean variable-driven colour palette.

### Space Grotesk (heading font)
A geometric sans-serif loaded via Google Fonts. Pairs technical structure with a modern, slightly playful character — appropriate for a contact management tool.

### Remix Icon
MIT-licensed icon set, installed via npm. Covers all UI patterns (navigation, forms, status) without an SVG sprite system.

### Vitest
Native ESM support, Vite transform pipeline, Jest-compatible API. Faster cold-start than Jest and first-class TypeScript support.

---

## Design Choices

### Full-width stacked layout
All pages use `w-full` with responsive horizontal padding. The navbar is `sticky top-0` for persistent navigation.

### In-memory data store
A module-level singleton in `store/contacts.ts` persists contacts for the process lifetime — satisfying the "no external database" requirement while being trivially swappable.

### Server Actions for mutations
Create/update/delete use Next.js Server Actions. `revalidatePath` syncs the contact list after each mutation, eliminating manual cache invalidation.

### Client-side search with `useMemo`
The search page receives all contacts as a server prop and filters in the browser. Instant results, no round-trip, match highlighting included.

### Two-layer validation
1. **Client** (`ContactForm`) — immediate feedback, no network round-trip.
2. **Server** (`actions.ts`) — second pass before mutation, preventing bypassed client-side checks.

---

## Theme System

### Active theme — Luma Custom

The active theme is stored in `app/globals.css` and is a custom adaptation of the **Luma** shadcn theme.

| Property | Maia (original) | Luma Custom (active) |
|---|---|---|
| Heading font | Geist Sans | Space Grotesk |
| Icon library | Lucide React | Remix Icon |
| Primary hue | Purple / violet | Indigo (oklch 255°) |
| Border radius | 0.625 rem | 0.5 rem |

### Backup location

```
themes/backup/maia-theme.css   ← original Maia theme
themes/luma-custom-theme.css   ← reference copy of active Luma theme
```

### Switching themes

Restore Maia:
```bash
cp themes/backup/maia-theme.css app/globals.css
```

Reapply Luma Custom:
```bash
cp themes/luma-custom-theme.css app/globals.css
```

Both files are self-contained (`@import "tailwindcss"`, `@theme inline`, `:root`, `.dark`).

---

## Features

| Screen | Path | Description |
|---|---|---|
| Landing page | `/` | Hero, live stats, feature cards, recent contacts |
| Contact list | `/contacts` | Responsive table, inline delete, edit links |
| Create contact | `/contacts/new` | Validated form, required + optional fields |
| Edit contact | `/contacts/edit/[id]` | Pre-populated form, 404 on unknown ID |
| Search & filter | `/contacts/search` | Instant client search, field-scoped filter, match highlighting |

### Validation rules

| Field | Rule |
|---|---|
| First Name | Required, min 2 characters |
| Last Name | Required, min 2 characters |
| Email | Required, `user@domain.tld` format |
| Phone | Optional; validated when provided |

---

## Testing

Tests live in `__tests__/contacts.test.ts`.

```bash
npm test
# Test Files  1 passed (1)
# Tests       29 passed (29)
```

Coverage includes:
- `validateEmail` — valid/invalid formats
- `validatePhone` — valid/invalid formats
- `validateContact` — all field rules, multi-error cases
- `contactStore` — create, read, update, delete, search

---

## Project Structure

```
afr-tech-test-daheda/
├── app/
│   ├── actions.ts                   Server Actions (CRUD)
│   ├── globals.css                  Active theme (Luma Custom)
│   ├── layout.tsx                   Root layout + Navbar
│   ├── page.tsx                     Landing page
│   └── contacts/
│       ├── page.tsx                 Contacts list
│       ├── ContactsTableClient.tsx
│       ├── new/page.tsx             Create contact
│       ├── edit/[id]/page.tsx       Edit contact
│       └── search/page.tsx          Search & filter
├── components/
│   ├── Navbar.tsx
│   ├── ContactForm.tsx
│   └── ui/                          shadcn components
├── lib/utils.ts                     cn() helper
├── store/contacts.ts                In-memory store + validation
├── themes/
│   ├── backup/maia-theme.css        Original Maia backup
│   └── luma-custom-theme.css        Custom Luma (reference)
├── __tests__/contacts.test.ts       29 Vitest tests
├── components.json                  shadcn config
└── vitest.config.ts
```

---

## Difficulties Encountered

**Tailwind CSS v4 breaking changes** — No `tailwind.config.js`; all tokens live in `@theme inline {}` in CSS. `darkMode` is replaced by `@custom-variant dark`. Required reading the v4 migration docs before touching the theme.

**shadcn/ui CLI not available in non-TTY shell** — `npx shadcn@latest init` requires interactive prompts. All components were installed manually: dependencies via npm, source files written from the official shadcn/ui GitHub source.

**Server Actions + in-memory store** — The module-level array persists per Node.js process, which is correct in dev. In a serverless/multi-worker deployment each instance would have its own isolated store; a real DB or shared cache (Redis) would be needed for production.

**`params` is now a Promise in Next.js 15** — Dynamic route params must be awaited (`const { id } = await params`). This caused a TypeScript error on the edit page until the async signature was applied.
