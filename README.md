# SpendSort

A personal finance web app. Record your expenses and income, set monthly budgets, and see where your money goes.

**Try it:** https://spend-sort-front-end.vercel.app

The server sleeps when nobody uses it, so the first login after a break can take up to a minute.

This repository is the frontend. The API is a separate project, live at https://spendsort-backend.onrender.com.

## Features

- **Accounts:** sign up, email verification, log in, forgot password, change password, and delete account
- **Dashboard:** income against spending over 6 or 12 months, this month's categories and budgets, and your latest expenses
- **Expenses:** add, edit and delete entries with a category, payment method, notes and tags, and filter by category or payment method
- **Income:** add, edit and delete income entries
- **Monthly receipt:** pick a month to print its overview as an on-screen receipt, with a link to that month's expenses as CSV
- **Categories:** eight defaults, plus your own with an icon and color
- **Budgets:** a monthly limit, overall or per category, with an alert threshold
- **Analytics:** cash flow over 6 or 12 months, and spending by category
- **CSV export:** download your expenses
- **Currencies:** show amounts in USD, EUR, INR, GBP, CAD, AUD or JPY. This changes the symbol and format only, and does not convert amounts

### Not finished yet

- An entry can be marked as recurring, but the next one is not created automatically.
- Expense search looks only at the entries on the current page.

## Tech stack

React 19, Vite 8, React Router, Tailwind CSS 4, Recharts, Framer Motion and Axios.

## Run it locally

You need Node.js 22.12 or newer (or 20.19 and later in version 20), and the SpendSort API running at http://localhost:8056.

```bash
npm install
npm run dev
```

Then open http://localhost:5173. The dev server passes `/api` requests to `http://localhost:8056`. To use another port for the API, change it in `vite.config.js`.

### Settings

| Name | Required | What it is |
|---|---|---|
| `VITE_API_BASE_URL` | When live | API address ending in `/api/v1`, with no slash after it. Not needed locally, where the default is `/api/v1` |

To set it on your computer, use a file named `.env.local`, which Git ignores. Everything that starts with `VITE_` is visible to anyone who opens the site, so never put a secret there.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Starts the dev server |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves the built site locally |
| `npm run lint` | Checks the code with Oxlint |

## Deploy on Vercel

1. Import this repository. Vercel detects Vite by itself.
2. Add `VITE_API_BASE_URL` under **Environment Variables**, then deploy. Redeploy after changing it, because it is built into the site.
3. Set `CLIENT_URL` on the backend to your Vercel address, so the API accepts requests from it.

`vercel.json` sends every path to `index.html`, so links such as `/login` open directly.
