import { Navigate, Outlet } from 'react-router';
import { useAppSelector } from '@/redux/store';

const PrivateRoute = () => {
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

const PublicRoute = () => {
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  return isAuthenticated ? <Navigate to="/" replace /> : <Outlet />;
};

export { PrivateRoute, PublicRoute }