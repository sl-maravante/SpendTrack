# SpendTrack

SpendTrack is a personal finance dashboard built with React and JavaScript. It uses simulated USD transactions to show income, expenses, available balance, and savings rate.

I built SpendTrack as an independent, AI-verified learning and portfolio project while refreshing my React skills after a career break. My financial services experience shaped the focus on transparent calculations, readable transaction data, and accessible controls.


## Live Working demo
https://spendtrackdashboard.netlify.app

**Features**

- Four summary cards that update when transactions change
- Monthly income and expenses bar chart and spending-by-category donut chart
- Transaction table ordered newest first, with filters for type and category
- Add and delete transactions with form validation and deletion confirmation
- Browser persistence with `localStorage`, including a saved empty list
- Six months of fictional sample transactions from June through November 2026
- Responsive layout with CSS Grid, Flexbox, and media queries

**Technology stack**

React, JavaScript (ES modules and JSX), Vite, Recharts, plain CSS, `localStorage`, and ESLint.

**Run locally**

Use Node.js 24 and npm. Install dependencies and start the development server from the directory containing `package.json`.

```bash
npm ci
npm run dev
```

Open the local address printed by Vite. The following commands check the code and preview the production build.

```bash
npm run lint
npm run build
npm run preview
```
**Architecture and state**

| File or directory | Responsibility |
| --- | --- |
| `src/App.jsx` | Owns the transaction array and passes data and callbacks to the dashboard sections. |
| `src/components/` | Renders the header, summary cards, charts, transaction table, and form. |
| `src/data/transactions.js` | Defines fictional starter data and category choices. |
| `src/utils/calculations.js` | Calculates the summary and groups transactions for the charts. |
| `src/utils/format.js` | Formats currency, percentages, and dates for display. |
| `src/utils/transactionStorage.js` | Reads, validates, and saves transactions in browser storage. |

`App` initializes its transaction state from saved data or the sample array. The form owns its input values, and the table owns its filter selections. Adding or deleting a transaction creates a new array. The next render derives the summary, chart data, and visible rows from that array. A `useEffect` saves the list after changes.

Amounts are stored as positive integer cents. The transaction type determines whether the amount counts toward income or expenses. Available balance is income minus expenses. Savings rate is that balance divided by income and is shown as unavailable when income is zero.


**Accessibility**

- A skip link and semantic landmarks support keyboard navigation.
- Form fields have visible labels, and custom errors are linked to their fields.
- Each delete button identifies its transaction. Focus moves to a nearby row or the section heading after deletion.
- A table and category list provide the exact chart values as text.
- Focus indicators and control borders use colors checked for contrast.


**Current limitations**

- The dashboard uses simulated data in USD and manual transaction entry.
- Transactions are stored per browser profile and site address. Clearing site data restores the sample dataset.
- screen-reader checks are pending.

**Future enhancements**

- Add transaction editing, budgeting, and savings goals.
- Add CSV import and export and automated tests.
- Explore TypeScript, React Router, Redux Toolkit, and a REST API as the project grows.
