import { useExpenses } from "../../context/ExpenseContext";

function ExpenseTable() {
const { expenses = [] } = useExpenses();

return (
<div
className="
bg-white
dark:bg-[#182152]


    rounded-2xl

    shadow-md
    dark:shadow-[0_4px_20px_rgba(0,0,0,0.15)]

    overflow-hidden

    border
    border-gray-100
    dark:border-[#283267]

    transition-colors
    duration-300
  "
>

  {/* Header */}

  <div
    className="
      p-6

      border-b
      border-gray-200
      dark:border-[#283267]
    "
  >

    <h2
      className="
        text-xl
        font-bold

        text-gray-800
        dark:text-[#A78BFA]

        transition-colors
        duration-300
      "
    >
      Expense History
    </h2>

    <p
      className="
        text-sm
        text-gray-500
        dark:text-[#C4B5FD]

        mt-1
      "
    >
      View and manage your recent expenses.
    </p>

  </div>


  {/* Table */}

  {expenses.length === 0 ? (

    <div className="py-12 text-center">

      <p
        className="
          text-gray-500
          dark:text-[#A78BFA]
        "
      >
        No expenses yet.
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

    <div className="overflow-x-auto">

      <table className="w-full">

        <thead>

          <tr
            className="
              bg-gray-50
              dark:bg-[#11183F]

              text-gray-600
              dark:text-[#A78BFA]

              text-sm

              transition-colors
              duration-300
            "
          >

            <th className="px-6 py-4 text-left font-semibold">
              Title
            </th>

            <th className="px-6 py-4 text-left font-semibold">
              Category
            </th>

            <th className="px-6 py-4 text-left font-semibold">
              Amount
            </th>

            <th className="px-6 py-4 text-left font-semibold">
              Date
            </th>

          </tr>

        </thead>


        <tbody>

          {expenses.map((expense) => (

            <tr
              key={expense.id}
              className="
                border-t
                border-gray-100
                dark:border-[#283267]

                hover:bg-gray-50
                dark:hover:bg-[#11183F]

                transition-colors
                duration-200
              "
            >

              <td
                className="
                  px-6
                  py-4

                  text-gray-800
                  dark:text-[#A78BFA]

                  font-medium
                "
              >
                {expense.description}
              </td>


              <td className="px-6 py-4">

                <span
                  className="
                    px-3
                    py-1
                    rounded-full

                    bg-blue-100
                    dark:bg-[#11183F]

                    text-blue-700
                    dark:text-[#A78BFA]

                    text-sm
                  "
                >
                  {expense.category}
                </span>

              </td>


              <td
                className="
                  px-6
                  py-4

                  text-red-600
                  dark:text-[#A78BFA]

                  font-semibold
                "
              >
                ₹ {Number(expense.amount).toLocaleString("en-IN")}
              </td>


              <td
                className="
                  px-6
                  py-4

                  text-gray-500
                  dark:text-[#C4B5FD]
                "
              >
                {new Date(expense.date).toLocaleDateString("en-IN")}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  )}

</div>


);
}

export default ExpenseTable;
