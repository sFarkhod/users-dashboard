# Users Dashboard

## Overview
This project is a **Users Dashboard** built with **Next.js (App Router), React, and TypeScript**.  
It demonstrates real-world frontend engineering practices including data fetching, state management, UX patterns, and performance optimizations.

The goal of this project was not just to display data, but to build a **production-like UI experience** similar to real admin dashboards.

---

### Core Features
- Users list from API (https://dummyjson.com/users)
- Search with debounce
- Sorting (3-state: asc → desc → reset)
- Pagination
- URL Sync (page, search, sort)
- Responsive design

### UX Improvements
- Skeleton loading (instead of spinner)
- Empty state
- Error state
- Sticky table header
- Loading overlay on data updates
- Mobile-friendly table (scroll handling)

### Advanced Behavior
- URL is the **single source of truth**
- Back/forward navigation works correctly
- Shareable filtered links
- Optimized re-renders

### Interaction Features
- Row click → User details modal
- Local UI state separation (server vs client)

---

## Tech Stack

- **Next.js (App Router)**
- **React**
- **TypeScript**
- **React Query (TanStack Query)**
- **Tailwind CSS**

---

## How to Run

### 1. Clone repository
```bash
git clone https://github.com/sFarkhod/users-dashboard.git
cd users-dashboard
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run development server
```bash
npm run dev
```

### 4. Open in browser
```
http://localhost:3000/users
```

---

## Project Structure (simplified)

```
src/
  app/
    users/
      page.tsx
      Users.tsx
  features/
    users/
      components/
      hooks/
      api.ts
      types.ts
  lib/
```

---

## Key Engineering Decisions

### 1. URL Sync
Pagination, search, and sorting are stored in URL query params:
```
/users?page=2&search=john&sort=age&order=desc
```

This allows:
- state persistence on refresh
- shareable links
- proper browser navigation

---

### 2. 0-based vs 1-based pagination
- Internal state → 0-based
- URL → 1-based

This ensures better UX while keeping logic simple.

---

### 3. Separation of Concerns
- API layer
- hooks (data fetching)
- UI components
- page-level orchestration

---

### 4. Loading Strategy
- `isLoading` → initial load (skeleton)
- `isFetching` → background updates (overlay)

---

## What Was NOT Implemented (Intentionally)

These were intentionally skipped to avoid overengineering:

### Authentication
- Not required for the task
- Would add unnecessary complexity
- Focus kept on dashboard UX

---

### Full CRUD with persistent backend
- API used is mock (dummyjson)
- DELETE does not persist
- Implemented UI-first approach instead

---

### Global state management (Redux/Zustand)
- Not needed for this scope
- React Query + local state is sufficient

---

### Design system / theming
- Could be added, but not critical for task

---

### Testing (unit/e2e)
- Valuable in production
- Skipped due to time constraints

---

## Possible Improvements

- Toast notifications (instead of alert)
- Optimistic mutations with React Query
- Highlight search matches
- User delete with undo
- Animations (Framer Motion)
- Accessibility improvements (ARIA, keyboard nav)
- Dark mode
- Column resizing / advanced table features

---

## 📬 Contact

Farkhod Sokhibov  
📧 sokhibovfarkhod@gmail.com