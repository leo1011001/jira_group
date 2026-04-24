# AI Prompt: Generate Full React + Vite Project from Jira Sprints

---

## CONTEXT

You are a senior full-stack developer and architect. You will generate a **complete, production-ready React + Vite project** based on the following Jira sprint user stories. The project must be visually stunning with fancy, modern CSS, and must be **split into exactly 3 contributor branches** so that 3 team members each push separate files/folders, making GitHub's contribution graph show all 3 as active contributors.

---

## JIRA USER STORIES

### Sprint 0 — Foundation & Auth

| # | Story (BG) | English Summary |
|---|---|---|
| S0-1 | Като нерегистриран потребител, искам да мога да се регистрирам в платформата | As an unregistered user, I want to register on the platform to access its features |
| S0-2 | Като регистриран потребител, искам да мога да влизам в профила си | As a registered user, I want to log into my profile to use the platform |
| S0-3 | Като администратор, искам само потребители с подходяща роля да имат достъп до административните функционалности | As an admin, I want only users with the appropriate role to access admin features |
| S0-4 | Като клиент, искам да мога да публикувам заявка за услуга | As a client, I want to post a service request to find a suitable provider |
| S0-5 | Като клиент, искам да мога да изтривам своите заявки | As a client, I want to delete my own requests to remove outdated posts |

### Sprint 1 — Core Features

| # | Story (BG) | English Summary |
|---|---|---|
| S1-1 | Като клиент, искам да мога да редактирам своите заявки | As a client, I want to edit my service requests to update their info |
| S1-2 | Като провайдър, искам да мога да изпращам оферти към отворени заявки | As a provider, I want to send offers to open requests to propose my services |
| S1-3 | Като клиент, искам да мога да приемам или отхвърлям оферти | As a client, I want to accept or reject offers to choose the right provider |
| S1-4 | Като потребител, искам да мога да разглеждам публикуваните заявки | As a user (any role), I want to browse published service requests |

---

## PROJECT REQUIREMENTS

### Tech Stack
- **React 18** + **Vite 5**
- **React Router v6** (client-side routing)
- **CSS Modules** OR **plain CSS** with CSS variables — NO Tailwind, NO Bootstrap
- **Fancy, custom CSS**: glassmorphism cards, smooth transitions, animated gradients, hover effects, responsive layouts
- **LocalStorage** for persistence (no backend required — mock data is fine)
- **Context API** for auth state (roles: `guest`, `client`, `provider`, `admin`)

### Design Requirements
- **Modern, distinctive UI** — NOT generic. Think dark theme with glowing accents, or a clean editorial light theme with bold typography
- **Animated page transitions** (fade-in / slide-up)
- **Glassmorphism cards** for service requests and offers
- **Custom CSS animations** for loading states, button hovers, form inputs
- **Google Fonts** (pick 2 distinctive fonts — e.g. `Syne` + `DM Sans`, or `Space Grotesk` + `Lato`)
- **Fully responsive** (mobile + desktop)
- **Role-based UI** — the navigation and available actions change based on the logged-in role

---

## FILE STRUCTURE TO GENERATE

Generate the complete file tree and full file contents. Use this exact structure:

```
project-root/
├── package.json
├── vite.config.js
├── index.html
├── README.md
│
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css           ← global styles, CSS variables, fonts
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── components/         ← CONTRIBUTOR 1
│   │   ├── Navbar.jsx
│   │   ├── Navbar.module.css
│   │   ├── ProtectedRoute.jsx
│   │   ├── RequestCard.jsx
│   │   ├── RequestCard.module.css
│   │   └── OfferCard.jsx
│   │       OfferCard.module.css
│   │
│   ├── pages/              ← CONTRIBUTOR 2
│   │   ├── LoginPage.jsx
│   │   ├── LoginPage.module.css
│   │   ├── RegisterPage.jsx
│   │   ├── RegisterPage.module.css
│   │   ├── HomePage.jsx
│   │   ├── HomePage.module.css
│   │   ├── RequestsPage.jsx
│   │   └── RequestsPage.module.css
│   │
│   ├── pages-extra/        ← CONTRIBUTOR 3
│   │   ├── CreateRequestPage.jsx
│   │   ├── CreateRequestPage.module.css
│   │   ├── RequestDetailPage.jsx
│   │   ├── RequestDetailPage.module.css
│   │   ├── AdminPage.jsx
│   │   └── AdminPage.module.css
│   │
│   └── utils/
│       ├── storage.js
│       └── mockData.js
```

---

## THE 3-CONTRIBUTOR SPLIT

