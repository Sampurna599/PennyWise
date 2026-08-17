import {
LineChart,
Line,
XAxis,
YAxis,
CartesianGrid,
Tooltip,
ResponsiveContainer,
Area,
} from "recharts";

import { useExpenses } from "../../context/ExpenseContext";
import { useTheme } from "../../context/ThemeContext";

function SpendingChart() {
const { expenses = [] } = useExpenses();
const { darkMode } = useTheme();

// Group actual expenses by date
const spendingByDate = {};

expenses.forEach((expense) => {
if (!expense.date) return;


const date = expense.date;
const amount = Number(expense.amount) || 0;

if (!spendingByDate[date]) {
  spendingByDate[date] = 0;
}

spendingByDate[date] += amount;


});

// Convert grouped expenses into chart data
const data = Object.entries(spendingByDate)
.sort(([dateA], [dateB]) => {
return new Date(dateA) - new Date(dateB);
})
.map(([date, spending]) => {
const formattedDate = new Date(date).toLocaleDateString(
"en-IN",
{
day: "numeric",
month: "short",
}
);


  return {
    date: formattedDate,
    spending,
  };
});


const lineColor = darkMode ? "#A78BFA" : "#5B4CF0";

const gridColor = darkMode
? "#303B78"
: "#E5E7EB";

const textColor = darkMode
? "#9CA3C7"
: "#6B7280";

return ( <div
   className="
     bg-white
     dark:bg-[#182152]
     rounded-2xl
     p-6
     shadow-sm
     dark:shadow-[0_4px_20px_rgba(0,0,0,0.15)]
     transition-colors
     duration-300
   "
 >


  {/* Header */}

  <div className="mb-5">

    <h2
      className="
        text-lg
        font-semibold
        text-[#5B4CF0]
        dark:text-[#A78BFA]
      "
    >
      Spending Trend
    </h2>

    <p
      className="
        text-sm
        text-[#6D5DFC]
        dark:text-[#C4B5FD]
        mt-1
      "
    >
      Your spending over time.
    </p>

  </div>


  {/* Empty State */}

  {data.length === 0 ? (

    <div className="h-72 flex items-center justify-center">

      <div className="text-center">

        <p className="text-gray-500 dark:text-[#9CA3C7]">
          No spending data yet.
        </p>

        <p className="text-sm text-gray-400 dark:text-[#7F88B8] mt-1">
          Add an expense to see your spending trend.
        </p>

      </div>

    </div>

  ) : (

    /* Chart */

    <div className="w-full h-72">

      <ResponsiveContainer
        width="100%"
        height="100%"
      >

        <LineChart
          data={data}
          margin={{
            top: 10,
            right: 20,
            left: 10,
            bottom: 20,
          }}
        >

          {/* Gradient */}

          <defs>

            <linearGradient
              id="spendingGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >

              <stop
                offset="0%"
                stopColor={lineColor}
                stopOpacity={0.30}
              />

              <stop
                offset="100%"
                stopColor={lineColor}
                stopOpacity={0}
              />

            </linearGradient>

          </defs>


          {/* Grid */}

          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke={gridColor}
          />


          {/* X Axis */}

          <XAxis
            dataKey="date"
            axisLine={false}
            tickLine={false}
            tick={{
              fontSize: 12,
              fill: textColor,
            }}
            padding={{
              left: 15,
              right: 15,
            }}
          />


          {/* Y Axis */}

          <YAxis
            axisLine={false}
            tickLine={false}
            width={55}
            tick={{
              fontSize: 12,
              fill: textColor,
            }}
            tickFormatter={(value) =>
              `₹${Number(value).toLocaleString("en-IN")}`
            }
          />


          {/* Tooltip */}

          <Tooltip
            cursor={{
              stroke: lineColor,
              strokeWidth: 1,
              strokeDasharray: "4 4",
            }}
            contentStyle={{
              backgroundColor: darkMode
                ? "#182152"
                : "#FFFFFF",

              border: darkMode
                ? "1px solid #3B4785"
                : "1px solid #E5E7EB",

              borderRadius: "12px",

              color: darkMode
                ? "#F3F4FF"
                : "#374151",
            }}
            formatter={(value) => [
              `₹${Number(value).toLocaleString("en-IN")}`,
              "Spending",
            ]}
          />


          {/* Fade */}

          <Area
            type="monotone"
            dataKey="spending"
            stroke="none"
            fill="url(#spendingGradient)"
          />


          {/* Spending Line */}

          <Line
            type="monotone"
            dataKey="spending"
            stroke={lineColor}
            strokeWidth={3}
            dot={{
              r: 4,
              fill: lineColor,
              strokeWidth: 0,
            }}
            activeDot={{
              r: 6,
              fill: lineColor,
              strokeWidth: 0,
            }}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>

  )}

</div>


);
}

export default SpendingChart;
