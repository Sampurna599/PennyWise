function ExpenseTable() {
  const expenses = [
    {
      id: 1,
      title: "Groceries",
      category: "Food",
      amount: 1200,
      date: "30 Jul 2026",
    },
    {
      id: 2,
      title: "Electricity Bill",
      category: "Utilities",
      amount: 1850,
      date: "29 Jul 2026",
    },
    {
      id: 3,
      title: "Movie",
      category: "Entertainment",
      amount: 450,
      date: "28 Jul 2026",
    },
  ];

  return (
    <div className="bg-white shadow-lg rounded-xl p-6">

      <h2 className="text-xl font-bold mb-4">
        Expense History
      </h2>

      <table className="w-full border-collapse">

        <thead>
          <tr className="bg-gray-100">
            <th className="p-3 text-left">Title</th>
            <th className="p-3 text-left">Category</th>
            <th className="p-3 text-left">Amount</th>
            <th className="p-3 text-left">Date</th>
          </tr>
        </thead>

        <tbody>

          {expenses.map((expense) => (

            <tr
              key={expense.id}
              className="border-b hover:bg-gray-50"
            >
              <td className="p-3">{expense.title}</td>

              <td className="p-3">
                {expense.category}
              </td>

              <td className="p-3 text-red-600 font-semibold">
                ₹ {expense.amount}
              </td>

              <td className="p-3">{expense.date}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default ExpenseTable;