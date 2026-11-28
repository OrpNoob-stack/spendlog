# SpendLog — Personal Expense Tracker

Full-stack **Node.js + Express + Mongoose + MongoDB Atlas** application using a single-page HTML/CSS/JS interface. This package is designed for the APPDEV classroom assignment, deadline **December 4, 2026**.

## Included features

- Dashboard: period selector (This Month, Last Month, All Time), total spent, transactions, daily average, category breakdown, recent expenses, comparison, insight card.
- Expenses: shared Add/Edit modal, permanent Delete confirmation, instant search, category filter, four sorting options, server-side pagination.
- Reports: exactly **three** tabs (Category, Daily, Monthly), inclusive start/end filter, presets, totals tables, category percentage breakdowns and charts.
- About: usage guide, technology, project credits placeholder, and privacy notice.
- Consistent SVG outline icons, pastel category badges, responsive sidebar, light/dark mode.
- Server-side validation, controlled errors, basic API rate limiting, Helmet headers, database persistence.

**Important:** It has **no login or user accounts**, so everyone visiting the deployed URL can view, add, edit, and delete the **same shared dataset**. Use only non-sensitive classroom demonstration data. Do not expose the MongoDB URI or use real confidential financial records.

## Local setup

1. Install Node.js **20 or later** and obtain a MongoDB Atlas connection string.
2. Extract the ZIP and open a terminal inside the `SpendLog_Complete` folder.
3. Run `npm install`.
4. Copy `.env.example` to `.env` and set `MONGODB_URI` (database name should be `spendlog_db`). Do **not** commit `.env` to GitHub.
5. Run `npm start` (or `npm run dev` for automatic restart).
6. Open **http://localhost:3000**.
7. Optional: for demo entries, run `npm run seed -- --confirm` **once**. This only inserts seed data if the expense collection is empty; it never clears existing records.
8. Run `npm test` for the included logic/validation tests.

## Deploy to Render with MongoDB Atlas

1. Create an Atlas database deployment, a database user with read/write permissions to `spendlog_db`, and network access that permits connections from your selected hosting service. Restrict access as much as your hosting configuration permits.
2. Push the project directory (excluding `.env`, `.gitignore` handles this) to a GitHub repository. Uploading a ZIP directly to ordinary static/PHP hosting **will not run Node.js**.
3. In Render, create a **Web Service** from that repository. Use Node runtime, build command `npm install`, start command `npm start`.
4. Add **`MONGODB_URI`** under Render's environment settings. Never paste credentials in HTML, JavaScript, README screenshots, or source code.
5. Deploy; open `https://<your-app>.onrender.com/api/v1/health` (replace with your actual deployed URL).
6. Open your application URL and test Add, Edit, Delete, all three report tabs and inclusive date ranges. Verify data persists after refreshing and in another browser.
7. Check your Render logs if the server fails to start; common causes are a wrong MongoDB URI, IP access restrictions, or credentials. Verify hosting tier availability, limits, and current fees before choosing a plan.

**Single deployment:** Express serves the frontend from `public/` and JSON APIs from `/api/v1/`. You do not need a separate frontend site or CORS configuration.

## API endpoints

| Method | Route | Description |
|---|---|---|
| GET | `/api/v1/health` | Server health |
| GET | `/api/v1/expenses?page=1&limit=20&sort=newest` | Page/list; optional `search`, `category` |
| GET | `/api/v1/expenses/:id` | One expense |
| POST | `/api/v1/expenses` | Create |
| PATCH | `/api/v1/expenses/:id` | Update allowed fields |
| DELETE | `/api/v1/expenses/:id` | Permanent removal |
| GET | `/api/v1/reports?startDate=2026-11-01&endDate=2026-11-21` | Three aggregate reports with inclusive bounds |

Expense JSON example (amount stored as **integer centavos**):

```json
{"date":"2026-11-21","description":"Jeepney Fare","category":"transport","amount":2500}
```

Category codes: `food`, `transport`, `education`, `bills`, `shopping`, `health`, `entertainment`, `others`.

## Acceptance testing checklist

- Add expense → appears in table, refresh page → persists.
- Edit category/date/amount → expense and corresponding report totals change.
- Delete → confirmation → record removed from MongoDB.
- Search (case insensitive), category filter and sorting return correct records.
- November 1–5 includes both endpoints, excludes October 31 and November 6.
- Category, Daily and Monthly report totals equal the same selected overall total.
- Empty range and empty database show safe empty states (no broken charts).
- All Time and quick date presets work; light and dark mode remain readable.
- Test desktop and mobile breakpoints; verify category icon badges and table scroll.
- Verify public shared data notice and no auth/sign-in UI.

## Limitations / operational notes

- This ZIP is **source code**, not a one-click executable deployment. An actual MongoDB Atlas connection string and Node-compatible hosting configuration are required.
- Automated tests bundled here cover pure validation and aggregation logic. Full hosted database, network access, UI/browser and live deployment tests must be done in your environment; they cannot be certified from the offline package alone.
- The sample data seed is opt-in and intentionally non-destructive.
- Current UI displays the latest five expenses irrespective of the Dashboard period selector; the selector applies to its summary cards, donut breakdown, insight and comparison.
- Calendar expenses are stored as `YYYY-MM-DD` strings to avoid timezone shifts; UI uses the **Asia/Manila** calendar date for default and presets.

## Audit notes

November 27, 2026: repaired missing edit/delete SVG icons; corrected About-page preview wording and stale date inputs; capped previous-month comparisons to its calendar end; extracted an inclusive report-date query builder and expanded unit tests. Full MongoDB and hosted browser integration still require live verification.
