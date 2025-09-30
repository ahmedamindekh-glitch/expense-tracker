import React, { useState } from "react";

export type Expense = {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: string;
};

interface ExpenseFormProps {
  onAdd: (expense: Expense) => void;
}

export default function ExpenseForm({ onAdd }: ExpenseFormProps) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Other");
  const [date, setDate] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!description || !amount || !date) return;

    const newExpense: Expense = {
      id: crypto.randomUUID(),
      description,
      amount: parseFloat(amount),
      category,
      date,
    };

    onAdd(newExpense);

    // reset form
    setDescription("");
    setAmount("");
    setCategory("Other");
    setDate("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className='bg-white dark:bg-gray-900 p-4 rounded-xl shadow-md space-y-4'
    >
      <h2 className='text-lg font-semibold text-gray-800 dark:text-white'>
        Add Expense
      </h2>

      <div>
        <label className='block text-sm mb-1'>Description</label>
        <input
          type='text'
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className='w-full border rounded-md px-3 py-2 text-sm'
          placeholder='e.g. Groceries'
        />
      </div>

      <div>
        <label className='block text-sm mb-1'>Amount ($)</label>
        <input
          type='number'
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className='w-full border rounded-md px-3 py-2 text-sm'
          placeholder='e.g. 20'
        />
      </div>

      <div>
        <label className='block text-sm mb-1'>Category</label>
        <select
          title='Category'
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className='w-full border rounded-md px-3 py-2 text-sm'
        >
          <option>Food</option>
          <option>Transport</option>
          <option>Entertainment</option>
          <option>Other</option>
        </select>
      </div>

      <div>
        <label className='block text-sm mb-1'>Date</label>
        <input
          title='Date'
          type='date'
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className='w-full border rounded-md px-3 py-2 text-sm'
        />
      </div>

      <button
        type='submit'
        className='w-full bg-blue-600 text-white rounded-md py-2 text-sm font-medium hover:bg-blue-700 transition'
      >
        Add Expense
      </button>
    </form>
  );
}
