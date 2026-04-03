# FinTrack — Personal Finance Dashboard

A modern, interactive finance dashboard built with React to help users track income, expenses, spending patterns, and financial insights. Features role-based access control, dark/light themes, data export, and responsive design.

![FinTrack Dashboard](./screenshots/dashboard.png)

## 🚀 Live Demo

[View Live →](#) *(Deploy to Vercel/Netlify)*

## ✨ Features

### Dashboard Overview
- **Summary Cards** — Total Balance, Income, Expenses, and Savings Rate with trend indicators
- **Monthly Cash Flow Chart** — Area chart showing income vs expenses over the last 6 months
- **Spending Breakdown** — Donut chart with category-wise expense distribution
- **Recent Transactions** — Quick view of the latest 6 transactions

### Transactions Management
- Full transaction table with description, date, category badges, type, and amount
- **Search** — Filter transactions by description or category name
- **Filters** — Filter by type (Income/Expense) and category
- **Sorting** — Sort by date (newest/oldest) or amount (highest/lowest)
- **Pagination** — 10 transactions per page with page navigation
- **Add/Edit/Delete** — Full CRUD operations (Admin mode only)
- **Form Validation** — Required fields and amount validation
- **Empty States** — Graceful handling when no data or no search results

### Insights & Analytics
- **Top Spending Category** — Identifies the highest expense category with percentage
- **Monthly Comparison** — Shows spending change vs previous month
- **Savings Rate** — Percentage of income saved with contextual feedback
- **Average Expense** — Mean transaction value
- **Income vs Expenses** — Visual comparison with progress bar
- **Biggest Expenses** — Top 5 highest single transactions
- **Monthly Bar Chart** — Income vs Expenses breakdown by month

### Role-Based UI
- **Admin Mode** — Full access to add, edit, and delete transactions
- **Viewer Mode** — Read-only access; all mutation buttons are hidden
- Toggle between roles using the top bar buttons

### Additional Features
- 🌙 **Dark/Light Theme** — Toggle with smooth transitions
- 💾 **Data Persistence** — All data saved to localStorage
- 📥 **Export** — Download transactions as CSV or JSON
- ✨ **Animations** — Card entrance animations, hover effects, smooth transitions
- 📱 **Responsive Design** — Works on desktop, tablet, and mobile
- ♿ **Accessibility** — ARIA labels, keyboard navigation, focus states, reduced motion support

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 (Vite) |
| Styling | Vanilla CSS (CSS Custom Properties) |
| Charts | Recharts |
| Icons | Lucide React |
| State Management | React Context + useReducer |
| Data | Static mock data (73 transactions) |
| Persistence | localStorage |

## 📁 Project Structure

```
fintrack/
├── index.html
├── src/
│   ├── main.jsx                  # Entry point
│   ├── App.jsx                   # Root component with routing
│   ├── index.css                 # Complete design system + styles
│   ├── context/
│   │   └── AppContext.jsx        # State management (Context + useReducer)
│   ├── data/
│   │   └── mockData.js           # 73 mock transactions + monthly data
│   ├── components/
│   │   ├── Sidebar.jsx           # Navigation sidebar + mobile bottom nav
│   │   ├── TopBar.jsx            # Page header, role switcher, export
│   │   ├── SummaryCards.jsx      # Dashboard KPI cards
│   │   ├── CashFlowChart.jsx     # Monthly income/expense area chart
│   │   ├── SpendingChart.jsx     # Category donut chart
│   │   ├── RecentTransactions.jsx# Latest transactions list
│   │   ├── TransactionModal.jsx  # Add/Edit transaction form
│   │   ├── DeleteConfirmModal.jsx# Delete confirmation dialog
│   │   └── Toast.jsx             # Success/error notifications
│   └── pages/
│       ├── DashboardPage.jsx     # Dashboard overview
│       ├── TransactionsPage.jsx  # Transaction management
│       └── InsightsPage.jsx      # Analytics & insights
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/fintrack.git

# Navigate to project directory
cd fintrack

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173/`

### Build for Production

```bash
npm run build
```

## 🎨 Design Approach

### Aesthetic Direction
**"Warm Fintech Minimal"** — A dark-first dashboard inspired by modern fintech apps like Mercury, Stripe, and Revolut. Uses warm orange as the primary accent against deep navy backgrounds, creating a professional yet approachable feel.

### Design System
- **Font**: Plus Jakarta Sans (headings/body) + DM Mono (numbers/currency)
- **Color**: Dark navy base with warm orange accents. Green for income, red for expenses
- **Spacing**: 8px grid system for consistent rhythm
- **Radius**: 12-16px for modern rounded cards
- **Motion**: Subtle card entrance animations (400ms) with staggered delays

### Key Design Decisions
1. **Dark mode default** — Finance data is easier to scan on dark backgrounds
2. **Monospace for numbers** — Currency amounts use DM Mono for better readability and alignment
3. **Color-coded everything** — Categories have unique colors for instant recognition in charts and tables
4. **Bento grid layout** — Inspired by the reference designs for a modern, card-based dashboard feel

## 📊 State Management

The app uses React Context + useReducer for centralized state management:

- **Transactions** — Full CRUD with array operations
- **Role** — Admin/Viewer toggle affecting UI visibility
- **Theme** — Dark/Light with CSS custom properties
- **Filters** — Type, category, search query
- **Sorting** — Date or amount, ascending or descending
- **Active Page** — Client-side "routing" via state

All state is automatically persisted to `localStorage` and restored on page load.

## 🔮 What I'd Improve With More Time

- React Router for proper URL-based routing
- Real API integration with loading/error states
- Date range picker for filtering
- Animated number counters on summary cards
- More granular insights (weekly trends, budget goals)
- Unit tests with Vitest
- PWA support for offline usage

## 📝 License

MIT License — Built as a frontend assignment submission.
