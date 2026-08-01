import { ArrowDownCircle } from "lucide-react";

function RecentTransactions() {

  const transactions = [

    {
      id: 1,
      title: "Pizza",
      amount: 450,
      date: "Today",
    },

    {
      id: 2,
      title: "Petrol",
      amount: 1500,
      date: "Yesterday",
    },

    {
      id: 3,
      title: "Netflix",
      amount: 649,
      date: "25 Jul",
    },

    {
      id: 4,
      title: "Amazon",
      amount: 2200,
      date: "24 Jul",
    },

  ];

  return (

    <div className="bg-white rounded-xl shadow-lg p-6">

      <h2 className="text-xl font-bold mb-5">

        Recent Transactions

      </h2>

      <div className="space-y-4">

        {transactions.map((transaction) => (

          <div
            key={transaction.id}
            className="flex justify-between items-center border-b pb-3"
          >

            <div className="flex gap-3 items-center">

              <ArrowDownCircle
                className="text-red-500"
                size={28}
              />

              <div>

                <p className="font-semibold">

                  {transaction.title}

                </p>

                <small className="text-gray-500">

                  {transaction.date}

                </small>

              </div>

            </div>

            <p className="text-red-600 font-bold">

              ₹ {transaction.amount}

            </p>

          </div>

        ))}

      </div>

    </div>

  );
}

export default RecentTransactions;