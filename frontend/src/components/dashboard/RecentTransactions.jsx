function RecentTransactions({ expenses = [] }) {
const recentExpenses = [...expenses]
.sort((a, b) => new Date(b.date) - new Date(a.date))
.slice(0, 5);

return ( <div
   className="
     bg-white
     dark:bg-[#182152]
     rounded-2xl
     border
     border-gray-100
     dark:border-[#283267]
     shadow-sm
     dark:shadow-[0_4px_20px_rgba(0,0,0,0.15)]
     p-6
   "
 >


  <div className="flex items-center justify-between mb-6">

    <div>

      <h2
        className="
          text-lg
          font-semibold
          text-gray-800
          dark:text-[#A78BFA]
        "
      >
        Recent Transactions
      </h2>

      <p
        className="
          text-sm
          text-gray-500
          dark:text-[#C4B5FD]
          mt-1
        "
      >
        Your latest expenses
      </p>

    </div>

  </div>

  {recentExpenses.length === 0 ? (

    <div className="py-10 text-center">

      <p
        className="
          text-gray-500
          dark:text-[#A78BFA]
        "
      >
        No transactions yet.
      </p>

      <p
        className="
          text-sm
          text-gray-400
          dark:text-[#C4B5FD]
          mt-1
        "
      >
        Add an expense to see it here.
      </p>

    </div>

  ) : (

    <div className="space-y-4">

      {recentExpenses.map((expense) => (

        <div
          key={expense.id}
          className="
            flex
            items-center
            justify-between
            py-3
            border-b
            border-gray-100
            dark:border-[#283267]
            last:border-b-0
            hover:bg-gray-50
            dark:hover:bg-[#11183F]
            rounded-xl
            px-2
          "
        >

          <div className="flex items-center gap-4">

            <div
              className="
                w-10
                h-10
                rounded-xl
                bg-yellow-100
                dark:bg-[#11183F]
                flex
                items-center
                justify-center
                text-yellow-600
                dark:text-[#A78BFA]
              "
            >
              ₹
            </div>

            <div>

              <p
                className="
                  font-medium
                  text-gray-800
                  dark:text-[#A78BFA]
                "
              >
                {expense.description}
              </p>

              <p
                className="
                  text-xs
                  text-gray-500
                  dark:text-[#C4B5FD]
                  mt-1
                "
              >
                {expense.category} •{" "}
                {new Date(expense.date).toLocaleDateString("en-IN")}
              </p>

            </div>

          </div>

          <p
            className="
              font-semibold
              text-red-500
              dark:text-[#A78BFA]
            "
          >
            -₹{Number(expense.amount).toLocaleString("en-IN")}
          </p>

        </div>

      ))}

    </div>

  )}

</div>


);
}

export default RecentTransactions;
