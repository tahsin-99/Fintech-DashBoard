import React, { useMemo, useState } from "react";
import { mockData } from "../Data/data";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const Insights = () => {
  const [view, setView] = useState("month");

  const income = mockData.filter((item) => item.type === "income");
  const expense = mockData.filter((item) => item.type === "expense");

  const totalIncome = income.reduce((sum, i) => sum + i.amount, 0);
  const totalExpense = expense.reduce((sum, i) => sum + i.amount, 0);
  const balance = totalIncome - totalExpense;

  const pieData = useMemo(() => {
    const map = {};

    expense.forEach((item) => {
      map[item.category] = (map[item.category] || 0) + item.amount;
    });

    return Object.keys(map).map((key) => ({
      name: key,
      value: map[key],
    }));
  }, [expense]);

  const COLORS = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#A855F7",
    "#FF6384",
  ];

  const highestCategory = pieData.reduce(
    (max, item) => (item.value > max.value ? item : max),
    pieData[0] || { name: "N/A", value: 0 }
  );

  const monthlyData = useMemo(() => {
    const map = {};

    mockData.forEach((item) => {
      const month = item.date.slice(0, 7);

      if (!map[month]) {
        map[month] = { month, income: 0, expense: 0 };
      }

      if (item.type === "income") {
        map[month].income += item.amount;
      } else {
        map[month].expense += item.amount;
      }
    });

    return Object.values(map);
  }, []);

  const lastTwoMonths = monthlyData.slice(-2);
  const current = lastTwoMonths[1] || { expense: 0 };
  const previous = lastTwoMonths[0] || { expense: 0 };

  const diff = current.expense - previous.expense;

  const percent = previous.expense
    ? ((diff / previous.expense) * 100).toFixed(1)
    : 0;

  let observation = "";

  if (diff > 0) {
    observation = `Expenses increased by ${percent}% compared to last month. Try reducing ${highestCategory.name}.`;
  } else {
    observation = `Good job! Expenses reduced by ${Math.abs(
      percent
    )}% compared to last month.`;
  }

  return (
    <div className="p-6 space-y-10 bg-white text-black dark:bg-gray-950 dark:text-white min-h-screen">

    
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div className="p-4 bg-green-100 dark:bg-green-900/40 rounded-xl">
          <h2 className="text-sm text-gray-600 dark:text-gray-300">
            Total Income
          </h2>
          <h1 className="text-2xl font-bold">${totalIncome}</h1>
        </div>

        <div className="p-4 bg-red-100 dark:bg-red-900/40 rounded-xl">
          <h2 className="text-sm text-gray-600 dark:text-gray-300">
            Total Expense
          </h2>
          <h1 className="text-2xl font-bold">${totalExpense}</h1>
        </div>

        <div className="p-4 bg-blue-100 dark:bg-blue-900/40 rounded-xl">
          <h2 className="text-sm text-gray-600 dark:text-gray-300">
            Balance
          </h2>
          <h1 className="text-2xl font-bold">${balance}</h1>
        </div>

      </div>

      
      <div className="h-[400px] bg-white dark:bg-gray-900 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800">

        <h2 className="text-xl font-bold mb-4">
          Expense Breakdown (Category)
        </h2>

        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              outerRadius={150}
              label
            >
              {pieData.map((_, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      
      <div className="h-[400px] bg-white dark:bg-gray-900 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800">

        <h2 className="text-xl font-bold mb-4">
          Monthly Income vs Expense
        </h2>

        <ResponsiveContainer>
          <BarChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="income" fill="#00C49F" />
            <Bar dataKey="expense" fill="#FF8042" />
          </BarChart>
        </ResponsiveContainer>

      </div>

      
      <div className="p-4 bg-gray-100 dark:bg-gray-900 rounded-xl space-y-2 border border-gray-200 dark:border-gray-800">

        <h2 className="font-bold text-lg">Insights</h2>

        <p className="text-gray-700 dark:text-gray-300">
          🔥 Highest Spending Category:{" "}
          <b>{highestCategory.name}</b> (${highestCategory.value})
        </p>

        <p className="text-gray-700 dark:text-gray-300">
          📊 Monthly Comparison:{" "}
          {diff > 0 ? "Increased" : "Decreased"} by {Math.abs(percent)}%
        </p>

        <p className="text-gray-700 dark:text-gray-300">
          💡 {observation}
        </p>

      </div>

    </div>
  );
};

export default Insights;