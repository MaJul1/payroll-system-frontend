import { Navigate, Outlet } from "react-router";
import { useAuth } from "../../context/AuthContext";
import CenterLoading from "../CenterLoading";

const ProtectedRoute = () => {
  const { loading, isAuthenticated } = useAuth();

  if (loading) return <CenterLoading show={loading}></CenterLoading>;

  if (!isAuthenticated) return <Navigate to={"/login"} replace></Navigate>;

  return <Outlet></Outlet>;
};

export default ProtectedRoute;
