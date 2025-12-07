import { createContext, useState, useEffect } from "react";
import { USER_ROLES } from "../utils/constants";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session on mount
    const savedUser = localStorage.getItem('mindaid-user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem('mindaid-user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    let userData = null;
    
    if (email === "client@test.com" || email === "john.doe@example.com") {
      userData = { id: 1, name: "Client Demo", email, role: USER_ROLES.CLIENT };
    } else if (email === "counsellor@test.com") {
      userData = { id: 2, name: "Counsellor Demo", email, role: USER_ROLES.COUNSELLOR };
    } else if (email === "admin@test.com") {
      userData = { id: 3, name: "Admin", email, role: USER_ROLES.ADMIN };
    } else {
      setLoading(false);
      throw new Error("Invalid credentials");
    }

    if (userData) {
      setUser(userData);
      localStorage.setItem('mindaid-user', JSON.stringify(userData));
      setLoading(false);
      return { success: true };
    }

    setLoading(false);
    throw new Error("Invalid credentials");
  };

  const signup = async (userData) => {
    setLoading(true);
    const newUser = {
      id: Date.now(),
      ...userData,
    };
    setUser(newUser);
    localStorage.setItem('mindaid-user', JSON.stringify(newUser));
    setLoading(false);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mindaid-user');
  };

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
