
My EXPENSE TRACKER

This React + TypeScript + Tailwind CSS application to track personal finances. Users can record income and expenses, categorize transactions, filter and sort them, and export data as CSV.

🛠 Project Structure

src/

├── components/        # Reusable UI components (Form, List, Summary, Filters)

├── hooks/             # Custom hooks (e.g., useTransactions, useLocalStorage)

├── screens/           # Main pages (ExpenseTracker.tsx)

├── types/             # TypeScript interfaces

├── utils/             # Utility functions (formatters, helpers)

├── styles/            # Global CSS or Tailwind config

└── main.tsx           # Application entry point


📌 Key Features

Log Transactions: Easily add your income or expenses, including details like title, amount, date, category, and optional notes.

Custom Categories: Organize your transactions by creating personalized categories.

Transaction Management: Browse your transactions, apply filters by category or date, sort by date or amount, and remove entries when needed.

Financial Overview: Quickly view total income, total expenses, and overall balance in one central dashboard.

CSV Download: Save your transaction history as a CSV file for reporting or record-keeping.


⚙️ Tech Stack


React 18 + TypeScript

Vite for fast development and bundling

Tailwind CSS for responsive UI

LocalStorage for persistent data storage
