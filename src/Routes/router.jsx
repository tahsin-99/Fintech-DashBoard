import { createBrowserRouter } from "react-router";
import Home from "../Component/Home";




export const router = createBrowserRouter([
  {
    path: "/",
   children:[
    {
        index:true,
        Component:Home,
    },
    
   ]
  },
]);