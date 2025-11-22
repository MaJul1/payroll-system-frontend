import { useAuth } from '../../context/AuthContext'
import { Navigate, Outlet } from 'react-router';

const LoginRoute = () => {
  const {loading, isAuthenticated} = useAuth();

  if (loading) return <div>Checking Authentication...</div>

  if (isAuthenticated) return <Navigate to={'/'} replace></Navigate>
  
  return (
    <Outlet></Outlet>
  )
}

export default LoginRoute