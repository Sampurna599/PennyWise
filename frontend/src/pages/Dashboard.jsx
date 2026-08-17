import DashboardCard from "../components/dashboard/DashboardCard";
import RecentTransactions from "../components/dashboard/RecentTransactions";

import CategoryChart from "../components/charts/CategoryChart";
import MonthlyChart from "../components/charts/MonthlyChart";

import { useExpenses } from "../context/ExpenseContext";

function Dashboard() {
const {
expenses = [],
income = [],
} = useExpenses();

const totalIncome = income.reduce(
(sum, item) => sum + Number(item.amount),
0
);

const totalExpenses = expenses.reduce(
(sum, expense) => sum + Number(expense.amount),
0
);

const totalBalance = totalIncome - totalExpenses;

const totalSavings = totalBalance;

const formatAmount = (amount) =>
`₹${Number(amount).toLocaleString("en-IN")}`;

return ( <main>


  {/* ================= PAGE HEADER ================= */}

  <div className="mb-8">

    <h1
      className="
        text-3xl
        font-bold
        text-[#5B4CF0]
        dark:text-[#A78BFA]
        transition-colors
        duration-300
      "
    >
      Dashboard
    </h1>

    <p
      className="
        mt-2
        text-[#6D5DFC]
        dark:text-[#C4B5FD]
        transition-colors
        duration-300
      "
    >
      Here's an overview of your finances.
    </p>

  </div>


  {/* ================= DASHBOARD CARDS ================= */}

  <div
    className="
      grid
      grid-cols-1
      gap-6
      sm:grid-cols-2
      xl:grid-cols-4
    "
  >

    <DashboardCard
      title="Total Balance"
      amount={formatAmount(totalBalance)}
      type="balance"
    />

    <DashboardCard
      title="Total Income"
      amount={formatAmount(totalIncome)}
      type="income"
    />

    <DashboardCard
      title="Total Expenses"
      amount={formatAmount(totalExpenses)}
      type="expense"
    />

    <DashboardCard
      title="Total Savings"
      amount={formatAmount(totalSavings)}
      type="savings"
    />

  </div>


  {/* ================= CHARTS ================= */}

  <div
    className="
      grid
      grid-cols-1
      gap-8
      mt-8
      xl:grid-cols-2
    "
  >

    {/* LEFT: Monthly Bar Chart */}

    <MonthlyChart />


    {/* RIGHT: Category Ring Chart */}

    <CategoryChart />

  </div>


  {/* ================= RECENT TRANSACTIONS ================= */}

  <div className="mt-8">

    <RecentTransactions
      expenses={expenses}
    />

  </div>

</main>


);
}

export default Dashboard;
