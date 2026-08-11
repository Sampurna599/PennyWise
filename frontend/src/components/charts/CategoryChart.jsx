import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const data = [
  { name: "Food", value: 3500 },
  { name: "Transport", value: 2000 },
  { name: "Shopping", value: 1800 },
  { name: "Bills", value: 2200 },
  { name: "Entertainment", value: 1000 },
];

const COLORS = [
  "#5B4CF0",
  "#3B82F6",
  "#10B981",
  "#F59E0B",
  "#EF4444",
];

function CategoryChart() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">

      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-800">
          Spending by Category
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Where your money is going
        </p>
      </div>

      <div className="w-full h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>

            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="45%"
              innerRadius={65}
              outerRadius={100}
              paddingAngle={3}
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />

            <Legend />

          </PieChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}

export default CategoryChart;