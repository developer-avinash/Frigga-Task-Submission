# Expense Tracker (MERN Stack)

A full-stack **Expense Tracker** web application built with **MongoDB, Express.js, React.js, and Node.js**.  
It helps users record income and expenses, categorize transactions, and view their current balance in one place.

---

## 1. Project Description

> **Beginner guide:** For a full, easy explanation of every file, flow, API, and interview questions, see [`PROJECT_DOCUMENTATION.md`](./PROJECT_DOCUMENTATION.md).

### Problem
People often spend money daily but lose track of where it goes. Without a simple record, it becomes hard to manage budgets and understand spending habits.

### Solution
This application provides a simple dashboard to:
- Add income and expense transactions
- View, edit, and delete transactions
- Filter transactions by type, category, month, and keyword
- See summary totals (Total Income, Total Expense, Balance)

This project was built as a MERN stack technical assessment project with a clean structure, validation, error handling, and documented testing.

---

## 2. Features

- **Transaction CRUD**
  - Add a transaction (income/expense)
  - View all transactions
  - Edit an existing transaction
  - Delete a transaction
- **Transaction fields**
  - Type (Income / Expense)
  - Amount
  - Category
  - Date
  - Note (optional)
- **Filters & search**
  - Filter by type
  - Filter by category
  - Filter by month
  - Search by note/category keyword
- **Dashboard summary**
  - Total Income
  - Total Expense
  - Balance (Income - Expense)
- **Validation & error handling**
  - Frontend form validation (required fields, amount > 0, note length)
  - Backend API validation (invalid data, invalid ID, not found)
  - Centralized backend error handler with clear JSON messages
  - Friendly UI messages for loading, empty, success, and error states
- **Responsive UI**
  - Works on desktop and mobile screens

---

## 3. Technologies Used

### Frontend
- React.js (Vite)
- Axios
- CSS (custom responsive styling)

### Backend
- Node.js
- Express.js
- Mongoose
- CORS
- dotenv

### Database
- MongoDB (local MongoDB or MongoDB Atlas)

### Tools
- VS Code
- Code0 VS Code Extension (mandatory, documented below)
- Postman / Thunder Client (API testing)
- Git & GitHub

---

## 4. Application Architecture

### Project Structure
```text
FriggaTask/
├── client/                         # React frontend (Vite)
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── components/
│       │   ├── SummaryCards.jsx      # Income/Expense/Balance cards
│       │   ├── TransactionForm.jsx    # Add/Edit transaction form + validation
│       │   ├── TransactionFilters.jsx # Type/category/month/search filters
│       │   └── TransactionList.jsx    # Transaction table + edit/delete actions
│       ├── pages/
│       │   └── Dashboard.jsx          # Main page (state + API integration)
│       ├── services/
│       │   └── api.js                 # Axios API calls + error message helper
│       ├── utils/
│       │   ├── constants.js           # Categories/types
│       │   └── format.js              # Date/currency formatting helpers
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css
│
├── server/                         # Node/Express backend
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── config/
│       │   └── db.js                  # MongoDB connection
│       ├── models/
│       │   └── Transaction.js         # Mongoose schema/model
│       ├── controllers/
│       │   └── transactionController.js # Business logic (CRUD + summary)
│       ├── routes/
│       │   └── transactionRoutes.js   # API routes
│       ├── middleware/
│       │   ├── errorHandler.js        # Centralized error handling
│       │   └── validateObjectId.js    # Validates MongoDB ObjectId
│       ├── app.js                     # Express app setup
│       └── server.js                  # Server entry point
│
├── .gitignore
└── README.md
```

### How It Works (Flow)
1. User interacts with the React UI (add/edit/delete/filter transactions).
2. React sends HTTP requests to the Express API using Axios.
3. Express validates the request and processes it in controllers.
4. Mongoose reads/writes data in MongoDB.
5. API returns JSON response (`success`, `message`, `data`).
6. React updates the UI (list, totals, and messages).

