import React, { useState } from "react";
import { type Expense } from "./types/Expense";

interface ExpenseFormProps {
  onAddExpense: (expense: Expense) => void;
}

export default function ExpenseForm({ onAddExpense }: ExpenseFormProps) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Other");
  const [date, setDate] = useState("");
  const [type, setType] = useState<"Income" | "Expense">("Expense");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!description || !amount || !date) return;

    let parsedAmount = Math.abs(parseFloat(amount));
    if (type === "Expense") {
      parsedAmount = -parsedAmount;
    }

    const newExpense: Expense = {
      id: crypto.randomUUID(),
      title: description, // Use description as title or adjust as needed
      description,
      amount: parsedAmount,
      type,
      category,
      date,
    };

    onAddExpense(newExpense);

    // reset form
    setDescription("");
    setAmount("");
    setCategory("Other");
    setDate("");
    setType("Expense");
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
        <label className='block text-sm mb-1'>Type</label>
        <select
          title='Type'
          value={type}
          onChange={(e) => setType(e.target.value as "Income" | "Expense")}
          className='w-full border rounded-md px-3 py-2 text-sm'
        >
          <option value='Expense'>Expense</option>
          <option value='Income'>Income</option>
        </select>
      </div>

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
