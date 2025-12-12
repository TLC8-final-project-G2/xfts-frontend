import { Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import AdminLayout from "@/components/AdminLayout";
import Dashboard from "@/components/user/Dashboard";
import Orders from "@/components/user/Orders";
import Portfolios from "@/components/user/Portfolios";
import Markets from "@/components/user/Markets";
import Login from "@/components/auth/Login";
import ProtectedRoute from "@/ProtectedRoute";
import AdminProtectedRoute from "@/AdminProtectedRoute";
import Register from "@/components/auth/Register"
import ExchangeList from "@/components/admin/ExchangeList";
import AdminDashboard from "@/components/admin/AdminDashboard";
import Customers from "@/components/admin/Customers";
import AdminTrades from "@/components/admin/AdminTrades";
import AdminMarkets from "@/components/admin/AdminMarkets";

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
        <Route path="/exchanges" element={<ExchangeList />} />
      </Route>
      <Route element={
          <AdminProtectedRoute>
          <AdminLayout />
            </AdminProtectedRoute>
        }>
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin-customers" element={<Customers />} />
        <Route path="/admin-trades" element={<AdminTrades />} />
        <Route path="/admin-markets" element={<AdminMarkets />} />
      </Route>
        <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}

