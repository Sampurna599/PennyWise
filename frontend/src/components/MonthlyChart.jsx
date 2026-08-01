import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

function MonthlyChart() {

  const data = [
    { month: "Jan", expense: 3000 },
    { month: "Feb", expense: 4500 },
    { month: "Mar", expense: 2800 },
    { month: "Apr", expense: 5200 },
    { month: "May", expense: 3800 },
    { month: "Jun", expense: 6100 },
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">

      <h2 className="text-xl font-bold mb-4">
        Monthly Expenses
      </h2>

      <ResponsiveContainer width="100%" height={300}>

        <BarChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="expense"
            fill="#2563EB"
            radius={[8, 8, 0, 0]}
          />

        </BarChart>

      </ResponsiveContainer>

    </div>
  );
}

export default MonthlyChart;