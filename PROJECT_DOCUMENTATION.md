# Expense Tracker (MERN) — Beginner-Friendly Project Documentation

This document explains the **entire project** in simple language so a beginner can understand it and confidently explain it in an assessment/interview.

---

## 1. Project in One Line

**Expense Tracker** is a full-stack web app where a user can add income and expense records, see all transactions, filter them, and check total income, total expense, and balance.

---

## 2. Problem and Solution

### Problem (Why this project?)
People spend money every day, but they often forget:
- where the money was spent,
- how much total expense happened,
- how much balance is left.

### Solution (What this app does)
This app stores transactions in a database and shows them on a dashboard.  
The user can:
- add income/expense,
- edit or delete records,
- filter/search records,
- see totals (income, expense, balance).

---

## 3. Tech Stack (What Each Technology Does)

| Technology | Role | Simple Meaning |
|---|---|---|
| **MongoDB** | Database | Stores transaction data permanently |
| **Express.js** | Backend framework | Handles API routes and server logic |
| **React.js** | Frontend library | Builds the user interface (UI) |
| **Node.js** | Runtime | Runs JavaScript on the server |
| **Mongoose** | ODM library | Connects Node/Express to MongoDB and defines schema rules |
| **Axios** | HTTP client | Sends requests from React to backend API |
| **Vite** | Frontend tool | Runs React app in development and builds it |

### MERN Flow (Simple)
`React (UI)` → `Express/Node (API)` → `MongoDB (Database)` → back to `React`

---

## 4. Project Folder Structure (What is Where)

```text
FriggaTask/
├── README.md                    # Submission README (setup, features, testing, Code0 section)
├── PROJECT_DOCUMENTATION.md     # This beginner-friendly explanation guide
├── .gitignore                   # Files/folders Git should ignore (node_modules, .env etc.)
│
├── client/                      # Frontend (React app)
│   ├── .env.example             # Example frontend environment variable
│   ├── package.json             # Frontend dependencies and scripts
│   ├── index.html               # Main HTML file
│   └── src/
│       ├── main.jsx             # React app entry point
│       ├── App.jsx              # Root component (renders Dashboard)
│       ├── index.css            # Styling (responsive UI)
│       ├── pages/
│       │   └── Dashboard.jsx    # Main page (state, API calls, page logic)
│       ├── components/
│       │   ├── SummaryCards.jsx      # Shows Income/Expense/Balance
│       │   ├── TransactionForm.jsx    # Add/Edit transaction form
│       │   ├── TransactionFilters.jsx # Filters (type/category/month/search)
│       │   └── TransactionList.jsx    # Table/list of transactions + actions
│       ├── services/
│       │   └── api.js           # All backend API calls (Axios)
│       └── utils/
│           ├── constants.js     # Categories and type options
│           └── format.js        # Date/currency formatting helpers
│
└── server/                      # Backend (Express API)
    ├── .env.example             # Example backend environment variables
    ├── package.json             # Backend dependencies and scripts
    └── src/
        ├── server.js            # Starts server and connects DB
        ├── app.js               # Express app config (middleware, routes)
        ├── config/
        │   └── db.js            # MongoDB connection function
        ├── models/
        │   └── Transaction.js   # Mongoose schema/model for transactions
        ├── controllers/
        │   └── transactionController.js # Business logic (CRUD + summary)
        ├── routes/
        │   └── transactionRoutes.js     # API endpoint definitions
        └── middleware/
            ├── validateObjectId.js      # Checks if MongoDB ID is valid
            └── errorHandler.js          # Centralized error response handler
```

---

## 5. How to Run the Project (Step-by-Step)

## Prerequisites (Install These First)
- Node.js (v18+ recommended)
- npm (comes with Node.js)
- MongoDB (local) **or** MongoDB Atlas account
- VS Code (optional, for editing)

## Step 1: Open project folder
Project path:
```text
C:\Users\DELL\Desktop\FriggaTask
```

## Step 2: Setup and run backend
Open terminal 1:

```bash
cd C:\Users\DELL\Desktop\FriggaTask\server
npm install
npm run dev
```

Backend uses `server/.env`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/expense-tracker
CLIENT_URL=http://localhost:5173
```

If backend runs correctly, you should see:
- `MongoDB connected: ...`
- `Server running on port 5000`

Test in browser:
- `http://localhost:5000/api/health`

Expected response:
```json
{"success":true,"message":"API is running"}
```

## Step 3: Setup and run frontend
Open terminal 2:

```bash
cd C:\Users\DELL\Desktop\FriggaTask\client
npm install
npm run dev
```

Frontend uses `client/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

Open in browser:
- `http://localhost:5173`

