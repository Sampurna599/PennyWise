import { ArrowUpRight, ArrowDownRight } from "lucide-react";

function DashboardCard({
  title,
  amount,
  icon,
  trend,
  trendType = "up",
}) {
  const TrendIcon =
    trendType === "up" ? ArrowUpRight : ArrowDownRight;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">

      {/* Top Section */}
      <div className="flex items-center justify-between">

        <p className="text-sm font-medium text-gray-500">
          {title}
        </p>

        <div className="w-11 h-11 rounded-xl bg-purple-100 flex items-center justify-center text-[#5B4CF0]">
          {icon}
        </div>

      </div>

      {/* Amount */}
      <h2 className="text-2xl font-bold text-gray-800 mt-4">
        {amount}
      </h2>

      {/* Trend */}
      <div className="flex items-center gap-1 mt-3">

        <TrendIcon
          size={16}
          className={
            trendType === "up"
              ? "text-green-500"
              : "text-red-500"
          }
        />

        <span
          className={`text-sm font-medium ${
            trendType === "up"
              ? "text-green-500"
              : "text-red-500"
          }`}
        >
          {trend}
        </span>

        <span className="text-sm text-gray-400">
          from last month
        </span>

      </div>

    </div>
  );
}

export default DashboardCard;