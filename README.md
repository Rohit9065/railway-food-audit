# 🚆 RailAahar - Railway Food Quality & Hygiene Audit Platform

An Indian Railways passenger meal feedback, QR packaging audit, and catering contractor quality management platform.

Developed using **React.js** for interactive passenger & inspector interfaces and **Next.js** for backend Route Handlers and Server Actions.

---

## 📌 Features

### 1. Passenger Portal
- **Food Packaging QR Scanner Simulator**: Scan meal box stickers on Vande Bharat, Rajdhani, Shatabdi, and Tejas Express.
- **Auto-populated Coordinates**: Instantly decodes Train No., Coach, Seat, Packaging Batch No., and FSSAI License.
- **Sensory & Quality Ratings**: Multi-point feedback for Taste, Hygiene, Packaging condition, and Food Temperature.
- **Critical Contamination Flags**: Checkbox alerts for foreign objects (plastics, insects, foil, hair), rancid smell, unsealed lids, or expired food.
- **Photo Evidence Upload**: Attach photos with instant client-side preview.
- **Client-Side Schema Validation**: Validated in real time using **Zod**.
- **Instant Grievance Ticket Generation**: Provides a unique tracking ID (e.g. `RAIL-AUD-2026-101`) with printable official receipt card.
- **Live Complaint Tracker**: Look up status by 10-digit PNR or Ticket ID.

### 2. Railway Quality Team & Inspector Dashboard
- **Incident Command Feed**: Live feed with priority sorting and severity ranking (Critical, High, Medium, Low).
- **Regulatory Action Workflow**: Shift status across *Reported → Under Review → Lab Sample Dispatched → Vendor Show-Caused → Penalty Imposed → Resolved*.
- **Contractor Fines**: Impose official financial penalties (₹10,000 to ₹50,000).
- **Catering Contractor Vigilance Directory**: Track catering contractors, FSSAI licenses, violations, penalty totals, and watchlist statuses.
- **Hygiene & Route Analytics**: Star rating breakdowns and train-wise defect rates.

---

## 🛠️ Tech Stack & Architecture

- **Frontend**: React 18, Tailwind CSS, Lucide React icons, Zustand (global state), Zod (schema validation)
- **Backend**: Next.js 14 App Router, Route Handlers (REST APIs: GET, POST, PATCH), Server Actions (`'use server'`)
- **Language**: Pure JavaScript & JSX (`.js` and `.jsx`)

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build
```bash
npm run build
npm start
```

---

## 📂 Project Structure

```
src/
├── actions/                         # Next.js Server Actions ('use server')
│   └── auditActions.js              # Complaint submissions & status updates
│
├── app/                             # Next.js App Router
│   ├── layout.jsx                   # Root layout & metadata
│   ├── page.jsx                     # Landing page & live stats
│   ├── globals.css                  # Global styles & Tailwind
│   ├── loading.jsx                  # Loading skeleton
│   ├── error.jsx                    # Error boundary
│   ├── not-found.jsx                # 404 handler
│   ├── passenger/
│   │   ├── audit/page.jsx           # Passenger audit submission form
│   │   └── track/page.jsx           # PNR & Ticket tracker
│   ├── admin/
│   │   ├── layout.jsx               # Inspector nested sidebar layout
│   │   ├── dashboard/page.jsx       # Incident command feed
│   │   ├── analytics/page.jsx       # Route defect rates & charts
│   │   └── vendors/page.jsx         # Caterers directory & penalties
│   └── api/                         # REST Route Handlers
│       ├── audits/route.js          # GET / POST audits
│       ├── audits/[ticketId]/route.js # GET / PATCH specific complaint
│       ├── vendors/route.js         # GET contractors
│       └── stats/route.js           # GET platform KPIs
│
├── backend-next/                    # Backend services
│   ├── auth/roleGuard.js            # Role permission checks
│   └── services/auditService.js     # Data store & penalty calculations
│
├── components/react-frontend/       # React UI components
│   ├── common/                      # Navbar, Footer, Badges, Async state
│   ├── passenger/                   # AuditForm, QR Scanner Modal, Ticket Receipt
│   └── admin/                       # InspectorFeed, Review Card, Action Modal, Charts
│
├── hooks/                           # Custom React hooks
│   ├── useAuditFilter.js            # Search & multi-filter logic
│   └── useAuditForm.js              # Controlled form state & Zod validation
│
├── lib/                             # Data & validation helpers
│   ├── data/mockData.js             # Realistic sample meals, audits & caterers
│   ├── utils/immutabilityHelpers.js # State immutability helpers
│   └── validations/auditSchema.js   # Zod validation schemas
│
└── store/                           # Global client state
    ├── auditStore.js                # Zustand store
    └── AuthContext.jsx              # React Context for user role
```
