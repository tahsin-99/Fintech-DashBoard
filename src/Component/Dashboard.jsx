import React from "react";
import { FaArrowDown, FaArrowUp } from "react-icons/fa";
import { IoWalletOutline } from "react-icons/io5";

import { mockData } from "../Data/data";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const monthlyData = {};

  mockData.forEach((item) => {
    const month = new Date(item.date).toLocaleString("default", {
      month: "short",
    });

    if (!monthlyData[month]) {
      monthlyData[month] = { month, income: 0, expense: 0 };
    }

    if (item.type === "income") {
      monthlyData[month].income += item.amount;
    } else {
      monthlyData[month].expense += item.amount;
    }
  });

  const chartData = Object.values(monthlyData);

  return (
    <div className="p-6 md:p-10 mt-3 bg-white text-black dark:bg-gray-950 dark:text-white min-h-screen">

     
      <div className="flex flex-col xl:flex-row gap-6">

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6 flex-1">

          
          <div className="card w-full bg-white dark:bg-gray-900 text-black dark:text-white shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="card-body space-y-5">

              <div className="flex justify-between">
                <IoWalletOutline className="text-3xl" />
                <span className="text-xl font-bold">Balance</span>
              </div>

              <p className="text-2xl font-semibold">
                <span className="text-gray-400 dark:text-gray-400">$ </span>
                592.323
              </p>

              <div className="flex justify-between">
                <p className="text-gray-500 dark:text-gray-400">
                  Increase than last week
                </p>
                <div className="text-green-500 flex items-center gap-1">
                  <FaArrowUp /> 3.5%
                </div>
              </div>

            </div>
          </div>

          
          <div className="card w-full bg-white dark:bg-gray-900 text-black dark:text-white shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="card-body space-y-5">

              <div className="flex justify-between">
                <IoWalletOutline className="text-3xl" />
                <span className="text-xl font-bold">Income</span>
              </div>

              <p className="text-2xl font-semibold">$ 149.323</p>

              <div className="flex justify-between">
                <p className="text-gray-500 dark:text-gray-400">
                  Decrease than last week
                </p>
                <div className="text-red-500 flex items-center gap-1">
                  <FaArrowDown /> 3.5%
                </div>
              </div>

            </div>
          </div>


          <div className="card w-full bg-white dark:bg-gray-900 text-black dark:text-white shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="card-body space-y-5">

              <div className="flex justify-between">
                <IoWalletOutline className="text-3xl" />
                <span className="text-xl font-bold">Savings</span>
              </div>

              <p className="text-2xl font-semibold">$ 79.323</p>

              <div className="flex justify-between">
                <p className="text-gray-500 dark:text-gray-400">
                  Decrease than last week
                </p>
                <div className="text-red-500 flex items-center gap-1">
                  <FaArrowDown /> 3.5%
                </div>
              </div>

            </div>
          </div>

        
          <div className="card w-full bg-white dark:bg-gray-900 text-black dark:text-white shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="card-body space-y-5">

              <div className="flex justify-between">
                <IoWalletOutline className="text-3xl" />
                <span className="text-xl font-bold">Expenses</span>
              </div>

              <p className="text-2xl font-semibold">$ 198.560</p>

              <div className="flex justify-between">
                <p className="text-gray-500 dark:text-gray-400">
                  Increase than last week
                </p>
                <div className="text-green-500 flex items-center gap-1">
                  <FaArrowUp /> 3.5%
                </div>
              </div>

            </div>
          </div>

        </div>

  
        <div className="w-full xl:w-[350px]">

        
          <div className="bg-white dark:bg-gray-900 text-black dark:text-white p-5 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">

            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">My Cards</h2>
              <span className="text-2xl cursor-pointer">+</span>
            </div>

            <div className="mt-4 bg-gradient-to-r from-purple-600 to-blue-500 text-white p-5 rounded-xl h-52">

              <div className="flex justify-between">
                <h3 className="font-semibold">Paylix</h3>
                <p>VISA</p>
              </div>

              <div className="mt-6 tracking-widest text-lg">
                **** **** **** 2579
              </div>

              <div className="flex justify-between mt-6 text-sm">
                <div>
                  <p className="opacity-70">Card Holder</p>
                  <p>Tahsin Sikder</p>
                </div>
                <div>
                  <p className="opacity-70">Expire</p>
                  <p>12/30</p>
                </div>
              </div>

            </div>

            <div className="flex gap-4 mt-6">
              <button className="flex-1 bg-green-600 py-2 rounded-lg">
                Top Up
              </button>
              <button className="flex-1 bg-red-600 py-2 rounded-lg">
                Transfer
              </button>
            </div>

          </div>

          {/* CHART */}
          <div className="mt-6 bg-white dark:bg-gray-900 text-black dark:text-white p-5 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">

            <h2 className="text-xl font-bold mb-4">
              Income vs Expenses
            </h2>

            <div className="w-full h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />

                  <Line
                    type="monotone"
                    dataKey="income"
                    stroke="#22c55e"
                    strokeWidth={3}
                  />

                  <Line
                    type="monotone"
                    dataKey="expense"
                    stroke="#ef4444"
                    strokeWidth={3}
                  />

                </LineChart>
              </ResponsiveContainer>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Dashboard;