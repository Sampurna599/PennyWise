import CategoryChart from "../components/charts/CategoryChart";
import MonthlyChart from "../components/charts/MonthlyChart";
import SpendingChart from "../components/charts/SpendingChart";

import { useExpenses } from "../context/ExpenseContext";

function Reports() {
const {
expenses = [],
income = [],
} = useExpenses();

// ================= TOTAL EXPENSES =================

const totalExpenses = expenses.reduce(
(sum, expense) => sum + Number(expense.amount || 0),
0
);

// ================= TOTAL INCOME =================

const totalIncome = income.reduce(
(sum, item) => sum + Number(item.amount || 0),
0
);

// ================= AVERAGE MONTHLY =================

const monthsWithExpenses = new Set(
expenses.map((expense) => {
const date = new Date(expense.date);


  return `${date.getFullYear()}-${date.getMonth()}`;
})


);

const averageMonthly =
monthsWithExpenses.size > 0
? totalExpenses / monthsWithExpenses.size
: 0;

// ================= HIGHEST CATEGORY =================

const categoryTotals = expenses.reduce(
(categories, expense) => {
const category = expense.category || "Other";


  categories[category] =
    (categories[category] || 0) +
    Number(expense.amount || 0);

  return categories;
},
{}


);

const highestCategory =
Object.keys(categoryTotals).length > 0
? Object.keys(categoryTotals).reduce(
(highest, category) =>
categoryTotals[category] >
categoryTotals[highest]
? category
: highest
)
: "N/A";

// ================= SAVINGS RATE =================

const savingsRate =
totalIncome > 0
? ((totalIncome - totalExpenses) / totalIncome) * 100
: 0;

// ================= FORMAT CURRENCY =================

const formatAmount = (amount) =>
`₹${Number(amount).toLocaleString("en-IN", {
      maximumFractionDigits: 0,
    })}`;

return ( <main className="p-6">


  {/* ================= PAGE HEADER ================= */}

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
      Reports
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
      Analyze your spending and understand your financial habits.
    </p>

  </div>


  {/* ================= SUMMARY CARDS ================= */}

  <div
    className="
      grid
      grid-cols-1
      gap-6
      sm:grid-cols-2
      xl:grid-cols-4
    "
  >

    {/* Total Expenses */}

    <div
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

      <p
        className="
          text-sm
          text-gray-500
          dark:text-[#A78BFA]
        "
      >
        Total Expenses
      </p>

      <h2
        className="
          mt-2
          text-2xl
          font-bold

          text-gray-800
          dark:text-[#A78BFA]
        "
      >
        {formatAmount(totalExpenses)}
      </h2>

    </div>


    {/* Average Monthly */}

    <div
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

      <p
        className="
          text-sm
          text-gray-500
          dark:text-[#A78BFA]
        "
      >
        Average Monthly
      </p>

      <h2
        className="
          mt-2
          text-2xl
          font-bold

          text-gray-800
          dark:text-[#A78BFA]
        "
      >
        {formatAmount(averageMonthly)}
      </h2>

    </div>


    {/* Highest Category */}

    <div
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

      <p
        className="
          text-sm
          text-gray-500
          dark:text-[#A78BFA]
        "
      >
        Highest Category
      </p>

      <h2
        className="
          mt-2
          text-2xl
          font-bold

          text-gray-800
          dark:text-[#A78BFA]
        "
      >
        {highestCategory}
      </h2>

    </div>


    {/* Savings Rate */}

    <div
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

      <p
        className="
          text-sm
          text-gray-500
          dark:text-[#A78BFA]
        "
      >
        Savings Rate
      </p>

      <h2
        className="
          mt-2
          text-2xl
          font-bold

          text-green-600
          dark:text-[#A78BFA]
        "
      >
        {savingsRate.toFixed(1)}%
      </h2>

    </div>

  </div>


  {/* ================= MAIN CHARTS ================= */}

  <div
    className="
      grid
      grid-cols-1
      gap-8
      mt-8
      xl:grid-cols-2
    "
  >

    {/* Expense Distribution */}

    <CategoryChart />


    {/* Monthly Spending */}

    <MonthlyChart />

  </div>


  {/* ================= SPENDING ANALYSIS ================= */}

  <div className="mt-10">

    <SpendingChart />

  </div>

</main>


);
}

export default Reports;
