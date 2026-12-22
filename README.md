# Smart Repair — Frontend

Modern, responsive React + TypeScript frontend for **Smart Repair**, a multi-owner electronics repair-shop management system. Shop owners can manage customers, track repair jobs through their full lifecycle, record payments, view real-time dashboard stats, and print clean repair invoices.

**Backend Repository:** https://github.com/Zeeshan-Rahmat/smart-repair-backend

## Features

- **Unified Auth & Shop Profile:** Single-step owner + shop registration, secure JWT login, session validation via `/api/auth/me`, and live shop profile editing (`PATCH /api/auth/shop`).
- **Live Dashboard:** Real-time metrics (Open Jobs, Customers, Collected Today, Outstanding Balance) and recent repair jobs pulled from MongoDB aggregations.
- **Customer Management:** Full CRUD with search and a reusable popup modal (`CustomerFormModal`) shared across the Customers page and the Create Repair Job flow.
- **Repair Jobs Workflow:** Status filter tabs (`Submitted`, `In Process`, `Ready`, `Returned`, `Completed`, `Cancelled`), search by job number/model/IMEI, walk-in customer creation, status updates, and automatic status history timeline.
- **Payments & Printable Invoices:** Record partial or full payments in PKR (stored server-side in paisa to prevent rounding errors), view the payment ledger, and print clean invoices using browser print (`window.print()` with `print:hidden` layout rules).
- **Light / System / Dark Theme:** Custom **Circuit Teal + Carbon Slate** palette with semantic `danger`, `success`, `warning`, and `info` tokens, zero-flash theme initialization on startup, a 3-way segmented switcher, and matching `:-webkit-autofill` styling.
- **Modular UI Components:** Reusable `BackButton`, `OpenButton`, `EditButton`, `DeleteButton`, `LogoutButton`, `ErrorAlert`, and split repair-job components.

## Tech Stack

- React 19
- TypeScript
- Vite 7
- Tailwind CSS (space-separated RGB CSS variables with `darkMode: "class"`)
- React Router
- React Icons
- Context API

## Project Structure

```text
src/
├── main.tsx                        # Early theme init + React root
├── index.css                       # Theme variables, utilities & autofill fix
├── contexts/
│   └── AuthContext.tsx             # JWT Bearer session & /api/auth/me hydration
├── lib/
│   └── api.ts                      # apiRequest(), token helpers, formatPKR()
├── constants/
│   └── path.ts                     # Route path constants
├── router/
│   ├── AppRouter.tsx               # Route definitions
│   └── ProtectedRoute.tsx          # Loading-aware auth guard
├── navigation/
│   ├── SideBar.tsx                 # Navigation, ThemeToggle & LogoutButton
│   ├── ListItem.tsx                # Active-aware NavLink item
│   └── HeaderMenu.tsx              # Dynamic page titles & account dropdown
├── components/
│   ├── CustomerFormModal.tsx       # Reusable add/edit customer modal
│   ├── ThemeToggle.tsx             # Light / System / Dark segmented control
│   ├── common/                     # Reusable buttons, inputs, alerts, loading
│   └── repairJobs/                 # Table, create modal, invoice, status & payments
└── pages/
    ├── auth/                       # LogIn, SignUp
    └── admin/                      # Dashboard, Customers, RepairJobs, RepairJobDetail, Profile, EditProfile
```

## Live Demo

- **Frontend:** https://smart-repair-ten.vercel.app
- **Backend API:** https://smart-repair-backend.vercel.app

### Demo Account (Sample Data Included)

Use these credentials to explore the live app without registering:

| Field        | Value                  |
| :----------- | :--------------------- |
| **Email**    | `demo@smartrepair.app` |
| **Password** | `Demo@12345`           |

> This is a disposable demo account with sample customers, repair jobs, status history, and payments. You can also register your own independent shop account to test multi-owner data isolation.

## Getting Started

### Prerequisites

- Node.js 18+
- Running instance of the [Smart Repair Backend](https://github.com/Zeeshan-Rahmat/smart-repair-backend)

### Installation

```bash
git clone https://github.com/Zeeshan-Rahmat/smart-repair.git
cd smart-repair
npm install
```

### Environment Variables

Create a `.env` file in the project root (never commit `.env` to Git):

```env
VITE_API_URL=http://localhost:5000
```

### Scripts

| Command           | Description                                                    |
| :---------------- | :------------------------------------------------------------- |
| `npm run dev`     | Starts Vite development server (`http://localhost:5173`)       |
| `npm run lint`    | Runs ESLint across the project                                 |
| `npm run build`   | Type-checks and builds for production (`tsc -b && vite build`) |
| `npm run preview` | Previews the production build locally                          |

## Theme Customization

Color tokens live in `src/index.css` as **space-separated RGB values** so Tailwind opacity modifiers (`bg-primary/15`, `border-danger/35`) work seamlessly:

- **Primary:** `--primary` (Circuit Teal — `#0F766E` light / `#14B8A6` dark)
- **Surfaces:** `--background`, `--card`, `--input`, `--border`
- **Text:** `--text-primary`, `--text-muted`
- **Semantic:** `--danger`, `--danger-soft`, `--success`, `--warning`, `--info`

To change the brand color, update `--primary` and `--primary-light` in `:root` and `.dark` inside `src/index.css`.

## Planned Improvements

- Inventory and parts tracking
- Suppliers and expense management
- Date-filtered financial reports
- Automated end-to-end tests

## License

MIT