## Step 4: Use the app
- Add an income transaction
- Add an expense transaction
- Edit a transaction
- Delete a transaction
- Apply filters/search
- Check summary cards update

---

## 6. How the App Works (End-to-End Flow)

## Example: User adds an expense

1. **User fills the form** in React (`TransactionForm.jsx`)
   - type = expense
   - amount = 250
   - category = Food
   - date = today
   - note = Lunch

2. **Frontend validation runs**
   - checks required fields
   - checks amount > 0
   - checks note length

3. **React calls API** using Axios (`services/api.js`)
   - sends `POST /api/transactions` with JSON data

4. **Express receives request** (`routes/transactionRoutes.js`)
   - route forwards request to controller

5. **Controller validates and saves** (`transactionController.js`)
   - validates data again on server
   - creates document in MongoDB using Mongoose model

6. **MongoDB stores transaction**
   - record saved in `transactions` collection

7. **API sends response**
   - success message + saved transaction data

8. **React updates UI**
   - shows success message
   - reloads list and summary
   - balance/total updates automatically

This same pattern is used for edit, delete, and fetch.

---

## 7. Database Design (MongoDB)

## Collection Name
`transactions` (Mongoose model name is `Transaction`, MongoDB collection becomes `transactions`)

## Fields (Schema)

| Field | Type | Required | Rules | Meaning |
|---|---|---|---|---|
| `type` | String | Yes | `income` or `expense` | Transaction type |
| `amount` | Number | Yes | Must be > 0 | Money amount |
| `category` | String | Yes | Must be from allowed list | Category like Food, Rent |
| `date` | Date | Yes | Valid date | Transaction date |
| `note` | String | No | Max 200 chars | Optional description |
| `createdAt` | Date | Auto | added by timestamps | Record creation time |
| `updatedAt` | Date | Auto | added by timestamps | Last update time |

## Example Document
```json
{
  "_id": "66f...",
  "type": "expense",
  "amount": 250,
  "category": "Food",
  "date": "2026-12-17T00:00:00.000Z",
  "note": "Lunch",
  "createdAt": "2026-12-17T09:30:00.000Z",
  "updatedAt": "2026-12-17T09:30:00.000Z"
}
```

---

## 8. Backend Explanation (Simple)

## `server/src/server.js`
- Loads environment variables (`.env`)
- Connects to MongoDB
- Starts Express server on `PORT`

**Simple meaning:** This is the backend starting point.

## `server/src/app.js`
- Creates Express app
- Enables CORS (allows frontend to call backend)
- Enables `express.json()` (reads JSON body)
- Adds health route (`/api/health`)
- Adds categories route (`/api/categories`)
- Connects transaction routes (`/api/transactions`)
- Adds 404 handler (unknown route)
- Adds centralized error handler

**Simple meaning:** This file configures the whole API app.

## `server/src/config/db.js`
- Connects to MongoDB using `MONGO_URI`
- Prints success message
- Stops app if DB connection fails

**Simple meaning:** This file opens the database connection.

## `server/src/models/Transaction.js`
- Defines transaction schema (fields + rules)
- Exports Mongoose model
- Exports category list

**Simple meaning:** This file defines what a valid transaction looks like.

## `server/src/routes/transactionRoutes.js`
Defines endpoints:
- `GET /summary`
- `GET /`
- `GET /:id`
- `POST /`
- `PUT /:id`
- `DELETE /:id`

Also uses `validateObjectId` for routes with `:id`.

**Simple meaning:** This file maps URLs to controller functions.

## `server/src/controllers/transactionController.js`
Contains main logic:
- `getTransactions()` -> fetch list (with filters)
- `getSummary()` -> calculate totals
- `getTransactionById()` -> fetch one
- `createTransaction()` -> add new
- `updateTransaction()` -> edit existing
- `deleteTransaction()` -> remove

It also has helper functions:
- `buildFilter()` for query filters (type/category/month/search/date range)
- `parsePayload()` for validating request body

**Simple meaning:** This is the brain of the backend.

## `server/src/middleware/validateObjectId.js`
- Checks if `req.params.id` is a valid MongoDB ObjectId
- If invalid, returns `400` error

**Simple meaning:** Prevents crashes/errors when ID is wrong.

## `server/src/middleware/errorHandler.js`
- Handles validation errors
- Handles cast errors / bad JSON
- Sends clean JSON error response

**Simple meaning:** One common place to handle errors safely.

---

## 9. Frontend Explanation (Simple)

## `client/src/main.jsx`
- Starts React app and renders `<App />`

## `client/src/App.jsx`
- Renders the `Dashboard` page

## `client/src/pages/Dashboard.jsx`
This is the main page. It manages:
- transaction list state
- summary state
- filters state
- loading/submitting/deleting states
- success/error banner messages
- selected transaction for editing

