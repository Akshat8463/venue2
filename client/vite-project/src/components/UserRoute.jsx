
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const UserRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="p-10 text-center">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== "user") {
    return (
      <Navigate
        to={user.role === "admin" ? "/admin" : "/staff"}
        replace
      />
    );
  }

  return children;
};

export default UserRoute;
