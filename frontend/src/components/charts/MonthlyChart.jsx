import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", income: 30000, expenses: 18000 },
  { month: "Feb", income: 35000, expenses: 21000 },
  { month: "Mar", income: 32000, expenses: 16000 },
  { month: "Apr", income: 38000, expenses: 24000 },
  { month: "May", income: 35000, expenses: 19000 },
  { month: "Jun", income: 40000, expenses: 22000 },
];

function MonthlyChart() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">

      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-800">
          Income vs Expenses
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Monthly financial overview
        </p>
      </div>

      <div className="w-full h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="income"
              name="Income"
              fill="#5B4CF0"
              radius={[6, 6, 0, 0]}
            />

            <Bar
              dataKey="expenses"
              name="Expenses"
              fill="#F59E0B"
              radius={[6, 6, 0, 0]}
            />

          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}

export default MonthlyChart;