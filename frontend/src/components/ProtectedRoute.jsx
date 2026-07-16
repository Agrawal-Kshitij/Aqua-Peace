import { Navigate } from 'react-router-dom';
import authService from '../services/auth.service';

export function ProtectedRoute({ children }) {
  const isLoggedIn = authService.isLoggedIn();

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export function AdminRoute({ children }) {
  const isLoggedIn = authService.isLoggedIn();
  const user = authService.getUser();

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return children;
}
