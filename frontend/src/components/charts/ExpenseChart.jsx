import { expenses } from "../../data/expenses";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const COLORS = [
  "#6D5DFC",
  "#2ECC71",
  "#FF6B6B",
  "#F4B400",
  "#4DA3FF",
  "#9CA3AF",
];

const MAIN_CATEGORIES = [
  "Food",
  "Transport",
  "Shopping",
  "Bills",
  "Entertainment",
];

function ExpenseChart() {
  const categoryTotals = {};

  expenses.forEach((expense) => {
    let category = expense.category;

    // Categories outside our main categories go into Others
    if (!MAIN_CATEGORIES.includes(category)) {
      category = "Others";
    }

    if (!categoryTotals[category]) {
      categoryTotals[category] = 0;
    }

    categoryTotals[category] += expense.amount;
  });

  const data = Object.entries(categoryTotals).map(
    ([name, value]) => ({
      name,
      value,
    })
  );

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">

      {/* Header */}

      <div className="mb-4">

        <h2 className="text-xl font-bold text-gray-800">
          Expense Breakdown
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Where your money is going
        </p>

      </div>


      {/* Chart */}

      <div className="w-full h-[320px]">

        {data.length > 0 ? (

          <ResponsiveContainer width="100%" height="100%">

            <PieChart>

              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="45%"
                outerRadius={100}
                innerRadius={60}
                paddingAngle={3}
              >

                {data.map((entry, index) => (

                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />

                ))}

              </Pie>

              <Tooltip
                formatter={(value) =>
                  `₹${Number(value).toLocaleString()}`
                }
              />

              <Legend />

            </PieChart>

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

export default ExpenseChart;