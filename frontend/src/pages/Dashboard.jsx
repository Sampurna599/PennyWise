import DashboardCard from "../components/dashboard/DashboardCard";
import ExpenseChart from "../components/charts/ExpenseChart";
import MonthlyChart from "../components/charts/MonthlyChart";

import { expenses } from "../data/expenses";
import { income } from "../data/income";

import {
  Wallet,
  ArrowDownCircle,
  ArrowUpCircle,
  PiggyBank,
} from "lucide-react";

function Dashboard() {
  // Calculate total expenses
  const totalExpenses = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  // Calculate total income
  const totalIncome = income.reduce(
    (total, item) => total + item.amount,
    0
  );

  // Calculate savings
  const savings = totalIncome - totalExpenses;

  return (
    <div className="space-y-8">

      {/* Dashboard Header */}

      <div>
        <h1 className="text-4xl font-bold text-gray-800">
          Good Evening 👋
        </h1>

        <p className="text-gray-500 mt-2">
          Here's your financial overview.
        </p>
      </div>


      {/* Statistic Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <DashboardCard
          title="Total Balance"
          value={`₹${savings.toLocaleString()}`}
          change="Available after expenses"
          color="#6D5DFC"
          icon={
            <Wallet
              color="#6D5DFC"
              size={30}
            />
          }
        />

        <DashboardCard
          title="Income"
          value={`₹${totalIncome.toLocaleString()}`}
          change="This month"
          color="#2ECC71"
          icon={
            <ArrowUpCircle
              color="#2ECC71"
              size={30}
            />
          }
        />

        <DashboardCard
          title="Expenses"
          value={`₹${totalExpenses.toLocaleString()}`}
          change="This month"
          color="#FF6B6B"
          icon={
            <ArrowDownCircle
              color="#FF6B6B"
              size={30}
            />
          }
        />

        <DashboardCard
          title="Savings"
          value={`₹${savings.toLocaleString()}`}
          change="Income minus expenses"
          color="#F4B400"
          icon={
            <PiggyBank
              color="#F4B400"
              size={30}
            />
          }
        />

      </div>


      {/* Charts */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <ExpenseChart />

        <MonthlyChart />

      </div>


      {/* Recent Transactions */}

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm">

        <div className="flex items-center justify-between p-6 border-b border-gray-100">

          <div>
            <h2 className="text-xl font-bold text-gray-800">
              Recent Transactions
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Your latest spending activity
            </p>
          </div>

          <button className="text-sm font-medium text-[#6D5DFC] hover:underline">
            View all
          </button>

        </div>


        {expenses.slice(0, 5).map((expense) => (

          <div
            key={expense.id}
            className="flex items-center justify-between px-6 py-5 border-b border-gray-100 last:border-b-0"
          >

            <div className="flex items-center gap-4">

              <div className="w-11 h-11 rounded-xl bg-purple-50 flex items-center justify-center">
                {expense.category === "Food" && "🍔"}
                {expense.category === "Transport" && "🚕"}
                {expense.category === "Shopping" && "🛍️"}
                {expense.category === "Bills" && "💡"}
                {expense.category === "Entertainment" && "🎬"}
              </div>

              <div>

                <p className="font-medium text-gray-800">
                  {expense.name}
                </p>

                <p className="text-sm text-gray-500">
                  {expense.category} • {expense.date}
                </p>

              </div>

            </div>

            <p className="font-semibold text-gray-800">
              -₹{expense.amount.toLocaleString()}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Dashboard;