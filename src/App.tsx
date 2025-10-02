import React, { useState, useEffect } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Summary from "./components/Summary";
import ExpenseChart from "./components/ExpenseChart";
import { type Expense } from "./components/types/Expense";

const App: React.FC = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [sortOption, setSortOption] = useState("Newest");

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("expenses");
    if (saved) {
      setExpenses(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const exportToCSV = () => {
    if (filteredExpenses.length === 0) {
      alert("No expenses to export!");
      return;
    }

    const headers = ["Title", "Amount", "Category", "Date"];
    const rows = filteredExpenses.map((exp) => [
      exp.title,
      exp.amount,
      exp.category,
      exp.date,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "expenses.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const addExpense = (expense: Expense) => {
    setExpenses([...expenses, expense]);
  };

  const removeExpense = (id: string) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  // Filtering + Sorting logic
  const filteredExpenses = expenses
    .filter((exp) => {
      const matchesCategory =
        categoryFilter === "All" || exp.category === categoryFilter;
      const matchesSearch = exp.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const expDate = new Date(exp.date);
      const isAfterStart = !startDate || expDate >= new Date(startDate);
      const isBeforeEnd = !endDate || expDate <= new Date(endDate);

      return matchesCategory && matchesSearch && isAfterStart && isBeforeEnd;
    })
    .sort((a, b) => {
      if (sortOption === "Newest")
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (sortOption === "Oldest")
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      if (sortOption === "Highest") return b.amount - a.amount;
      if (sortOption === "Lowest") return a.amount - b.amount;
      return 0;
    });

  return (
    <div className='container mx-auto p-6'>
      <h1 className='text-3xl font-bold mb-6'>Expense Tracker</h1>

      {/* Form */}
      <ExpenseForm onAddExpense={addExpense} />

      {/* Summary & Chart */}
      <Summary expenses={filteredExpenses} />
      <ExpenseChart expenses={filteredExpenses} />

      {/* Filters & Sorting */}
      <div className='flex flex-wrap gap-4 mb-4'>
        {/* Category Filter */}
        <select
          title='Category'
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className='border p-2 rounded'
        >
          <option value='All'>All Categories</option>
          <option value='Food'>Food</option>
          <option value='Transport'>Transport</option>
          <option value='Shopping'>Shopping</option>
          <option value='Other'>Other</option>
        </select>

        {/* Search Bar */}
        <input
          type='text'
          placeholder='Search...'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className='border p-2 rounded flex-1'
        />

        {/* Start Date */}
        <input
          title='Start Date'
          type='date'
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className='border p-2 rounded'
        />

        {/* End Date */}
        <input
          title='End Date'
          type='date'
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          className='border p-2 rounded'
        />

        {/* Sorting */}
        <select
          title='Starting'
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className='border p-2 rounded'
        >
          <option value='Newest'>Newest First</option>
          <option value='Oldest'>Oldest First</option>
          <option value='Highest'>Highest Amount</option>
          <option value='Lowest'>Lowest Amount</option>
        </select>
      </div>

      <button
        onClick={exportToCSV}
        className='bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600'
      >
        Export to CSV
      </button>

      {/* List */}
      <ExpenseList
        expenses={filteredExpenses}
        onRemoveExpense={removeExpense}
      />
    </div>
  );
};

export default App;
