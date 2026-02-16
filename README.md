# HR Dashboard — Frontend

A modern HR management dashboard built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS v4**. It provides employee management, timesheet tracking, and a clean sidebar-based layout with responsive design.

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 19.2 | UI library |
| TypeScript | 5.9 | Type safety |
| Vite | 7.3 | Build tool & dev server |
| Tailwind CSS | 4.1 | Utility-first styling |
| Lucide React | 0.564 | Icon library |
| ESLint | 9.x | Linting |

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### Installation

```bash
cd frontend
npm install
```

### Development Server

```bash
npm run dev
```

Opens at `http://localhost:5173` by default.

### Production Build

```bash
npm run build
npm run preview   # preview the production build locally
```

### Linting

```bash
npm run lint
```

---

## Project Structure

```
frontend/
├── public/                   # Static assets
├── src/
│   ├── main.tsx              # App entry point
│   ├── App.tsx               # Root component & page routing
│   ├── App.css               # Global app styles
│   ├── index.css             # Base / Tailwind styles
│   ├── assets/               # Images, fonts, etc.
│   ├── components/
│   │   ├── AddEmployeeModal.tsx   # Add-employee popup form
│   │   ├── EmployeeCard.tsx       # Employee card (grid view)
│   │   ├── FilterModal.tsx        # Filter popup (dept / role / status)
│   │   ├── Header.tsx             # Top header bar
│   │   ├── Sidebar.tsx            # Sidebar navigation
│   │   ├── StatsCard.tsx          # Statistics card widget
│   │   └── TimesheetTable.tsx     # Timesheet data table
│   ├── data/
│   │   └── dummyData.ts           # Mock employee & timesheet data
│   ├── layout/
│   │   └── MainLayout.tsx         # Sidebar + header wrapper layout
│   └── pages/
│       ├── NotFound.tsx           # 404 page with redirect button
│       ├── People.tsx             # Employee management page
│       └── Timesheet.tsx          # Timesheet tracking page
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
└── eslint.config.js
```

---

## Pages

### People (`/people`)

The main employee management page featuring:

- **Grid & List view** toggle for employee display
- **Search** — real-time filtering by name, role, department, or email
- **Filter popup** — filter employees by status (Active / On Leave / Inactive), department, and role with toggle chips; shows active filter count badge
- **Add Employee popup** — form with validation to add new employees (name, email, department, role, phone); new employees appear immediately in the list
- **Employee count badge** — reflects the filtered count dynamically

### Timesheet (`/timesheet`)

Timesheet tracking page with:

- **Stats cards** — overview metrics (total hours, overtime, etc.)
- **Timesheet table** — detailed clock-in/out records, regular hours, overtime, and approval status per employee

### Not Found (404)

- Displayed when navigating to any unimplemented page (e.g., Home, My Info, Project Setup, Hiring, Report)
- Shows a centered 404 message with a **"Go to Home"** button that redirects back to the People page

---

## Components

| Component | Description |
|---|---|
| `AddEmployeeModal` | Modal form for adding a new employee with field validation |
| `EmployeeCard` | Card component showing employee avatar, name, role (grid view) |
| `FilterModal` | Modal with department, role, and status filters using toggle chips |
| `Header` | Top bar displaying page title and subtitle |
| `Sidebar` | Collapsible sidebar with navigation items and expandable sections |
| `StatsCard` | Reusable statistics card with icon, value, and label |
| `TimesheetTable` | Table displaying timesheet entries with status badges |
| `MainLayout` | Layout wrapper combining Sidebar + Header + content area |

---

## Navigation

Navigation is state-based (no router library). The `App.tsx` component holds the current page state and renders the matching page via a `switch` statement. Clicking unimplemented sidebar items triggers the **Not Found** page.

**Sidebar items:**

| Item | Status |
|---|---|
| Home | Not Found (placeholder) |
| My Info | Not Found (placeholder) |
| People | ✅ Implemented |
| Team Management → Timesheet | ✅ Implemented |
| Team Management → Reimbursement | Not Found (placeholder) |
| Project Setup | Not Found (placeholder) |
| Hiring | Not Found (placeholder) |
| Report | Not Found (placeholder) |

---

## Data

All data is mocked in `src/data/dummyData.ts`:

- **Employees** — 8 sample employees with name, role, department, email, phone, avatar, and status
- **Timesheet rows** — 6 sample entries with clock-in/out, hours breakdown, and approval status

---

## License

Private project — not published.
