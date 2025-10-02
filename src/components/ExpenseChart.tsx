// src/components/ExpenseChart.tsx
import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { type Expense } from "./types/Expense";

const COLORS = ["#f87171", "#60a5fa", "#34d399", "#fbbf24", "#a78bfa"];

interface ChartProps {
  expenses: Expense[];
}

const ExpenseChart: React.FC<ChartProps> = ({ expenses }) => {
  // ...existing code...
  const data = expenses.reduce<Record<string, number>>((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + Math.abs(e.amount);
    return acc;
  }, {});
  // ...existing code...

  const chartData = Object.entries(data).map(([category, value]) => ({
    name: category,
    value,
  }));

  // ...existing code...
  return (
    <div className='w-full h-64 flex justify-center items-center'>
      {chartData.length === 0 ? (
        <span className='text-gray-400'>No expense data to display</span>
      ) : (
        <ResponsiveContainer width='100%' height='100%'>
          <PieChart>
            <Pie
              data={chartData}
              dataKey='value'
              nameKey='name'
              outerRadius={100}
              fill='#8884d8'
              label
            >
              {chartData.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
  // ...existing code...
};

export default ExpenseChart;
