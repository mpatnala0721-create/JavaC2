import { createContext, useState, useContext, useEffect } from "react";
import { storage } from "../utils/storage";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check localStorage on mount to restore user session
  useEffect(() => {
    const storedAuth = storage.getAuth();
    if (storedAuth?.user) {
      setUser(storedAuth.user);
    }
    setIsLoading(false);
  }, []);

  const login = (userData, token) => {
    const authData = { user: userData, token };
    setUser(userData);
    storage.setAuth(authData);
  };

  const logout = () => {
    setUser(null);
    storage.removeAuth();
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => useContext(AuthContext);

