import { createContext, useContext, useEffect, useState } from "react";
import { fetchAuthenticate } from "../services/authentication/fetchAuthenticate";

interface AuthContextType {
  loading: boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>({
  loading: true,
  isAuthenticated: false,
});

export const useAuth = () => useContext(AuthContext);

export const AuthContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const fetchApi = async () => {
    const result = await fetchAuthenticate();

    if (result.isSuccessful) {
      setLoading(false);
      setIsAuthenticated(true);
    } else {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApi();
  }, []);

  return (
    <AuthContext.Provider value={{ loading, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};
