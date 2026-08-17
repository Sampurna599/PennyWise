import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { useExpenses } from "../../context/ExpenseContext";

function MonthlyChart() {
  const { expenses = [], income = [] } = useExpenses();

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const data = months.map((month, index) => {
    const monthlyIncome = income
      .filter((item) => {
        const date = new Date(item.date);

        return (
          date.getMonth() === index &&
          date.getFullYear() === 2026
        );
      })
      .reduce(
        (sum, item) => sum + Number(item.amount),
        0
      );

    const monthlyExpenses = expenses
      .filter((expense) => {
        const date = new Date(expense.date);

        return (
          date.getMonth() === index &&
          date.getFullYear() === 2026
        );
      })
      .reduce(
        (sum, expense) => sum + Number(expense.amount),
        0
      );

    return {
      month,
      income: monthlyIncome,
      expenses: monthlyExpenses,
    };
  });

  const highestValue = Math.max(
    ...data.map((item) =>
      Math.max(item.income, item.expenses)
    )
  );

  const maxValue =
    Math.ceil(highestValue / 10000) * 10000 || 10000;

  const incomeColor =
    document.documentElement.classList.contains("dark")
      ? "#A78BFA"
      : "#5B4CF0";

  const expenseColor =
    document.documentElement.classList.contains("dark")
      ? "#FACC15"
      : "#F4C542";

  return (
    <div
      className="
        bg-white
        dark:bg-[#182152]
        rounded-2xl
        border border-gray-100
        dark:border-[#283267]
        shadow-sm
        dark:shadow-[0_4px_20px_rgba(0,0,0,0.15)]
        p-6
        transition-colors
        duration-300
      "
    >

      {/* Header */}

      <div className="mb-4">
        <h2
          className="
            text-lg
            font-semibold
            text-[#5B4CF0]
            dark:text-[#A78BFA]
          "
        >
          Income vs Expenses
        </h2>

        <p
          className="
            text-sm
            text-[#6D5DFC]
            dark:text-[#C4B5FD]
            mt-1
          "
        >
          Monthly comparison of your income and expenses.
        </p>
      </div>

      {/* Legend */}

      <div className="flex items-center gap-6 mb-4 ml-[70px]">

        <div className="flex items-center gap-2">
          <span
            className="
              w-3
              h-3
              rounded-sm
              bg-[#5B4CF0]
              dark:bg-[#A78BFA]
            "
          />

          <span className="text-sm text-gray-600 dark:text-[#D9DCFF]">
            Income
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span
            className="
              w-3
              h-3
              rounded-sm
              bg-[#F4C542]
              dark:bg-[#FACC15]
            "
          />

          <span className="text-sm text-gray-600 dark:text-[#D9DCFF]">
            Expenses
          </span>
        </div>

      </div>

      {/* Chart Area */}

      <div className="flex">

        {/* Fixed Y Axis */}

        <div className="w-[70px] flex-shrink-0">

          <div
            className="
              h-[280px]
              flex
              flex-col
              justify-between
              text-xs
              text-gray-500
              dark:text-[#9CA3C7]
              pr-3
              text-right
            "
          >
            <span>
              ₹{(maxValue / 1000).toLocaleString("en-IN")}k
            </span>

            <span>
              ₹{((maxValue * 0.75) / 1000).toLocaleString("en-IN")}k
            </span>

            <span>
              ₹{((maxValue * 0.5) / 1000).toLocaleString("en-IN")}k
            </span>

            <span>
              ₹{((maxValue * 0.25) / 1000).toLocaleString("en-IN")}k
            </span>

            <span>0</span>
          </div>

        </div>

        {/* Scrollable Chart */}

        <div className="flex-1 overflow-x-auto">

          <div className="w-[1100px] h-[320px]">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >

              <BarChart
                data={data}
                margin={{
                  top: 0,
                  right: 20,
                  left: 0,
                  bottom: 0,
                }}
                barCategoryGap="12%"
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke={
                    document.documentElement.classList.contains("dark")
                      ? "#303B78"
                      : "#E5E7EB"
                  }
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fontSize: 12,
                    fill: document.documentElement.classList.contains("dark")
                      ? "#9CA3C7"
                      : "#6B7280",
                  }}
                />

                <YAxis
                  hide
                  domain={[0, maxValue]}
                />

                <Tooltip
                  cursor={{
                    fill: document.documentElement.classList.contains("dark")
                      ? "rgba(167, 139, 250, 0.08)"
                      : "rgba(91, 76, 240, 0.05)",
                  }}
                  contentStyle={{
                    backgroundColor:
                      document.documentElement.classList.contains("dark")
                        ? "#182152"
                        : "#ffffff",

                    border:
                      document.documentElement.classList.contains("dark")
                        ? "1px solid #3B4785"
                        : "1px solid #E5E7EB",

                    borderRadius: "12px",

                    color:
                      document.documentElement.classList.contains("dark")
                        ? "#F3F4FF"
                        : "#374151",
                  }}
                  formatter={(value) =>
                    `₹${Number(value).toLocaleString("en-IN")}`
                  }
                />

                <Bar
                  dataKey="income"
                  fill={incomeColor}
                  radius={[6, 6, 0, 0]}
                  activeBar={{
                    fill: incomeColor,
                  }}
                />

                <Bar
                  dataKey="expenses"
                  fill={expenseColor}
                  radius={[6, 6, 0, 0]}
                  activeBar={{
                    fill: expenseColor,
                  }}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>

      </div>

    </div>
  );
}

export default MonthlyChart;