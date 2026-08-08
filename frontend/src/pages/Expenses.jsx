
import { expenses } from "../data/expenses";

import {
  Plus,
  Search,
  Utensils,
  Car,
  ShoppingBag,
  Receipt,
  MoreHorizontal,
} from "lucide-react";

function getCategoryIcon(category) {
  switch (category) {
    case "Food":
      return <Utensils size={20} />;

    case "Transport":
      return <Car size={20} />;

    case "Shopping":
      return <ShoppingBag size={20} />;

    case "Bills":
      return <Receipt size={20} />;

    default:
      return <Receipt size={20} />;
  }
}

function getCategoryColor(category) {
  switch (category) {
    case "Food":
      return "#6D5DFC";

    case "Transport":
      return "#2ECC71";

    case "Shopping":
      return "#FF6B6B";

    case "Bills":
      return "#F4B400";

    case "Entertainment":
      return "#4DA3FF";

    default:
      return "#9CA3AF";
  }
}

function Expenses() {
  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Expenses
          </h1>

          <p className="text-gray-500 mt-1">
            Track and manage your spending.
          </p>
        </div>

        <button
          className="
            flex
            items-center
            justify-center
            gap-2
            bg-[#6D5DFC]
            text-white
            px-5
            py-3
            rounded-xl
            font-medium
            hover:bg-[#5B4CF0]
            transition
            shadow-sm
          "
        >
          <Plus size={20} />

          Add Expense
        </button>

      </div>


      {/* Search and Filters */}

      <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">

        <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3">

          <Search
            size={20}
            className="text-gray-400"
          />

          <input
            type="text"
            placeholder="Search expenses..."
            className="
              bg-transparent
              outline-none
              w-full
              text-sm
              text-gray-700
              placeholder-gray-400
            "
          />

        </div>

      </div>


      {/* Expense Summary */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">

          <p className="text-sm text-gray-500">
            Total Expenses
          </p>

          <h2 className="text-2xl font-bold text-gray-800 mt-2">
            ₹
            {expenses
              .reduce((total, expense) => total + expense.amount, 0)
              .toLocaleString()}
          </h2>

        </div>


        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">

          <p className="text-sm text-gray-500">
            Transactions
          </p>

          <h2 className="text-2xl font-bold text-gray-800 mt-2">
            {expenses.length}
          </h2>

        </div>


        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">

          <p className="text-sm text-gray-500">
            Average Expense
          </p>

          <h2 className="text-2xl font-bold text-gray-800 mt-2">
            ₹
            {expenses.length > 0
              ? Math.round(
                  expenses.reduce(
                    (total, expense) => total + expense.amount,
                    0
                  ) / expenses.length
                ).toLocaleString()
              : "0"}
          </h2>

        </div>

      </div>


      {/* Expense Table */}

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">

        <div className="px-6 py-5 border-b border-gray-100">

          <h2 className="text-xl font-bold text-gray-800">
            All Expenses
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Your recent spending activity
          </p>

        </div>


        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b border-gray-100 text-left">

                <th className="px-6 py-4 text-sm font-semibold text-gray-500">
                  Expense
                </th>

                <th className="px-6 py-4 text-sm font-semibold text-gray-500">
                  Category
                </th>

                <th className="px-6 py-4 text-sm font-semibold text-gray-500">
                  Date
                </th>

                <th className="px-6 py-4 text-sm font-semibold text-gray-500 text-right">
                  Amount
                </th>

                <th className="px-6 py-4 text-sm font-semibold text-gray-500 text-center">
                  Action
                </th>

              </tr>

            </thead>


            <tbody>

              {expenses.map((expense) => {

                const categoryColor = getCategoryColor(
                  expense.category
                );

                return (
                  <tr
                    key={expense.id}
                    className="
                      border-b
                      border-gray-50
                      hover:bg-gray-50
                      transition
                    "
                  >

                    {/* Expense */}

                    <td className="px-6 py-5">

                      <div className="flex items-center gap-3">

                        <div
                          className="w-11 h-11 rounded-xl flex items-center justify-center"
                          style={{
                            color: categoryColor,
                            backgroundColor: `${categoryColor}15`,
                          }}
                        >
                          {getCategoryIcon(expense.category)}
                        </div>

                        <div>

                          <p className="font-medium text-gray-800">
                            {expense.name}
                          </p>

                          <p className="text-xs text-gray-400 mt-1">
                            Transaction #{expense.id}
                          </p>

                        </div>

                      </div>

                    </td>


                    {/* Category */}

                    <td className="px-6 py-5">

                      <span
                        className="px-3 py-1 rounded-full text-sm font-medium"
                        style={{
                          color: categoryColor,
                          backgroundColor: `${categoryColor}15`,
                        }}
                      >
                        {expense.category}
                      </span>

                    </td>


                    {/* Date */}

                    <td className="px-6 py-5 text-gray-500 text-sm">
                      {expense.date}
                    </td>


                    {/* Amount */}

                    <td className="px-6 py-5 text-right">

                      <span className="font-semibold text-gray-800">
                        -₹{expense.amount.toLocaleString()}
                      </span>

                    </td>


                    {/* Action */}

                    <td className="px-6 py-5 text-center">

                      <button
                        className="
                          p-2
                          rounded-lg
                          text-gray-400
                          hover:text-gray-700
                          hover:bg-gray-100
                          transition
                        "
                        title="More options"
                      >
                        <MoreHorizontal size={20} />
                      </button>

                    </td>

                  </tr>
                );
              })}

            </tbody>

          </table>

        </div>


        {/* Empty State */}

        {expenses.length === 0 && (

          <div className="text-center py-16">

            <p className="text-gray-500">
              No expenses found.
            </p>

            <p className="text-sm text-gray-400 mt-1">
              Add your first expense to get started.
            </p>

          </div>

        )}

      </div>

    </div>
  );
}

export default Expenses;