It also calls API functions and passes data/handlers to components.

**Simple meaning:** Dashboard controls the whole screen.

## Components

### `SummaryCards.jsx`
- Shows Total Income, Total Expense, Balance
- Uses `formatCurrency()`

### `TransactionForm.jsx`
- Form for add/edit
- Has frontend validation
- Shows field errors
- Used for both create and update

### `TransactionFilters.jsx`
- Filter by type/category/month
- Search by note/category
- Reset filters button

### `TransactionList.jsx`
- Shows transactions in a table
- Shows loading and empty states
- Edit/Delete buttons for each row

## `client/src/services/api.js`
- Creates Axios instance (`baseURL` from `VITE_API_URL`)
- Contains API functions:
  - `getTransactions()`
  - `getSummary()`
  - `createTransaction()`
  - `updateTransaction()`
  - `deleteTransaction()`
- Converts backend/network errors into friendly messages

**Simple meaning:** All backend communication is in one file.

## `client/src/utils/`
- `constants.js` -> categories and transaction types
- `format.js` -> currency/date formatting

---

## 10. Validation and Error Handling (Very Important)

## Frontend Validation (before sending API request)
In `TransactionForm.jsx`:
- type must be valid
- amount is required and must be > 0
- category is required
- date is required and valid
- note max 200 characters

**Why?** Gives quick feedback to user and prevents bad input.

## Backend Validation (server-side safety)
In `transactionController.js` + Mongoose schema:
- checks required fields
- checks type is income/expense
- checks amount is number > 0
- checks category is allowed
- checks date is valid
- checks note length

**Why?** Frontend can be bypassed, so backend must also validate.

## Error Handling
- `validateObjectId.js` returns `400` for invalid IDs
- controller returns `404` when transaction not found
- `errorHandler.js` returns clean JSON errors (`success: false`, `message`)
- frontend `try/catch` shows friendly error banner

**Why?** App should not crash and user should understand what went wrong.

---

## 11. API Reference (Quick)

Base URL: `http://localhost:5000/api`

## Health Check
### `GET /api/health`
Response:
```json
{ "success": true, "message": "API is running" }
```

## Get Transactions
### `GET /api/transactions`
Optional query params:
- `type=income|expense`
- `category=Food`
- `month=2026-12`
- `search=lunch`

## Get Summary
### `GET /api/transactions/summary`
Returns:
```json
{
  "success": true,
  "data": {
    "totalIncome": 1000,
    "totalExpense": 250,
    "balance": 750
  }
}
```

## Create Transaction
### `POST /api/transactions`
Body:
```json
{
  "type": "expense",
  "amount": 250,
  "category": "Food",
  "date": "2026-12-17",
  "note": "Lunch"
}
```

## Update Transaction
### `PUT /api/transactions/:id`

## Delete Transaction
### `DELETE /api/transactions/:id`

## Error Response Example
```json
{
  "success": false,
  "message": "Amount must be a number greater than 0"
}
```

---

## 12. Manual Testing Checklist (What to Test)

| Test | What to do | Expected Result |
|---|---|---|
| Add income | Add valid income | Appears in list, totals update |
| Add expense | Add valid expense | Appears in list, totals update |
| Empty form submit | Click add without data | Validation errors shown |
| Invalid amount | Enter 0 or -5 | Error shown, not saved |
| Edit | Change a transaction | Updated values shown |
| Delete | Delete a transaction | Removed from list, totals update |
| Filter type | Select Income/Expense | Only matching records shown |
| Filter month | Select month | Only that month records shown |
| Search | Type keyword | Matching records shown |
| Invalid ID API | `/api/transactions/abc` | 400 Invalid transaction ID |
| Backend off | Stop server and use UI | Friendly connection error shown |

Tip: Take screenshots of these tests for submission.

---

## 13. Code0 Usage (Mandatory) — How to Document Honestly

**Mandatory requirement:** Document **3–5 development activities** where you used Code0, explaining **how it helped**, **what you independently verified**, and the **final outcome**.

The assessment requires using **Code0 VS Code extension** and documenting **3–5 real development activities**.

## Important
- Do **not** fake this section.
- Write what you actually did with Code0.
- For each activity, include:
  1. what task you used Code0 for,
  2. how Code0 helped,
  3. what you independently verified,
  4. final outcome.

## Good activities you can actually do (examples)
- Use Code0 to help create the transaction schema, then test invalid payloads yourself.
- Use Code0 to help build a React form validation, then test UI behavior manually.
- Use Code0 to debug a filter/summary issue, then reproduce and retest yourself.
- Use Code0 to improve README wording, then verify commands match the real project.

## Copy-Paste Template (fill with your real work)

