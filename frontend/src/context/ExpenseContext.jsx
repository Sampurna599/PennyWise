import { createContext, useContext, useState } from "react";
import { expenses as initialExpenses } from "../data/expenses";

const ExpenseContext = createContext();

export function ExpenseProvider({ children }) {
  const [expenses, setExpenses] = useState(initialExpenses);

  const addExpense = (expense) => {
    setExpenses((currentExpenses) => [
      ...currentExpenses,
      {
        ...expense,
        id: Date.now(),
      },
    ]);
  };

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        addExpense,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpenses() {
  return useContext(ExpenseContext);
}