> **IMPORTANT**: Generate 3 separate sections, one per contributor. Each section lists ONLY the files that contributor will create and commit. This way, when each person pushes their branch and it gets merged, GitHub shows 3 distinct contributors with real, meaningful code.

---

### CONTRIBUTOR 1 — `feat/components-and-auth`
**Owns**: Auth logic, reusable UI components, global styles

Files to create and commit:
- `package.json`
- `vite.config.js`
- `index.html`
- `src/main.jsx`
- `src/App.jsx`
- `src/index.css`
- `src/context/AuthContext.jsx`
- `src/utils/storage.js`
- `src/utils/mockData.js`
- `src/components/Navbar.jsx` + `Navbar.module.css`
- `src/components/ProtectedRoute.jsx`
- `src/components/RequestCard.jsx` + `RequestCard.module.css`
- `src/components/OfferCard.jsx` + `OfferCard.module.css`

**Git instructions for Contributor 1:**
```bash
git checkout -b feat/components-and-auth
# create all files above
git add .
git commit -m "feat: add auth context, reusable components, global styles"
git push origin feat/components-and-auth
# open Pull Request → merge to main
```

---

### CONTRIBUTOR 2 — `feat/auth-pages-and-listing`
**Owns**: Login, Register pages + public request listing

Files to create and commit:
- `src/pages/LoginPage.jsx` + `LoginPage.module.css`
- `src/pages/RegisterPage.jsx` + `RegisterPage.module.css`
- `src/pages/HomePage.jsx` + `HomePage.module.css`
- `src/pages/RequestsPage.jsx` + `RequestsPage.module.css`

**Git instructions for Contributor 2:**
```bash
git checkout main && git pull
git checkout -b feat/auth-pages-and-listing
# create all files above
git add .
git commit -m "feat: add login/register pages and public requests listing"
git push origin feat/auth-pages-and-listing
# open Pull Request → merge to main
```

---

### CONTRIBUTOR 3 — `feat/requests-management-and-offers`
**Owns**: Create/Edit/Delete requests, offer flow, admin panel

Files to create and commit:
- `src/pages-extra/CreateRequestPage.jsx` + `CreateRequestPage.module.css`
- `src/pages-extra/RequestDetailPage.jsx` + `RequestDetailPage.module.css`
- `src/pages-extra/AdminPage.jsx` + `AdminPage.module.css`
- `README.md`

**Git instructions for Contributor 3:**
```bash
git checkout main && git pull
git checkout -b feat/requests-management-and-offers
# create all files above
git add .
git commit -m "feat: add request CRUD, offer accept/reject flow, admin panel"
git push origin feat/requests-management-and-offers
# open Pull Request → merge to main
```

---

## DETAILED FEATURE SPECS PER FILE

### `src/context/AuthContext.jsx`
- `AuthProvider` wrapping the whole app
- State: `{ user: null | { id, name, email, role } }`
- Roles enum: `'guest' | 'client' | 'provider' | 'admin'`
- Functions: `login(email, password)`, `register(name, email, password, role)`, `logout()`
- Persist user to `localStorage`
- On mount, restore user from `localStorage`

### `src/utils/mockData.js`
- Export `MOCK_USERS` array: 4 users (1 admin, 1 client, 1 provider, 1 guest)
- Export `MOCK_REQUESTS` array: 5 service requests
  - Each request: `{ id, title, description, category, budget, status: 'open'|'closed', clientId, createdAt, offers: [] }`
- Export `MOCK_OFFERS` array: 3 offers
  - Each offer: `{ id, requestId, providerId, providerName, price, message, status: 'pending'|'accepted'|'rejected' }`

### `src/components/Navbar.jsx`
- Show different nav links based on role:
  - **Guest**: Home, Browse Requests, Login, Register
  - **Client**: Home, Browse Requests, My Requests, Post Request, Logout
  - **Provider**: Home, Browse Requests, My Offers, Logout
  - **Admin**: Home, Browse Requests, Admin Panel, Logout
- Animated underline on active link
- Mobile hamburger menu

### `src/components/RequestCard.jsx`
- Glassmorphism card design
- Shows: title, category badge, budget, status pill (open=green, closed=gray), description snippet, date
- Hover: card lifts with box-shadow animation
- Click → navigate to `/requests/:id`

### `src/components/OfferCard.jsx`
- Shows: provider name, price, message, status badge
- If status is `pending` AND viewer is the client who owns the request: show Accept / Reject buttons
- Animated status badge color transitions

### `src/pages/LoginPage.jsx`
- Centered card with glassmorphism
- Email + password fields with animated floating labels
- On submit: validate credentials from localStorage/mockData, set auth context
- Show error message with shake animation on wrong credentials
- Link to Register

