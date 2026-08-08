import { expenses } from "../../data/expenses";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function MonthlyChart() {
  // Group expenses by month
  const monthlyTotals = {};

  expenses.forEach((expense) => {
    const date = new Date(expense.date);

    const month = date.toLocaleString("en-US", {
      month: "short",
    });

    if (!monthlyTotals[month]) {
      monthlyTotals[month] = 0;
    }

    monthlyTotals[month] += expense.amount;
  });

  // Convert object into chart data
  const data = Object.entries(monthlyTotals).map(
    ([month, amount]) => ({
      month,
      amount,
    })
  );

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">

      {/* Header */}

      <div className="mb-4">

        <h2 className="text-xl font-bold text-gray-800">
          Monthly Overview
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Your spending over time
        </p>

      </div>


      {/* Chart */}

      <div className="w-full h-[320px]">

        {data.length > 0 ? (

          <ResponsiveContainer width="100%" height="100%">

            <BarChart
              data={data}
              margin={{
                top: 10,
                right: 10,
                left: 0,
                bottom: 10,
              }}
            >

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#E5E7EB"
              />

              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) => `₹${value}`}
              />

              <Tooltip
                formatter={(value) =>
                  `₹${Number(value).toLocaleString()}`
                }
              />

              <Bar
                dataKey="amount"
                name="Expenses"
                fill="#6D5DFC"
                radius={[8, 8, 0, 0]}
              />

            </BarChart>

          </ResponsiveContainer>

        ) : (

          <div className="h-full flex items-center justify-center text-gray-400">
            No expense data available
          </div>

        )}

      </div>

    </div>
  );
}

export default MonthlyChart;