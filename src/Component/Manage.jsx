import React, { useEffect, useState } from "react";
import { mockData } from "../Data/data";
import { useAuth } from "../Auth/AuthProvider";
import Swal from "sweetalert2";

const Manage = () => {
  const { role } = useAuth();

  const [data, setData] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : mockData;
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("latest");

  // ADD FORM
  const [form, setForm] = useState({
    category: "",
    amount: "",
    type: "income",
    description: "",
  });

  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);

 
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(data));
  }, [data]);

  const handleAdd = () => {
    if (!form.category || !form.amount) return;

    const newTransaction = {
      id: Date.now(),
      date: new Date().toISOString().split("T")[0],
      category: form.category,
      amount: Number(form.amount),
      type: form.type,
      description: form.description,
    };

    setData([newTransaction, ...data]);

    setForm({
      category: "",
      amount: "",
      type: "income",
      description: "",
    });
  };

 
  const handleEdit = (item) => {
    setEditData(item);
    setIsModalOpen(true);
  };

 
  const handleEditChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value,
    });
  };

 
  const handleSaveEdit = () => {
    const updated = data.map((t) =>
      t.id === editData.id ? editData : t
    );

    setData(updated);
    setIsModalOpen(false);
    setEditData(null);
  };

  
  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        const updated = data.filter((t) => t.id !== id);
        setData(updated);

        Swal.fire({
          title: "Deleted!",
          text: "Transaction deleted.",
          icon: "success",
        });
      }
    });
  };

  
  const customData = data
    .filter((item) => {
      const matchSearch = item.category
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchFilter =
        filter === "all" ? true : item.type === filter;

      return matchSearch && matchFilter;
    })
    .sort((a, b) => {
      if (sort === "latest") {
        return new Date(b.date) - new Date(a.date);
      } else {
        return new Date(a.date) - new Date(b.date);
      }
    });

  return (
    <div>
      <p className="text-3xl m-4 font-semibold">
        Transaction History
      </p>

     
      {role === "admin" && (
        <div className="flex gap-2 m-4">
          <input
            placeholder="Category"
            className="border p-2"
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value })
            }
          />

          <input
            placeholder="Amount"
            className="border p-2"
            value={form.amount}
            onChange={(e) =>
              setForm({ ...form, amount: e.target.value })
            }
          />

          <select
            className="border p-2"
            value={form.type}
            onChange={(e) =>
              setForm({ ...form, type: e.target.value })
            }
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <input
            placeholder="Description"
            className="border p-2"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />

          <button
            onClick={handleAdd}
            className="bg-green-500 text-white font-bold px-4 rounded cursor-pointer"
          >
            Add
          </button>
        </div>
      )}

     
      <div className="flex justify-end gap-4 m-4">
        <input
          type="text"
          placeholder="Search..."
          className="border px-3 py-2 rounded-md"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border px-3 py-2 rounded-md"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          className="border px-3 py-2 rounded-md"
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
            <tr className="text-gray-500 border-b">
              <th className="py-2">Date</th>
              <th>Category</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {customData.map((item) => (
              <tr key={item.id} className="border-b hover:bg-gray-50">
                <td className="py-2">{item.date}</td>
                <td>{item.category}</td>

                <td>
                  <span
                    className={`px-2 py-1 rounded text-sm ${
                      item.type === "income"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {item.type}
                  </span>
                </td>

                <td
                  className={
                    item.type === "income"
                      ? "text-green-600 font-semibold"
                      : "text-red-500 font-semibold"
                  }
                >
                  ${item.amount}
                </td>

                <td>{item.description}</td>

                <td className="flex gap-2 mt-1">
                  <button
                    onClick={() => handleEdit(item)}
                    className="px-2 cursor-pointer py-1 bg-blue-500 text-white rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(item.id)}
                    className="px-2 cursor-pointer py-1 bg-red-500 text-white rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      
      {isModalOpen && editData && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-[400px]">
            <h2 className="text-xl font-semibold mb-4">
              Edit Transaction
            </h2>

            <input
              name="category"
              value={editData.category}
              onChange={handleEditChange}
              className="border p-2 w-full mb-2"
              placeholder="Category"
            />

            <input
              name="amount"
              value={editData.amount}
              onChange={handleEditChange}
              className="border p-2 w-full mb-2"
              placeholder="Amount"
            />

            <select
              name="type"
              value={editData.type}
              onChange={handleEditChange}
              className="border p-2 w-full mb-2"
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>

            <input
              name="description"
              value={editData.description}
              onChange={handleEditChange}
              className="border p-2 w-full mb-2"
              placeholder="Description"
            />

            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-3 py-1 bg-gray-400 text-white rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleSaveEdit}
                className="px-3 py-1 bg-green-500 text-white rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Manage;