### API Endpoints
Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | API health check |
| GET | `/categories` | Get allowed categories |
| GET | `/transactions` | Get all transactions (supports filters) |
| GET | `/transactions/summary` | Get totals (income, expense, balance) |
| GET | `/transactions/:id` | Get a transaction by ID |
| POST | `/transactions` | Create a new transaction |
| PUT | `/transactions/:id` | Update a transaction |
| DELETE | `/transactions/:id` | Delete a transaction |

#### Query Filters (for `/transactions` and `/transactions/summary`)
- `type=income` or `type=expense`
- `category=Food` (or any valid category)
- `month=2026-12` (YYYY-MM)
- `from=2026-12-01&to=2026-12-31`
- `search=lunch` (matches note/category)

#### Sample Transaction Payload
```json
{
  "type": "expense",
  "amount": 250,
  "category": "Food",
  "date": "2026-12-16",
  "note": "Lunch"
}
```

---

## 5. Installation & Execution Instructions

### Prerequisites
- **Node.js** (v18+ recommended)
- **npm**
- **MongoDB** (local installation) OR a **MongoDB Atlas** connection string
- **Git**

### Step 1: Clone the repository
```bash
git clone <your-public-github-repo-url>
cd FriggaTask
```

### Step 2: Setup Backend (Server)
```bash
cd server
npm install
```

Create a `.env` file inside `server/` (you can copy from `.env.example`):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/expense-tracker
CLIENT_URL=http://localhost:5173
```

> If using MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.

Run the backend:
```bash
npm run dev
```

Backend will run on: `http://localhost:5000`  
Health check: `http://localhost:5000/api/health`

### Step 3: Setup Frontend (Client)
Open a new terminal:

```bash
cd client
npm install
```

Create a `.env` file inside `client/` (you can copy from `.env.example`):

```env
VITE_API_URL=http://localhost:5000/api
```

Run the frontend:
```bash
npm run dev
```

Frontend will run on: `http://localhost:5173`

### Step 4: Use the App
1. Open `http://localhost:5173` in your browser.
2. Add an income/expense transaction.
3. Edit/delete transactions.
4. Use filters and confirm summary totals update.

---

## 6. Screenshots / Demo

> Add your screenshots here before submission (replace the placeholders).

### Screenshots
- **Dashboard / Summary Cards:** `screenshots/dashboard.png`
- **Add Transaction Form:** `screenshots/add-transaction.png`
- **Transaction List + Filters:** `screenshots/transactions-filters.png`
- **Validation/Error Example:** `screenshots/validation-error.png`

### Demo Video (Optional but recommended)
- Demo link: `<add-your-loom-or-drive-link-here>`

---

## 7. Testing & Bug Fixes

### Manual Testing Performed
| # | Test Case | Steps | Expected Result | Status |
|---|-----------|-------|-----------------|--------|
| 1 | Create income | Fill valid income form and submit | Transaction saved and appears in list; totals update | Pass |
| 2 | Create expense | Fill valid expense form and submit | Transaction saved and appears in list; totals update | Pass |
| 3 | Required field validation | Submit empty form | Form shows validation errors; no API call with bad data | Pass |
| 4 | Amount validation | Enter `0` or negative amount | Validation error shown (amount must be > 0) | Pass |
| 5 | Edit transaction | Click Edit, change values, save | Transaction updates in list and totals refresh | Pass |
| 6 | Delete transaction | Click Delete and confirm | Transaction removed; totals refresh | Pass |
| 7 | Filter by type/category/month | Apply filters | Only matching transactions are shown | Pass |
| 8 | Search | Type keyword in search | Matching note/category records shown | Pass |
| 9 | Invalid transaction ID (API) | Call `/api/transactions/invalid-id` | API returns `400` with "Invalid transaction ID" | Pass |
| 10 | Not found (API) | Call valid but non-existing ID | API returns `404` with "Transaction not found" | Pass |
| 11 | Empty state | Filter to no results / no data | "No transactions found" UI shown | Pass |
| 12 | Backend unavailable | Stop server and try action | Friendly UI error message shown | Pass |

