import {
  ShoppingBag,
  Utensils,
  Car,
  Receipt,
} from "lucide-react";

const transactions = [
  {
    name: "Grocery Shopping",
    category: "Food",
    date: "Aug 11, 2026",
    amount: "-₹2,500",
    icon: ShoppingBag,
    type: "expense",
  },
  {
    name: "Salary",
    category: "Income",
    date: "Aug 10, 2026",
    amount: "+₹35,000",
    icon: Receipt,
    type: "income",
  },
  {
    name: "Restaurant",
    category: "Food",
    date: "Aug 9, 2026",
    amount: "-₹850",
    icon: Utensils,
    type: "expense",
  },
  {
    name: "Uber",
    category: "Transport",
    date: "Aug 8, 2026",
    amount: "-₹420",
    icon: Car,
    type: "expense",
  },
];

function RecentTransactions() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">

      {/* Header */}

      <div className="flex items-center justify-between mb-6">

        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            Recent Transactions
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Your latest financial activity
          </p>
        </div>

        <button className="text-sm font-medium text-[#5B4CF0] hover:underline">
          View All
        </button>

      </div>

      {/* Transactions */}

      <div className="space-y-4">

        {transactions.map((transaction, index) => {
          const Icon = transaction.icon;

          return (
            <div
              key={index}
              className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0"
            >

              {/* Left Side */}

              <div className="flex items-center gap-4">

                <div className="w-11 h-11 rounded-xl bg-purple-100 text-[#5B4CF0] flex items-center justify-center">
                  <Icon size={20} />
                </div>

                <div>
                  <p className="font-medium text-gray-800">
                    {transaction.name}
                  </p>

                  <p className="text-sm text-gray-500">
                    {transaction.category} · {transaction.date}
                  </p>
                </div>

              </div>

              {/* Amount */}

              <p
                className={`font-semibold ${
                  transaction.type === "income"
                    ? "text-green-500"
                    : "text-red-500"
                }`}
              >
                {transaction.amount}
              </p>

            </div>
          );
        })}

      </div>

    </div>
  );
}

export default RecentTransactions;