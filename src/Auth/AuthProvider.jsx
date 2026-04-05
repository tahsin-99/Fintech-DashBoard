import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [role, setRole] = useState("user");
  return <AuthContext value={{ role, setRole }}>{children}</AuthContext>;
};
export const useAuth = () => useContext(AuthContext);