### `src/pages/RegisterPage.jsx`
- Fields: Full Name, Email, Password, Confirm Password, Role (select: client / provider)
- Inline validation with animated error messages
- On success: save to localStorage, auto-login, redirect to home

### `src/pages/RequestsPage.jsx`
- Grid of `RequestCard` components
- Search bar (filter by title/description)
- Category filter pills (All, Design, Development, Marketing, etc.)
- Animated filter transitions
- Empty state illustration when no results

### `src/pages-extra/CreateRequestPage.jsx`
- Protected: only `client` role
- Form: Title, Description, Category, Budget (number), Deadline (date)
- On submit: save to localStorage, redirect to `/requests`
- If editing (route: `/requests/:id/edit`): pre-fill form with existing data

### `src/pages-extra/RequestDetailPage.jsx`
- Shows full request details
- If viewer is the **owner (client)**:
  - Edit button → `/requests/:id/edit`
  - Delete button with confirmation modal
  - List of all offers received, with Accept/Reject buttons
- If viewer is a **provider**:
  - "Send Offer" form: price + message
  - If already sent: show their offer status
- If viewer is **guest/any**: read-only view

### `src/pages-extra/AdminPage.jsx`
- Protected: only `admin` role
- Table of all users with role badges
- Table of all requests with status
- Ability to mark any request as closed
- Stats cards: Total Users, Total Requests, Open Requests, Total Offers

---

## CSS / DESIGN SYSTEM REQUIREMENTS

Define in `src/index.css`:

```css
/* Example variables to define (customize the values to match your chosen theme) */
:root {
  --bg-primary: /* dark or light base */;
  --bg-secondary: /* card/surface color */;
  --bg-glass: rgba(255, 255, 255, 0.05); /* for glassmorphism */
  --blur: blur(12px);
  --accent: /* main brand color */;
  --accent-2: /* secondary accent */;
  --text-primary: /* main text */;
  --text-muted: /* secondary text */;
  --radius-sm: 8px;
  --radius-md: 16px;
  --radius-lg: 24px;
  --shadow-card: /* custom box shadow */;
  --transition: 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  --font-display: 'Syne', sans-serif;       /* headings */
  --font-body: 'DM Sans', sans-serif;       /* body text */
}
```

**Required CSS effects** (implement all of these):
1. **Glassmorphism cards**: `background: var(--bg-glass); backdrop-filter: var(--blur); border: 1px solid rgba(255,255,255,0.1);`
2. **Page fade-in**: every `.page` has `animation: fadeIn 0.4s ease both;`
3. **Button hover glow**: primary buttons get a glowing box-shadow on hover
4. **Input focus ring**: custom animated focus ring (not default browser outline)
5. **Animated gradient background** on hero/home sections
6. **Skeleton loading** placeholders on RequestsPage while data loads (300ms fake delay)
7. **Status badge animations**: opacity pulse on "open" badges
8. **Card hover lift**: `transform: translateY(-4px)` with shadow deepening

---

## ROUTING (`src/App.jsx`)

```
/               → HomePage          (public)
/login          → LoginPage         (redirect to / if logged in)
/register       → RegisterPage      (redirect to / if logged in)
/requests       → RequestsPage      (public)
/requests/:id   → RequestDetailPage (public, but actions are role-gated)
/requests/new   → CreateRequestPage (protected: client only)
/requests/:id/edit → CreateRequestPage in edit mode (protected: owner only)
/admin          → AdminPage         (protected: admin only)
```

---

## OUTPUT FORMAT

For each file, output in this format:

```
=== FILE: src/components/RequestCard.jsx ===
[full file content here]

=== FILE: src/components/RequestCard.module.css ===
[full file content here]
```

Generate **ALL files completely** — no placeholders, no `// TODO` comments. Every file must be copy-paste ready.

Start with Contributor 1's files, then Contributor 2's, then Contributor 3's. Add a clear separator between contributor sections:

```
========================================
CONTRIBUTOR 1 — feat/components-and-auth
========================================
```

After all files, output a **SETUP GUIDE** section with:
1. `npm create vite@latest` command
2. How each contributor clones, branches, adds their files, commits, and opens a PR
3. Final merge order (1 → 2 → 3)
4. How to run the finished project

---

## FINAL NOTES

- The app is a **service marketplace** (Bulgarian interface is fine, but code/comments in English)
- Think of it like a mini Upwork/Fiverr clone scoped to these sprints
- All data lives in `localStorage` — no backend, no API calls
- The split is designed so contributor 1 sets up the foundation, contributors 2 and 3 add pages on top — there are NO merge conflicts as long as they work in separate folders
- GitHub will show 3 distinct contributors each with meaningful commits touching different files ✓
