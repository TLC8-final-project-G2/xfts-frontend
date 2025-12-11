import { Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import Dashboard from "@/components/user/Dashboard";
import Orders from "@/components/user/Orders";
import Portfolios from "@/components/user/Portfolios";
import Markets from "@/components/user/Markets";
import Login from "@/components/auth/Login";
import Register from "@/components/auth/Register"
import ExchangeList from "@/components/admin/ExchangeList";
import AdminDashboard from "@/components/admin/AdminDashboard";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/portfolios" element={<Portfolios />} />
        <Route path="/markets" element={<Markets />} />
        <Route path="/exchanges" element={<ExchangeList />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
      </Route>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}
