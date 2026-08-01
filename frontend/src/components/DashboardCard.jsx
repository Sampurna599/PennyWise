import { TrendingUp, TrendingDown, Wallet } from "lucide-react";

function DashboardCard({
  title,
  amount,
  type,
  icon,
}) {
  const getColor = () => {
    switch (type) {
      case "income":
        return "bg-green-100 text-green-600";

      case "expense":
        return "bg-red-100 text-red-600";

      default:
        return "bg-blue-100 text-blue-600";
    }
  };

  const getDefaultIcon = () => {
    switch (type) {
      case "income":
        return <TrendingUp size={28} />;

      case "expense":
        return <TrendingDown size={28} />;

      default:
        return <Wallet size={28} />;
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition-all duration-300 flex justify-between items-center">

      <div>
        <p className="text-gray-500 text-sm">
          {title}
        </p>

        <h2 className="text-3xl font-bold mt-2">
          ₹ {amount}
        </h2>
      </div>

      <div
        className={`p-4 rounded-full ${getColor()}`}
      >
        {icon || getDefaultIcon()}
      </div>

    </div>
  );
}

export default DashboardCard;