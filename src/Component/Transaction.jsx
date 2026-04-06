import React, { useState } from "react";
import { mockData } from "../Data/data";

const Transaction = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("latest");

  const customData = mockData
    .filter((item) => {
      const matchesSearch = item.category
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchFilter =
        filter === "all" || filter === ""
          ? true
          : item.type === filter;

      return matchesSearch && matchFilter;
    })
    .sort((a, b) => {
      if (sort === "latest") {
        return new Date(b.date) - new Date(a.date);
      } else if (sort === "oldest") {
        return new Date(a.date) - new Date(b.date);
      }
      return 0;
    });

  return (
    <div className="p-4 md:p-6 bg-white text-black dark:bg-gray-950 dark:text-white min-h-screen">

      <p className="text-3xl m-4 font-semibold">
        Transaction History
      </p>

     
      <div className="flex flex-col md:flex-row justify-end gap-4 m-4">

        <input
          type="text"
          placeholder="Search by category..."
          className="border px-3 py-2 rounded-md bg-white dark:bg-gray-900 dark:border-gray-700 dark:text-white"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border px-3 py-2 rounded-md bg-white dark:bg-gray-900 dark:border-gray-700 dark:text-white"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          className="border px-3 py-2 rounded-md bg-white dark:bg-gray-900 dark:border-gray-700 dark:text-white"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="latest">Latest</option>
          <option value="oldest">Oldest</option>
        </select>

      </div>

 
      <div className="overflow-x-auto">
        <table className="w-full text-left">

          <thead>
            <tr className="text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700">
              <th className="py-2">Date</th>
              <th>Category</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Description</th>
            </tr>
          </thead>

          <tbody>
            {customData.map((item) => (
              <tr
                key={item.id}
                className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900"
              >

                <td className="py-2">{item.date}</td>

                <td>{item.category}</td>

                <td>
                  <span
                    className={`px-2 py-1 rounded text-sm ${
                      item.type === "income"
                        ? "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300"
                        : "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300"
                    }`}
                  >
                    {item.type}
                  </span>
                </td>

                <td
                  className={
                    item.type === "income"
                      ? "text-green-600 dark:text-green-400 font-semibold"
                      : "text-red-500 dark:text-red-400 font-semibold"
                  }
                >
                  ${item.amount}
                </td>

                <td className="text-gray-700 dark:text-gray-300">
                  {item.description}
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
};

export default Transaction;