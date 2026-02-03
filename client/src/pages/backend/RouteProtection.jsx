import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../../config";

function RouteProtection({ children }) {
  const token = localStorage.getItem("authToken");

  if (!token) {
    return <Navigate to="/admin" replace />;
  }

  return children;
}

export default RouteProtection;
