import React, { useState } from "react";
import { type Expense } from "./ExpenseForm";

interface ExpenseListProps {
  expenses: Expense[];
}

export default function ExpenseList({ expenses }: ExpenseListProps) {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Food", "Transport", "Entertainment", "Other"];

  const filtered =
    filter === "All" ? expenses : expenses.filter((e) => e.category === filter);

  return (
    <div className='bg-white dark:bg-gray-900 p-4 rounded-xl shadow-md space-y-4'>
      <div className='flex justify-between items-center'>
        <h2 className='text-lg font-semibold text-gray-800 dark:text-white'>
          Expenses
        </h2>
        <select
          title='Filter by category'
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className='border rounded-md px-2 py-1 text-sm'
        >
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      <ul className='space-y-2'>
        {filtered.length === 0 && (
          <li className='text-sm text-gray-500 dark:text-gray-400'>
            No expenses found.
          </li>
        )}

        {filtered.map((exp) => (
          <li
            key={exp.id}
            className='flex justify-between text-sm border-b last:border-none pb-1'
          >
            <span>
              {exp.description} - {exp.category} ({exp.date})
            </span>
            <span className='font-medium'>${exp.amount.toFixed(2)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
