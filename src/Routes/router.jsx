import { createBrowserRouter } from "react-router";
import Home from "../Component/Home";
import Dashboard from "../Component/Dashboard";
import Transaction from "../Component/Transaction";
import Manage from "../Component/Manage";
import Insights from "../Component/Insights";




export const router = createBrowserRouter([
  {
    path: "/",
    Component:Home,
   children:[
    {
        index:true,
        Component:Dashboard,
    },
    {
        path:'/dashboard',
        Component:Dashboard

    },

    {
        path:'/transaction',
        Component:Transaction
    },
    {
         
        path:'/manage',
        Component:Manage
    
    },
     {
         
        path:'/insights',
        Component:Insights
    
    }

   ]
  },
]);