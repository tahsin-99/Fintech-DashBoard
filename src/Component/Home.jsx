import { useState } from "react";
import LeftSideBar from "./LeftSideBar";
import { Outlet } from "react-router";
import RoleToggle from "./RoleToggle";
import logo from "../../src/assets/logo.png";
import { useAuth } from "../Auth/AuthProvider";
import { FaBars } from "react-icons/fa";
import { IoClose } from "react-icons/io5";

const Home = () => {
  const { role, setRole } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex">
      
      
      <div
        className={`fixed top-0 left-0 h-full bg-white z-50 transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        w-64 lg:translate-x-0 lg:static lg:w-[15%]`}
      >
       
        <div className="lg:hidden flex justify-end p-4">
          <button onClick={() => setIsOpen(false)}>
            <IoClose size={24} />
          </button>
        </div>

        <LeftSideBar />
      </div>

     
    

      
      <div className="flex-1 ">
        
     
        <nav className="mt-5 w-full h-20">
          <div className="flex justify-between items-center px-5">
            
         
            <div className="flex items-center">
              
              
              <button
                className="lg:hidden mr-3"
                onClick={() => setIsOpen(true)}
              >
                <FaBars size={22} />
              </button>

              
              <div className="flex items-center">
                <img className="w-12 ml-2" src={logo} alt="logo" />
                <span className="text-2xl font-bold text-blue-600 ml-2">
                  Paylix
                </span>
              </div>
            </div>

          
            <div>
              <RoleToggle role={role} setRole={setRole} />
            </div>
          </div>
        </nav>

       
        <Outlet />
      </div>
    </div>
  );
};

export default Home;