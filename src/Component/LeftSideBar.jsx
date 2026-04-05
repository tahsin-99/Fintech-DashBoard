import React, { useState } from "react";

import { RxDashboard } from "react-icons/rx";
import { GrTransaction } from "react-icons/gr";
import { FaRegUser } from "react-icons/fa";
import { CgInsights } from "react-icons/cg";
import { Link, NavLink } from "react-router";
import { useAuth } from "../Auth/AuthProvider";
const LeftSideBar = () => {
     const [active, setActive] = useState("");
       const { role } = useAuth();
       const menuItem =
    "flex items-center gap-2 text-xl px-3 py-2 rounded-md cursor-pointer";
  return (
    <div className="border border-gray-300  h-screen">
      
      <p className="ml-5 mt-20  text-blue-800 text-2xl font-semibold">Menu</p>


      <div className="p-4  flex flex-col gap-10 mt-10">


        <NavLink to='dashboard'  onClick={() => setActive("dashboard")}
         className={`${menuItem} `} > <RxDashboard /> <span className="ml-2">Dashboard</span></NavLink>

       {role==='user' && 
        <NavLink to='/transaction' onClick={() => setActive("transaction")}
          className={`${menuItem} }`}> <GrTransaction /> <span className="ml-2">Transactions</span></NavLink>}

          
       {role==='admin'&&
        <NavLink to ='/manage' onClick={() => setActive("role")}
          className={`${menuItem} `}> <FaRegUser /> <span className="ml-2">Manage Transaction</span></NavLink>}


        <NavLink to='/insights' onClick={() => setActive("insights")}
          className={`${menuItem} `}> <CgInsights /><span className="ml-2"> Insights</span> </NavLink>
      </div>
    </div>
  );
};

export default LeftSideBar;
