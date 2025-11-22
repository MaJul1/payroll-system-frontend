import { Navigate, Outlet } from "react-router";
import { useAuth } from "../../context/AuthContext";

const ProtectedRoute = () => {
  const { loading, isAuthenticated } = useAuth();

  if (loading)
    return (
      <div className="d-flex text-center fs-4 fw-bold">
        Checking Authentication...
      </div>
    );
  
  if (!isAuthenticated)
    return (
      <Navigate to={'/login'} replace></Navigate>
    );

  return <Outlet></Outlet>
};

export default ProtectedRoute;
