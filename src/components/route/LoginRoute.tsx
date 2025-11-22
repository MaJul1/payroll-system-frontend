import { useAuth } from '../../context/AuthContext'
import { Navigate, Outlet } from 'react-router';
import CenterLoading from '../CenterLoading';

const LoginRoute = () => {
  const {loading, isAuthenticated} = useAuth();

  if (loading) return <CenterLoading show={loading}></CenterLoading>

  if (isAuthenticated) return <Navigate to={'/'} replace></Navigate>
  
  return (
    <Outlet></Outlet>
  )
}

export default LoginRoute