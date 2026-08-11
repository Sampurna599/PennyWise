import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const data = [
  { day: "Mon", amount: 1200 },
  { day: "Tue", amount: 850 },
  { day: "Wed", amount: 1500 },
  { day: "Thu", amount: 950 },
  { day: "Fri", amount: 1800 },
  { day: "Sat", amount: 2200 },
  { day: "Sun", amount: 1100 },
];

function SpendingChart() {
  return (
    <div className="w-full h-72">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>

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
                stopColor="#6D5DFC"
                stopOpacity={0.35}
              />

              <stop
                offset="100%"
                stopColor="#6D5DFC"
                stopOpacity={0.02}
              />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#E5E7EB"
          />

          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#9CA3AF", fontSize: 12 }}
          />

          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#9CA3AF", fontSize: 12 }}
            tickFormatter={(value) => `₹${value}`}
          />

          <Tooltip
            formatter={(value) => [`₹${value}`, "Spent"]}
            contentStyle={{
              borderRadius: "12px",
              border: "1px solid #E5E7EB",
              boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
            }}
          />

          <Area
            type="monotone"
            dataKey="amount"
            stroke="#6D5DFC"
            strokeWidth={3}
            fill="url(#spendingGradient)"
          />

        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SpendingChart;