import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./shared/Navbar";
import ProtectedRoute from "./shared/ProtectedRoute";

// Shared
import Login from "./shared/Login";
import Register from "./shared/Register";

// User
import Home from "./user/pages/Home";
import FlightSearch from "./user/pages/FlightSearch";
import HotelSearch from "./user/pages/HotelSearch";
import UserDashboard from "./user/pages/UserDashboard";

// Admin
import AdminDashboard from "./admin/pages/AdminDashboard";
import ManageFlights from "./admin/pages/ManageFlights";
import ManageHotels from "./admin/pages/ManageHotels";
import ManageUsers from "./admin/pages/ManageUsers";
import Reports from "./admin/pages/Reports";
import ManageBookings from "./admin/pages/ManageBookings";
import PaymentReports from "./admin/pages/PaymentReports";
import Discounts from "./admin/pages/Discounts";
import CustomerSupport from "./admin/pages/CustomerSupport";
import SystemSettings from "./admin/pages/SystemSettings";
import AuditLogs from "./admin/pages/AuditLogs";
import AnalyticsDashboard from "./admin/pages/AnalyticsDashboard";

function App() {
  const location = useLocation();

  // hide navbar on login/register
  const hideNavbar =
    location.pathname === "/login" || location.pathname === "/register";

  return (
    <div>
      {!hideNavbar && <Navbar />}

      <Routes>
        {/* Shared */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Home />} />
        <Route path="/flights" element={<FlightSearch />} />
        <Route path="/hotels" element={<HotelSearch />} />

        {/* User */}
        <Route
          path="/user/dashboard"
          element={
            <ProtectedRoute allowedRole="USER">
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        {/* Admin */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/flights"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <ManageFlights />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/hotels"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <ManageHotels />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <ManageUsers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/reports"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <Reports />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/bookings"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <ManageBookings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/payments"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <PaymentReports />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/discounts"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <Discounts />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/support"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <CustomerSupport />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <SystemSettings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/logs"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <AuditLogs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/analytics"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <AnalyticsDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
