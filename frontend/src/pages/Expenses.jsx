import ExpenseForm from "../components/expenses/ExpenseForm";
import ExpenseTable from "../components/expenses/ExpenseTable";

function Expenses() {
return ( <main className="p-6">


  {/* Page Header */}

  <div className="mb-8 text-center">

    <h1
      className="
        text-3xl
        font-bold
        text-gray-800
        dark:text-[#A78BFA]
        transition-colors
        duration-300
      "
    >
      Expenses
    </h1>

    <p
      className="
        mt-2
        text-gray-500
        dark:text-[#C4B5FD]
        transition-colors
        duration-300
      "
    >
      Track and manage your daily expenses.
    </p>

  </div>


  {/* Add Expense */}

  <div className="mb-6">
    <ExpenseForm />
  </div>


  {/* Expense History */}

  <ExpenseTable />

</main>


);
}

export default Expenses;
