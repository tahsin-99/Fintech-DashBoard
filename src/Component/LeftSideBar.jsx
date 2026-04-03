import React, { useState } from "react";
import logo from "../../src/assets/logo.png";
import { RxDashboard } from "react-icons/rx";
import { GrTransaction } from "react-icons/gr";
import { FaRegUser } from "react-icons/fa";
import { CgInsights } from "react-icons/cg";
import { Link } from "react-router";
const LeftSideBar = () => {
     const [active, setActive] = useState("dashboard");
       const menuItem =
    "flex items-center gap-2 text-xl px-3 py-2 rounded-md cursor-pointer";
  return (
    <div className="border border-gray-300  h-screen">
      <div className="flex items-center mt-10">
        <div>
          <img className="w-20  ml-2 " src={logo} alt="logo" />
        </div>
        <div>
          <span className="text-3xl font-bold text-blue-600">Paylix</span>
        </div>
      </div>
      <p className="ml-5 mt-20  text-gray-400">Menu</p>


      <div className="p-4  flex flex-col gap-10 mt-10">


        <Link to='dashboard'  onClick={() => setActive("dashboard")}
         className={`${menuItem} ${
            active === "dashboard"
              ? "bg-blue-600 text-white"
              : "text-gray-400"
          }`} > <RxDashboard /> <span className="ml-2">Dashboard</span></Link>

        <Link to='/transaction' onClick={() => setActive("transaction")}
          className={`${menuItem} ${
            active === "transaction"
              ? "bg-blue-600 text-white"
              : "text-gray-400"
          }`}> <GrTransaction /> <span className="ml-2">Transaction</span></Link>

          
        <p  onClick={() => setActive("role")}
          className={`${menuItem} ${
            active === "role"
              ? "bg-blue-600 text-white"
              : "text-gray-400"
          }`}> <FaRegUser /> <span className="ml-2">Role Based Ui</span></p>


        <p  onClick={() => setActive("insights")}
          className={`${menuItem} ${
            active === "insights"
              ? "bg-blue-600 text-white"
              : "text-gray-400"
          }`}> <CgInsights /><span className="ml-2"> Insights</span> </p>
      </div>
    </div>
  );
};

export default LeftSideBar;
