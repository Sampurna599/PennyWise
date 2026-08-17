import { createContext, useContext, useState } from "react";

const ExpenseContext = createContext();

export function ExpenseProvider({ children }) {
  const [expenses, setExpenses] = useState([
    {
      id: 1,
      description: "Grocery Shopping",
      amount: 2500,
      category: "Food",
      date: "2026-08-11",
    },
    {
      id: 2,
      description: "Uber",
      amount: 420,
      category: "Transport",
      date: "2026-08-10",
    },
    {
      id: 3,
      description: "Electricity Bill",
      amount: 1800,
      category: "Bills",
      date: "2026-08-08",
    },
  ]);

  const [income, setIncome] = useState([
    {
      id: 1,
      amount: 80000,
      date: "2026-08-01",
    },
  ]);

  const addExpense = (expense) => {
    const newExpense = {
      id: Date.now(),
      ...expense,
      amount: Number(expense.amount),
    };

    setExpenses((previous) => [
      newExpense,
      ...previous,
    ]);
  };

  const deleteExpense = (id) => {
    setExpenses((previous) =>
      previous.filter((expense) => expense.id !== id)
    );
  };

  const addIncome = (newIncome) => {
    const incomeEntry = {
      id: Date.now(),
      ...newIncome,
      amount: Number(newIncome.amount),
    };

    setIncome((previous) => [
      incomeEntry,
      ...previous,
    ]);
  };

  const deleteIncome = (id) => {
    setIncome((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        income,
        addExpense,
        deleteExpense,
        addIncome,
        deleteIncome,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpenses() {
  return useContext(ExpenseContext);
}