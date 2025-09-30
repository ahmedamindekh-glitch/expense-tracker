import { useState, useEffect } from "react";
import ExpenseForm, { type Expense } from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  function handleAdd(expense: Expense) {
    setExpenses((prev) => [expense, ...prev]);
  }

  return (
    <div className='min-h-screen bg-gray-100 dark:bg-gray-800 p-6'>
      <div className='max-w-md mx-auto space-y-6'>
        <ExpenseForm onAdd={handleAdd} />
        <ExpenseList expenses={expenses} />
      </div>
    </div>
  );
}