### Bugs Found & Fixed (example log to update with your actual findings)
| Bug | Cause | Fix | Re-test Result |
|-----|-------|-----|----------------|
| Example: Balance looked wrong for filtered month | Summary was not using same filters as list | Passed same query params to summary API | Totals matched filtered list |

> Update this section with your real bugs/fixes during development.

---

## 8. Known Limitations

- No user authentication (single-user local app).
- No pagination (all transactions load at once).
- No export (CSV/PDF) feature.
- No automated tests (Jest/Supertest/React Testing Library) configured.
- Category list is fixed (not user-customizable).
- Currency is formatted as INR in UI (can be changed in `client/src/utils/format.js`).

---

## 9. Code0 Usage Experience (Mandatory)

I used the **Code0 VS Code extension** during development. Below are development activities where it helped, what I independently verified, and the final outcome.

> **Important:** Replace the examples below with your **actual** Code0 usage. Be honest and specific, because you must be able to explain every component of your implementation.

### Activity 1: Backend API scaffolding
- **Task:** Created the Express route/controller structure for transaction CRUD endpoints.
- **How Code0 helped:** (Describe what Code0 suggested/generated, e.g., route skeleton, controller function structure, response format ideas.)
- **What I independently verified:** (Example: I reviewed the generated code, checked request/response fields, tested each endpoint in Postman/Thunder Client, and fixed any mismatches.)
- **Final outcome:** (Example: Working CRUD API endpoints with correct status codes and JSON responses.)

### Activity 2: Mongoose schema & validation
- **Task:** Designed the `Transaction` schema with required fields and validation rules.
- **How Code0 helped:** (Describe how Code0 helped with schema fields, enum validation, or validation messages.)
- **What I independently verified:** (Example: Tested invalid payloads such as missing type, negative amount, invalid category/date, and confirmed API returned proper 400 errors.)
- **Final outcome:** (Example: Invalid data is rejected and valid transactions are stored correctly in MongoDB.)

### Activity 3: React form + dashboard integration
- **Task:** Built the transaction form and connected frontend to backend APIs.
- **How Code0 helped:** (Describe how Code0 helped with component structure/state handling/API integration.)
- **What I independently verified:** (Example: Ran the app locally, added/edited/deleted transactions, checked UI updates, and confirmed network requests/responses in browser devtools.)
- **Final outcome:** (Example: Fully functional dashboard with form, list, and summary updates.)

### Activity 4: Debugging / error handling improvement
- **Task:** Fixed a bug or improved error handling (e.g., invalid ID handling, filter/summary mismatch, or UI error messages).
- **How Code0 helped:** (Describe the debugging suggestion or refactor Code0 provided.)
- **What I independently verified:** (Example: Reproduced the issue, applied the fix, retested the same scenario, and confirmed no regression in CRUD flows.)
- **Final outcome:** (Example: Bug resolved and app shows clear error messages.)

### Activity 5 (Optional): README / code cleanup
- **Task:** Improved README clarity or refactored code for maintainability.
- **How Code0 helped:** (Describe what Code0 helped draft/improve.)
- **What I independently verified:** (Example: Cross-checked README commands with actual project scripts and verified the app runs using those steps.)
- **Final outcome:** (Example: Clear setup documentation and cleaner project structure.)

---

## 10. Submission Notes

- Public GitHub repository: `<add-your-repo-link>`
- Demo link (optional): `<add-demo-link>`
- **Mandatory (Code0):** Document **3–5 development activities** where you used Code0, explaining **how it helped**, **what you independently verified**, and the **final outcome**.
- This project was built using the MERN stack and includes the required Code0 usage documentation.

---

## Author
- Name: `<Your Name>`
- Assessment: MERN Technical Assessment (Expense Tracker)
