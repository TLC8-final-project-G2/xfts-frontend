import { Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import Dashboard from "@/components/user/Dashboard";
import Orders from "@/components/user/Orders";
import Portfolios from "@/components/user/Portfolios";
import Markets from "@/components/user/Markets";
import Login from "@/components/auth/Login";
import Register from "@/components/auth/Register";
import ProtectedRoute from "@/ProtectedRoute";

export function AppRoutes() {
  return (
    <Routes>
      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/portfolios" element={<Portfolios />} />
        <Route path="/markets" element={<Markets />} />
      </Route>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}

