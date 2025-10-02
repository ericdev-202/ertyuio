import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRoles }) => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        // Not logged in
        return <Navigate to="/" />;
    }

    if (!allowedRoles.includes(user.role)) {
        // Logged in but not allowed
        return <Navigate to={user.role === "admin" ? "/home" : "/client"} />;
    }

    return children;
};

export default ProtectedRoute;
