import React from "react";
import { FaArrowDown, FaArrowUp } from "react-icons/fa";
import { IoWalletOutline } from "react-icons/io5";

const Dashboard = () => {
  return (
    <div className="p-10 mt-30 ">
 <div className="flex justify-around">
     <div className="grid grid-cols-2 gap-6">
        <div className="card w-116 h-70  bg-base-100 shadow-sm">
        <div className="card-body space-y-5 border-blue-200 border rounded-sm">
          <div className="flex justify-between">
            <h2 className="text-3xl font-bold">
              <IoWalletOutline />
            </h2>
            <span className="text-xl font-bold">Balance</span>
          </div>
          <p className="text-2xl font-semibold">
            <span className="text-gray-400">$ </span>592.323
          </p>

          <div className="flex justify-between">
            <div>
              <p className="text-gray-400">Increase than last week</p>
            </div>
            <div className="badge badge-outline text-green-400">
              <FaArrowUp /> 3.5%
            </div>
          </div>
        </div>
      </div>
      <div className="card w-116 h-70 bg-base-100 shadow-sm">
        <div className="card-body space-y-5 border-blue-200 border rounded-sm">
          <div className="flex justify-between">
            <h2 className="text-3xl font-bold">
              <IoWalletOutline />
            </h2>
            <span className="text-xl font-bold">Income</span>
          </div>
          <p className="text-2xl font-semibold">
            <span className="text-gray-400">$ </span>149.323
          </p>

          <div className="flex justify-between">
            <div>
              <p className="text-gray-400">Decrease than last week</p>
            </div>
            <div className="badge badge-outline text-red-400">
              <FaArrowDown /> 3.5%
            </div>
          </div>
        </div>
      </div>
      <div className="card w-116 h-70 bg-base-100 shadow-sm">
        <div className="card-body space-y-5 border-blue-200 border rounded-sm">
          <div className="flex justify-between">
            <h2 className="text-3xl font-bold">
              <IoWalletOutline />
            </h2>
            <span className="text-xl font-bold">Savings</span>
          </div>
          <p className="text-2xl font-semibold">
            <span className="text-gray-400">$ </span>79.323
          </p>

          <div className="flex justify-between">
            <div>
              <p className="text-gray-400">Decrease than last week</p>
            </div>
            <div className="badge badge-outline text-red-400">
              <FaArrowDown /> 3.5%
            </div>
          </div>
        </div>
      </div>
      <div className="card w-116 h-70 bg-base-100 shadow-sm">
        <div className="card-body space-y-5 border-blue-200 border rounded-sm">
          <div className="flex justify-between">
            <h2 className="text-3xl font-bold">
              <IoWalletOutline />
            </h2>
            <span className="text-xl font-bold">Expenses</span>
          </div>
          <p className="text-2xl font-semibold">
            <span className="text-gray-400">$ </span>198.560
          </p>

          <div className="flex justify-between">
            <div>
              <p className="text-gray-400">Increase than last week</p>
            </div>
            <div className="badge badge-outline text-green-400">
              <FaArrowUp /> 3.5%
            </div>
          </div>
        </div>
      </div>
  </div>
  
      <div className=" w-100  bg-white p-5 rounded-xl shadow-sm">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">My Cards</h2>
          <span className="text-2xl cursor-pointer">+</span>
        </div>

        {/* Card UI */}
        <div className="mt-4 bg-gradient-to-r from-purple-600 to-blue-400 text-white p-5 rounded-xl h-50">
          <div className="flex justify-between">
            <h3 className="font-semibold">Paylix</h3>
            <p>VISA</p>
          </div>

          <div className="mt-6 tracking-widest text-lg">
            **** **** **** 2579
          </div>

          <div className="flex justify-between mt-6 text-sm">
            <div>
              <p className="opacity-70">Card Holder Name</p>
              <p>Tahsin Sikder</p>
            </div>
            <div>
              <p className="opacity-70">Expire Date</p>
              <p>12/30</p>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 mt-20 text-white">
          <button className="flex-1 bg-green-600 py-2 rounded-lg cursor-pointer border border-green-800 ">
          Top Up  
          </button>
          <button className="flex-1 bg-red-700 py-2 rounded-lg cursor-pointer border-red-800 border">
          Transfer  
          </button>
          
        </div>

        
      </div>
 </div>

    </div>
  );
};

export default Dashboard;
