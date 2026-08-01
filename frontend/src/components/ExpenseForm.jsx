import { useState } from "react";

function ExpenseForm() {

  const [expense, setExpense] = useState({
    title: "",
    category: "",
    amount: "",
    date: "",
  });

  const handleChange = (e) => {
    setExpense({
      ...expense,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(expense);

    alert("Expense Added Successfully!");

    setExpense({
      title: "",
      category: "",
      amount: "",
      date: "",
    });
  };

  return (

    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-lg rounded-xl p-6 space-y-4"
    >

      <h2 className="text-xl font-bold">
        Add Expense
      </h2>

      <input
        type="text"
        name="title"
        placeholder="Expense Title"
        value={expense.title}
        onChange={handleChange}
        className="w-full border p-3 rounded-lg"
      />

      <select
        name="category"
        value={expense.category}
        onChange={handleChange}
        className="w-full border p-3 rounded-lg"
      >

        <option value="">Select Category</option>

        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Bills</option>
        <option>Entertainment</option>

      </select>

      <input
        type="number"
        name="amount"
        placeholder="Amount"
        value={expense.amount}
        onChange={handleChange}
        className="w-full border p-3 rounded-lg"
      />

      <input
        type="date"
        name="date"
        value={expense.date}
        onChange={handleChange}
        className="w-full border p-3 rounded-lg"
      />

      <button
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
      >
        Add Expense
      </button>

    </form>

  );
}

export default ExpenseForm;