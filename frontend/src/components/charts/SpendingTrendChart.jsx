import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function SpendingTrendChart() {
  const data = [
    { day: "Aug 1", spending: 320 },
    { day: "Aug 3", spending: 580 },
    { day: "Aug 5", spending: 410 },
    { day: "Aug 7", spending: 720 },
    { day: "Aug 9", spending: 450 },
    { day: "Aug 11", spending: 850 },
  ];

  return (
    <div className="w-full h-72">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>

          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
          />

          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
          />

          <YAxis
            axisLine={false}
            tickLine={false}
          />

          <Tooltip
            formatter={(value) => [`₹${value}`, "Spending"]}
          />

          <Line
            type="monotone"
            dataKey="spending"
            stroke="#5B4CF0"
            strokeWidth={3}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />

        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SpendingTrendChart;