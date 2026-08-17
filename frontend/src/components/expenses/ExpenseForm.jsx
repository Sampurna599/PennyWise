import { useState } from "react";
import { Plus } from "lucide-react";

function ExpenseForm({ onAddExpense }) {
const [formData, setFormData] = useState({
description: "",
amount: "",
category: "",
date: "",
});

const handleChange = (e) => {
const { name, value } = e.target;


setFormData((prev) => ({
  ...prev,
  [name]: value,
}));


};

const handleSubmit = (e) => {
e.preventDefault();


if (
  !formData.description ||
  !formData.amount ||
  !formData.category ||
  !formData.date
) {
  return;
}

if (onAddExpense) {
  onAddExpense(formData);
}

setFormData({
  description: "",
  amount: "",
  category: "",
  date: "",
});


};

return ( <div
   className="
     bg-white
     dark:bg-[#182152]
     rounded-2xl
     shadow-sm
     dark:shadow-[0_4px_20px_rgba(0,0,0,0.15)]
     border
     border-gray-100
     dark:border-[#283267]
     p-6
     transition-colors
     duration-300
   "
 >


  {/* Header */}

  <div className="mb-6">

    <h2
      className="
        text-xl
        font-semibold
        text-gray-800
        dark:text-[#A78BFA]
      "
    >
      Add Expense
    </h2>

    <p
      className="
        text-sm
        text-gray-500
        dark:text-[#C4B5FD]
        mt-1
      "
    >
      Record a new expense
    </p>

  </div>


  {/* Form */}

  <form onSubmit={handleSubmit} className="space-y-5">

    {/* Description */}

    <div>

      <label
        className="
          block
          text-sm
          font-medium
          text-gray-700
          dark:text-[#A78BFA]
          mb-2
        "
      >
        Description
      </label>

      <input
        type="text"
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="e.g. Grocery shopping"
        className="
          w-full
          px-4
          py-3
          rounded-xl
          border
          border-gray-200
          dark:border-[#3B4785]
          bg-white
          dark:bg-[#11183F]
          text-gray-800
          dark:text-[#A78BFA]
          placeholder-gray-400
          dark:placeholder:text-[#7F88B8]
          outline-none
          focus:ring-2
          focus:ring-purple-200
          dark:focus:ring-[#A78BFA]/30
          focus:border-[#5B4CF0]
          dark:focus:border-[#A78BFA]
          transition-colors
          duration-300
        "
      />

    </div>


    {/* Amount */}

    <div>

      <label
        className="
          block
          text-sm
          font-medium
          text-gray-700
          dark:text-[#A78BFA]
          mb-2
        "
      >
        Amount
      </label>

      <input
        type="number"
        name="amount"
        value={formData.amount}
        onChange={handleChange}
        placeholder="₹0.00"
        min="0"
        step="0.01"
        className="
          w-full
          px-4
          py-3
          rounded-xl
          border
          border-gray-200
          dark:border-[#3B4785]
          bg-white
          dark:bg-[#11183F]
          text-gray-800
          dark:text-[#A78BFA]
          placeholder-gray-400
          dark:placeholder:text-[#7F88B8]
          outline-none
          focus:ring-2
          focus:ring-purple-200
          dark:focus:ring-[#A78BFA]/30
          focus:border-[#5B4CF0]
          dark:focus:border-[#A78BFA]
          transition-colors
          duration-300
        "
      />

    </div>


    {/* Category */}

    <div>

      <label
        className="
          block
          text-sm
          font-medium
          text-gray-700
          dark:text-[#A78BFA]
          mb-2
        "
      >
        Category
      </label>

      <select
        name="category"
        value={formData.category}
        onChange={handleChange}
        className="
          w-full
          px-4
          py-3
          rounded-xl
          border
          border-gray-200
          dark:border-[#3B4785]
          bg-white
          dark:bg-[#11183F]
          text-gray-800
          dark:text-[#A78BFA]
          outline-none
          focus:ring-2
          focus:ring-purple-200
          dark:focus:ring-[#A78BFA]/30
          focus:border-[#5B4CF0]
          dark:focus:border-[#A78BFA]
          transition-colors
          duration-300
        "
      >
        <option value="">Select category</option>
        <option value="Food">Food</option>
        <option value="Transport">Transport</option>
        <option value="Shopping">Shopping</option>
        <option value="Bills">Bills</option>
        <option value="Entertainment">Entertainment</option>
        <option value="Other">Other</option>
      </select>

    </div>


    {/* Date */}

    <div>

      <label
        className="
          block
          text-sm
          font-medium
          text-gray-700
          dark:text-[#A78BFA]
          mb-2
        "
      >
        Date
      </label>

      <input
        type="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
        className="
          w-full
          px-4
          py-3
          rounded-xl
          border
          border-gray-200
          dark:border-[#3B4785]
          bg-white
          dark:bg-[#11183F]
          text-gray-800
          dark:text-[#A78BFA]
          outline-none
          focus:ring-2
          focus:ring-purple-200
          dark:focus:ring-[#A78BFA]/30
          focus:border-[#5B4CF0]
          dark:focus:border-[#A78BFA]
          transition-colors
          duration-300
        "
      />

    </div>


    {/* Button */}

    <div className="flex justify-end pt-2">

      <button
        type="submit"
        className="
          flex
          items-center
          gap-2

          px-5
          py-3
          rounded-xl

          bg-[#5B4CF0]
          text-white

          dark:bg-[#A78BFA]
          dark:text-[#11183F]

          hover:bg-[#4B3DE0]
          dark:hover:bg-[#C4B5FD]

          transition-colors
          duration-300

          shadow-sm
          dark:shadow-[0_4px_15px_rgba(167,139,250,0.20)]
        "
      >
        <Plus size={18} />
        Add Expense
      </button>

    </div>

  </form>

</div>


);
}

export default ExpenseForm;
