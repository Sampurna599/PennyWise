import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

function CategoryChart() {
  const data = [
    { name: "Food", value: 4500 },
    { name: "Travel", value: 2200 },
    { name: "Shopping", value: 3500 },
    { name: "Bills", value: 1800 },
    { name: "Entertainment", value: 1500 },
  ];

  const COLORS = [
    "#3B82F6",
    "#10B981",
    "#F59E0B",
    "#EF4444",
    "#8B5CF6",
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">

      <h2 className="text-xl font-bold mb-4">
        Expense by Category
      </h2>

      <PieChart width={350} height={300}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={100}
          dataKey="value"
          label
        >
          {data.map((entry, index) => (
            <Cell
              key={index}
              fill={COLORS[index % COLORS.length]}
            />
          ))}
        </Pie>

        <Tooltip />
        <Legend />

      </PieChart>

    </div>
  );
}

export default CategoryChart;