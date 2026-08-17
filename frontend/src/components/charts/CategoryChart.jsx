import {
PieChart,
Pie,
Cell,
Tooltip,
Legend,
ResponsiveContainer,
} from "recharts";

import { useTheme } from "../../context/ThemeContext";
import { useExpenses } from "../../context/ExpenseContext";

function CategoryChart() {
const { darkMode } = useTheme();
const { expenses = [] } = useExpenses();

const data = expenses.reduce((categories, expense) => {
const existing = categories.find(
(item) => item.name === expense.category
);


if (existing) {
  existing.value += Number(expense.amount || 0);
} else {
  categories.push({
    name: expense.category,
    value: Number(expense.amount || 0),
  });
}

return categories;


}, []);

const LIGHT_COLORS = [
"#3B82F6",
"#10B981",
"#F59E0B",
"#EF4444",
"#8B5CF6",
];

const DARK_COLORS = [
"#22D3EE",
"#A78BFA",
"#FACC15",
"#FB7185",
"#C084FC",
];

const COLORS = darkMode ? DARK_COLORS : LIGHT_COLORS;

return ( <div className="bg-white dark:bg-[#182152] p-6 rounded-xl shadow-lg">


  <h2
    className="
      text-xl
      font-bold
      mb-4
      text-gray-800
      dark:text-[#A78BFA]
      transition-colors
      duration-300
    "
  >
    Expense by Category
  </h2>

  <div className="w-full h-[350px]">

    <ResponsiveContainer width="100%" height="100%">

      <PieChart>

        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={90}
          outerRadius={120}
          paddingAngle={2}
          dataKey="value"
        >

          {data.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={COLORS[index % COLORS.length]}
            />
          ))}

        </Pie>

        <Tooltip />

        <Legend
          wrapperStyle={{
            color: darkMode ? "#D9DCFF" : "#374151",
          }}
        />

      </PieChart>

    </ResponsiveContainer>

  </div>

</div>


);
}

export default CategoryChart;
