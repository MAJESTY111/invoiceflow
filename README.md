# InvoiceFlow

A modern invoice and expense management app for freelancers and small businesses, built as a milestone-one SaaS shell: application UI, mock data, and local persistence — no backend yet.

## Stack

- Next.js 16 (App Router) + TypeScript (strict)
- Tailwind CSS v4 (CSS-variable design tokens, light/dark themes)
- Radix UI primitives, hand-built into shadcn-style components (Button, Card, Dialog, Select, Dropdown, Tabs, etc.)
- Recharts for the revenue chart
- Lucide React icons
- next-themes for theme switching
- Local mock data + localStorage (invoices only, for now) — no database, no auth

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` — it redirects to `/dashboard`.

```bash
npm run build   # production build + type check
npm run lint    # ESLint
npm start       # serve the production build
```

## Architecture

- `src/types/` — shared TypeScript interfaces (`Invoice`, `Client`, `Expense`, …)
- `src/data/` — seed/mock data for clients, invoices, expenses
- `src/lib/calculations.ts` — the **only** place invoice math (subtotal, tax, discount, total, overdue detection) is calculated. Every page and component reads totals through this module.
- `src/lib/selectors.ts` — derived data (dashboard stats, monthly revenue, per-client billing stats)
- `src/lib/format.ts` — currency/date formatting helpers
- `src/hooks/use-invoices.ts` — localStorage-backed invoice store (create/update-status/delete), exposed via a small pub-sub + `useSyncExternalStore`. This is the seam to swap for real API/Supabase calls later — the hook's return shape (`{ invoices, addInvoice, updateInvoiceStatus, deleteInvoice }`) is what the rest of the app depends on, not the storage mechanism.
- `src/components/ui/` — base primitives
- `src/components/{dashboard,invoices,clients,expenses,settings,shared,layout}/` — feature components
- `src/app/(app)/` — routed pages, wrapped in a shared shell (`layout.tsx`) with the sidebar, header, mobile nav, and toaster

### Routes

```
/                 → redirects to /dashboard
/dashboard
/invoices
/invoices/new
/invoices/[id]
/clients
/clients/[id]
/expenses
/settings
```

## Data persistence (current state)

- **Invoices**: created/edited/deleted invoices persist to `localStorage` (`invoiceflow:invoices`), seeded from `src/data/invoices.ts` on first load.
- **Clients** and **expenses**: currently read-only mock data (no create/edit UI yet — out of scope for this milestone per the spec).

## Known limitations / next steps

- No authentication or multi-user support.
- No real backend — swap `use-invoices.ts`'s storage layer for Supabase (or any API) when ready; the hook's public interface is designed not to change.
- Client and expense creation/editing UI not built yet (milestone spec only required viewing/filtering for those two sections).
- PDF export / emailing invoices not implemented.
- Recurring invoices, multi-currency, and payment integrations are not implemented.
