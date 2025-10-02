// src/components/ExpenseList.tsx
import React from "react";
import { type Expense } from "./types/Expense";

interface ExpenseListProps {
  expenses: Expense[];
  onRemoveExpense: (id: string) => void;
}

const ExpenseList: React.FC<ExpenseListProps> = ({
  expenses,
  onRemoveExpense,
}) => {
  return (
    <div className='mt-8'>
      <h2 className='text-xl font-semibold mb-4'>Expenses</h2>

      {expenses.length === 0 ? (
        <p className='text-gray-500'>No expenses found.</p>
      ) : (
        <ul className='space-y-3'>
          {expenses.map((e) => (
            <li
              key={e.id}
              className='flex justify-between items-center p-3 bg-gray-100 rounded shadow'
            >
              <div>
                <p className='font-medium'>{e.description}</p>
                <p className='text-sm text-gray-500'>{e.category}</p>
              </div>
              <div className='flex items-center gap-4'>
                <p
                  className={`font-bold ${
                    e.amount < 0 ? "text-red-600" : "text-green-600"
                  }`}
                >
                  {e.amount < 0 ? "-" : "+"}${Math.abs(e.amount).toFixed(2)}
                </p>
                <button
                  className='text-red-500 hover:text-red-700'
                  onClick={() => onRemoveExpense(e.id)}
                >
                  ✕
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ExpenseList;
