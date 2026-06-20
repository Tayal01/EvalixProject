import { Navigate } from "react-router-dom";
import { storage } from "../utils/storage";

const AdminRoute = ({ children }) => {

  const isAdmin = storage.get("adminLoggedIn");

  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
};

export default AdminRoute;