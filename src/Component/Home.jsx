import { useEffect, useState } from "react";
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
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);

    // IMPORTANT: also support Tailwind dark class system
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleTheme = (checked) => {
    setTheme(checked ? "dark" : "light");
  };

  return (
    <div className="flex bg-white text-black dark:bg-gray-950 dark:text-white min-h-screen">
      <div
        className={`fixed top-0 left-0 h-full bg-white dark:bg-gray-900 z-50 transform transition-transform duration-300 border-r border-gray-200 dark:border-gray-800
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        w-64 lg:translate-x-0 lg:static lg:w-[15%]`}
      >
        <div className="lg:hidden flex justify-end p-4">
          <button
            onClick={() => setIsOpen(false)}
            className="text-black dark:text-white"
          >
            <IoClose size={24} />
          </button>
        </div>

        <LeftSideBar />
      </div>

      <div className="flex-1">
        <nav className="w-full h-20 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
          <div className="flex justify-between items-center px-5 h-full">
            <div className="flex items-center">
              <button
                className="lg:hidden mr-3 text-black dark:text-white"
                onClick={() => setIsOpen(true)}
              >
                <FaBars size={22} />
              </button>

              <div className="flex items-center">
                <img className="w-10 ml-2" src={logo} alt="logo" />

                <span className="text-2xl font-bold text-blue-600 ml-2">
                  Paylix
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className=" flex items-center gap-3">
                <span className="text-sm opacity-70">
                  {theme === "dark" ? "🌙" : "☀️"}
                </span>

                
                <button
                  onClick={() => handleTheme(theme === "dark" ? false : true)}
                  className={`relative w-14 h-7 flex items-center rounded-full p-1 transition-all cursor-pointer duration-300
      ${theme === "dark" ? "bg-gray-700" : "bg-gray-300 "}
    `}
                >
                  <div
                    className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-all duration-300
      ${theme === "dark" ? "translate-x-7" : "translate-x-0"}
    `}
                  />
                </button>
              </div>

              <RoleToggle role={role} setRole={setRole} />
            </div>
          </div>
        </nav>

        <div className="p-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Home;
