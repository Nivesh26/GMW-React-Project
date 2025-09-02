import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { RootState } from "../store";

interface PrivateRouteProps {
  children: JSX.Element;
  role?: "admin" | "user";
}

const PrivateRoute = ({ children, role }: PrivateRouteProps) => {
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (role && user?.role !== role) {
    // if trying to access admin route but not admin
    return <Navigate to="/home" />;
  }

  return children;
};

export default PrivateRoute;