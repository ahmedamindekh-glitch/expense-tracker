// src/components/MonthlyBarChart.tsx
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { type Expense } from "./types/Expense";

interface MonthlyBarChartProps {
  expenses: Expense[];
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const MonthlyBarChart: React.FC<MonthlyBarChartProps> = ({ expenses }) => {
  // Aggregate expenses per month
  const monthlyTotals: Record<number, number> = {};

  expenses.forEach((e) => {
    const date = new Date(e.date);
    const month = date.getMonth(); // 0-11
    const amount = e.amount < 0 ? Math.abs(e.amount) : 0; // only expenses
    monthlyTotals[month] = (monthlyTotals[month] || 0) + amount;
  });

  const data = MONTHS.map((name, i) => ({
    month: name,
    total: monthlyTotals[i] || 0,
  }));

  return (
    <div className='w-full h-72 mt-8'>
      <h2 className='text-xl font-semibold mb-4'>Monthly Expenses</h2>
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray='3 3' />
          <XAxis dataKey='month' />
          <YAxis />
          <Tooltip />
          <Bar dataKey='total' fill='#f87171' radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MonthlyBarChart;
