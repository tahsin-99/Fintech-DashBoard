import React, { useState } from "react";

import { RxDashboard } from "react-icons/rx";
import { GrTransaction } from "react-icons/gr";
import { FaRegUser } from "react-icons/fa";
import { CgInsights } from "react-icons/cg";
import { Link } from "react-router";
import { useAuth } from "../Auth/AuthProvider";
const LeftSideBar = () => {
     const [active, setActive] = useState("dashboard");
       const { role } = useAuth();
       const menuItem =
    "flex items-center gap-2 text-xl px-3 py-2 rounded-md cursor-pointer";
  return (
    <div className="border border-gray-300  h-screen">
      
      <p className="ml-5 mt-20  text-blue-800 text-2xl font-semibold">Menu</p>


      <div className="p-4  flex flex-col gap-10 mt-10">


        <Link to='dashboard'  onClick={() => setActive("dashboard")}
         className={`${menuItem} ${
            active === "dashboard"
              ? "bg-blue-400 text-white"
              : "text-gray-400"
          }`} > <RxDashboard /> <span className="ml-2">Dashboard</span></Link>

       {role==='user' && 
        <Link to='/transaction' onClick={() => setActive("transaction")}
          className={`${menuItem} ${
            active === "transaction"
              ? "bg-blue-400 text-white"
              : "text-gray-400"
          }`}> <GrTransaction /> <span className="ml-2">Transactions</span></Link>}

          
       {role==='admin'&&
        <Link to ='/manage' onClick={() => setActive("role")}
          className={`${menuItem} ${
            active === "role"
              ? "bg-blue-400 text-white"
              : "text-gray-400"
          }`}> <FaRegUser /> <span className="ml-2">Manage Transaction</span></Link>}


        <Link to='/insights' onClick={() => setActive("insights")}
          className={`${menuItem} ${
            active === "insights"
              ? "bg-blue-400 text-white"
              : "text-gray-400"
          }`}> <CgInsights /><span className="ml-2"> Insights</span> </Link>
      </div>
    </div>
  );
};

export default LeftSideBar;
