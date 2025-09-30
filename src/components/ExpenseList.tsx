import React, { useState } from "react";
import { type Expense } from "./ExpenseForm";

interface ExpenseListProps {
  expenses: Expense[];
}

export default function ExpenseList({ expenses }: ExpenseListProps) {
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState(""); // format: "YYYY-MM"

  const categories = ["All", "Food", "Transport", "Entertainment", "Other"];

  const filtered = expenses.filter((e) => {
    const matchCategory =
      categoryFilter === "All" ? true : e.category === categoryFilter;

    const matchDate = dateFilter
      ? e.date.startsWith(dateFilter) // date is "YYYY-MM-DD"
      : true;

    return matchCategory && matchDate;
  });

  return (
    <div className='bg-white dark:bg-gray-900 p-4 rounded-xl shadow-md space-y-4'>
      {/* Filters */}
      <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3'>
        <h2 className='text-lg font-semibold text-gray-800 dark:text-white'>
          Expenses
        </h2>

        <div className='flex gap-2'>
          {/* Category filter */}
          <select
            title='Filter by category'
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className='border rounded-md px-2 py-1 text-sm'
          >
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>

          {/* Date filter */}
          <input
            title='Filter by month'
            type='month'
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className='border rounded-md px-2 py-1 text-sm'
          />
        </div>
      </div>

      {/* List */}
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
