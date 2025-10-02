import React from "react";
import { type Expense } from "./types/Expense";

interface SummaryProps {
  expenses: Expense[];
}

const Summary: React.FC<SummaryProps> = ({ expenses }) => {
  // Use the same logic as ExpenseList for consistency
  const income = expenses
    .filter((e: Expense) => e.amount > 0)
    .reduce((acc: number, e: Expense) => acc + e.amount, 0);

  // Calculate expense (negative amounts, convert to positive for display)
  const expense = expenses
    .filter((e: Expense) => e.amount < 0)
    .reduce((acc: number, e: Expense) => acc + Math.abs(e.amount), 0);

  const balance = income - expense;

  return (
    <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 my-6'>
      <div className='bg-green-100 p-4 rounded-lg shadow flex flex-col items-center'>
        <h3 className='text-green-700 font-semibold'>Income</h3>
        <p className='text-2xl font-bold'>${income.toFixed(2)}</p>
      </div>
      <div className='bg-red-100 p-4 rounded-lg shadow flex flex-col items-center'>
        <h3 className='text-red-700 font-semibold'>Expenses</h3>
        <p className='text-2xl font-bold'>${Math.abs(expense).toFixed(2)}</p>
      </div>
      <div className='bg-blue-100 p-4 rounded-lg shadow flex flex-col items-center'>
        <h3 className='text-blue-700 font-semibold'>Balance</h3>
        <p className='text-2xl font-bold'>${balance.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default Summary;
