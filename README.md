# InvoiceFlow

A modern invoice and expense management SaaS interface designed for freelancers and small businesses.

InvoiceFlow provides a polished dashboard for managing invoices, clients, and expenses, with automatic invoice calculations, status tracking, responsive layouts, dark mode, and local persistence.

> **Current status:** Frontend-focused SaaS prototype with mock data and local persistence. No backend or authentication yet.

## 📸 Screenshots

### Dashboard

![InvoiceFlow Dashboard](screenshots/dashboard.png)

### Invoices

![InvoiceFlow Invoices](screenshots/Invoices.png)

### Create Invoice

![InvoiceFlow new invoice](screenshots/new%20invoice.png)

### Clients

![InvoiceFlow Clients](screenshots/clients.png)

### Create Theme

![InvoiceFlow light theme](screenshots/light%20theme.png)

## ✨ Features

- 📊 Dashboard with revenue and invoice overview
- 🧾 Create, view, edit, and manage invoices
- 🧮 Automatic subtotal, tax, discount, and total calculations
- 📌 Invoice status tracking
- 🔎 Invoice search and filtering
- 👥 Client management and client billing insights
- 💰 Expense tracking
- 📈 Revenue visualization with Recharts
- 💾 Local invoice persistence using `localStorage`
- 🌙 Light and dark themes
- 📱 Responsive desktop, tablet, and mobile layouts
- ⚡ Fast client-side navigation with Next.js App Router

## 🛠 Tech Stack

- **Next.js 16** — App Router
- **TypeScript** — strict type checking
- **Tailwind CSS v4** — styling and design tokens
- **Radix UI** — accessible UI primitives
- **Recharts** — data visualization
- **Lucide React** — icons
- **next-themes** — theme switching
- **localStorage** — temporary invoice persistence

## 📂 Project Structure

```text
src/
├── app/                  # Application routes
├── components/           # Reusable UI and feature components
├── data/                 # Mock/seed data
├── hooks/                # Application hooks
├── lib/                  # Calculations, selectors and utilities
└── types/                # Shared TypeScript types
```

### Important Architecture Decisions

Invoice calculations are centralized in:

```text
src/lib/calculations.ts
```
This keeps subtotal, tax, discount, total, and overdue calculations consistent across the application.

Invoice persistence is handled through:

```text
src/hooks/use-invoices.ts
```

The application uses a consistent invoice-store interface, making the persistence layer easier to replace with a real API or database later.

## 🗺️ Routes

| Route | Description |
|---|---|
| `/dashboard` | Overview and revenue dashboard |
| `/invoices` | Invoice management |
| `/invoices/new` | Create a new invoice |
| `/invoices/[id]` | Invoice details |
| `/clients` | Client management |
| `/clients/[id]` | Client details |
| `/expenses` | Expense tracking |
| `/settings` | Application settings |

## 💾 Current Data Model

### Invoices

Invoices can be created, edited, deleted, and have their status updated.

Invoice data is persisted locally using:

```text
localStorage → invoiceflow:invoices
```

### Clients & Expenses

Clients and expenses currently use mock data and are available for viewing and filtering.

## 🚀 Getting Started

### Requirements

- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/MAJESTY111/invoiceflow.git
cd invoiceflow
npm install
```

### Development

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

### Production Build

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## ⚠️ Current Limitations

InvoiceFlow is currently a frontend-focused prototype.

- No authentication or multi-user accounts
- No real backend or database
- Clients and expenses currently use mock data
- No PDF invoice generation
- No invoice email delivery
- No payment processing
- No recurring invoices
- No multi-currency support

## 🗺️ Roadmap

Future versions could introduce:

- [ ] Supabase/PostgreSQL backend
- [ ] Authentication and user accounts
- [ ] Full client CRUD
- [ ] Full expense CRUD
- [ ] PDF invoice generation
- [ ] Invoice email delivery
- [ ] Payment integrations
- [ ] Recurring invoices
- [ ] Multi-currency support
- [ ] Production deployment

## 🎯 Why I Built This

InvoiceFlow was built as a practical SaaS project focused on creating a realistic business workflow rather than a simple UI demo.

The project explores:

- Building reusable React/Next.js components
- Structuring a larger frontend application
- Centralizing business logic
- Managing client-side state and persistence
- Creating responsive SaaS interfaces
- Designing an architecture that can evolve toward a real backend