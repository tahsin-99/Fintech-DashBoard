import React from "react";

const RoleToggle = ({ role, setRole }) => {
  const isAdmin = role === "admin";

  const handleToggle = () => {
    setRole(isAdmin ? "user" : "admin");
  };

  return (
    <div
      onClick={handleToggle}
      className="relative w-32 h-10 bg-blue-200 rounded-full cursor-pointer flex items-center p-1"
    >
      {/* Sliding Background */}
      <div
        className={`absolute top-1 left-1 w-1/2 h-8 rounded-full transition-all duration-300 ${
          isAdmin ? "translate-x-full bg-blue-800" : "bg-blue-800"
        }`}
      ></div>

      {/* Labels */}
      <div className="w-full flex justify-between text-sm font-medium px-3 z-10 pointer-events-none">
        <span className={!isAdmin ? "text-white" : "text-gray-500"}>
          User
        </span>
        <span className={isAdmin ? "text-white" : "text-gray-500"}>
          Admin
        </span>
      </div>
    </div>
  );
};

export default RoleToggle;