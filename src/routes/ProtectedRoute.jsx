import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import AuthService from "../service/authService";
import PropsTypes from "prop-types";

const ProtectedRoute = ({ children }) => {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    try {
      const isAuth = AuthService.isAuthenticated();
      setStatus(isAuth ? "auth" : "unauth");
    } catch {
      setStatus("unauth");
    }
  }, []);

  if (status === "checking") return null;
  if (status === "unauth")   return <Navigate to="/login" replace />;

  return children ?? null;
};
ProtectedRoute.propTypes={
  children:PropsTypes.node.isRequired,
};

export default ProtectedRoute;