### Activity 1
- **Task:**
- **How Code0 helped:**
- **What I independently verified:**
- **Final outcome:**

### Activity 2
- **Task:**
- **How Code0 helped:**
- **What I independently verified:**
- **Final outcome:**

### Activity 3
- **Task:**
- **How Code0 helped:**
- **What I independently verified:**
- **Final outcome:**

### Activity 4 (optional)
- **Task:**
- **How Code0 helped:**
- **What I independently verified:**
- **Final outcome:**

### Activity 5 (optional)
- **Task:**
- **How Code0 helped:**
- **What I independently verified:**
- **Final outcome:**

---

## 14. How to Explain This Project (Beginner Script)

## 30-Second Explanation
"I built an Expense Tracker using the MERN stack. The React frontend lets users add, edit, delete, and filter income and expense transactions. The Express/Node backend provides REST APIs and validation. MongoDB stores the transactions using a Mongoose schema. The dashboard also shows total income, total expense, and balance, which update based on the transactions."

## 2-Minute Explanation
"This project solves a simple problem: people lose track of daily spending. I created a MERN app where users can manage transactions.  
On the frontend, I used React to build a dashboard with a form, filters, transaction list, and summary cards. When a user submits the form, React validates the input and sends an API request using Axios.  
On the backend, Express handles routes like create, read, update, delete, and summary. The controller validates the data again and uses Mongoose to store or fetch data from MongoDB.  
I also added proper error handling, like invalid ID checks, 404 not found responses, and a centralized error handler. On the UI, I show loading, empty, success, and error states. This makes the app easy to use and reliable."

## Common Viva/Interview Questions (with simple answers)

### Q1. Why did you choose this project?
Because it is practical, easy to understand, and clearly demonstrates MERN CRUD operations.

### Q2. What is CRUD in your project?
CRUD means Create, Read, Update, Delete transactions.

### Q3. Where is validation done?
Validation is done in both places: frontend form validation and backend API/schema validation.

### Q4. Why backend validation if frontend already validates?
Because frontend validation can be bypassed (for example by calling API directly). Backend validation protects data integrity.

### Q5. How do you calculate balance?
`balance = totalIncome - totalExpense` (calculated in backend summary API).

### Q6. What happens if MongoDB ID is invalid?
`validateObjectId` middleware returns a `400` error with a clear message.

### Q7. How does frontend talk to backend?
React uses Axios in `services/api.js` to call Express endpoints.

### Q8. What was one challenge?
Example: keeping summary totals and filtered list in sync. I fixed it by sending the same filters to both list and summary APIs.

### Q9. What are limitations?
No login/auth, no pagination, no automated tests, fixed categories.

### Q10. What improvements can you add next?
Authentication, charts, export CSV, pagination, automated tests, user-defined categories.

---

## 15. Known Limitations

- Single user only (no authentication/login)
- No pagination (all records load at once)
- No charts/export feature
- No automated test suite
- Fixed category list
- Currency formatted as INR in UI

---

## 16. Future Improvements (Good to Mention)

- Add login/signup (JWT auth) so each user sees their own data
- Add charts (category-wise expense pie chart)
- Add pagination and sorting options
- Add export to CSV/PDF
- Add automated tests (Jest/Supertest/React Testing Library)
- Add recurring transactions and monthly budgets

---

## 17. Submission Checklist (Before You Send)

- [ ] App runs locally (frontend + backend + MongoDB)
- [ ] CRUD works
- [ ] Filters and summary work
- [ ] Validation and error messages work
- [ ] Screenshots/demo added
- [ ] README updated with real testing results
- [ ] **Mandatory:** Document **3–5 development activities** where you used Code0 (how it helped, what you independently verified, final outcome)
- [ ] `.env` files not pushed (only `.env.example` pushed)
- [ ] Public GitHub repo link ready
- [ ] You can explain every file and flow yourself

---

## 18. Quick Glossary (Beginner Terms)

- **API:** A way for frontend and backend to communicate.
- **CRUD:** Create, Read, Update, Delete.
- **Endpoint:** A specific API URL like `/api/transactions`.
- **Middleware:** Code that runs in between request and response (e.g., validation/error handler).
- **Schema:** Structure/rules for database data.
- **Validation:** Checking if input is correct.
- **CORS:** Allows frontend (different port) to call backend.
- **Environment variable (.env):** Config values like port and database URL.
- **Client/Server:** Client = React UI, Server = Express backend.

---

## Final Note (Important for Assessment)

This project code is ready as a working base, but for the assessment you must:
- use **Code0** yourself during development/work,
- document your **real** Code0 activities,
- test and capture your own screenshots/demo,
- and be able to explain the code in your own words.

That is what will make your submission strong and credible.
