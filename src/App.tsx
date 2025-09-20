// src/App.tsx
import { useState, useEffect } from "react";

interface Transaction {
  id: string;
  description: string;
  amount: number;
  date: string; // ISO string
}

export default function App() {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("transactions") || "[]");
    } catch {
      return [];
    }
  });
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  function addTransaction(e: React.FormEvent) {
    e.preventDefault();
    if (!description.trim() || !amount) return;
    setTransactions([
      {
        id: Date.now().toString(),
        description,
        amount: parseFloat(amount),
        date: new Date().toISOString(),
      },
      ...transactions,
    ]);
    setDescription("");
    setAmount("");
  }

  return (
    <main className='max-w-xl mx-auto p-6'>
      <h1 className='text-2xl font-bold mb-4'>💸 Expense Tracker</h1>

      {/* Form */}
      <form onSubmit={addTransaction} className='flex flex-col gap-3 mb-6'>
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder='Description'
          className='border px-3 py-2 rounded'
        />
        <input
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder='Amount'
          type='number'
          step='0.01'
          className='border px-3 py-2 rounded'
        />
        <button className='bg-blue-600 text-white py-2 rounded hover:bg-blue-700'>
          Add Transaction
        </button>
      </form>

      {/* Transactions list */}
      <ul className='space-y-2'>
        {transactions.map((t) => (
          <li
            key={t.id}
            className='flex justify-between bg-slate-100 p-3 rounded'
          >
            <span>{t.description}</span>
            <span className={t.amount < 0 ? "text-red-600" : "text-green-600"}>
              {t.amount < 0 ? "-" : "+"}${Math.abs(t.amount).toFixed(2)}
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}
