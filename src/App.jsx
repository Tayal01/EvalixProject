import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Login from "./pages/Login";
import Instruction from "./pages/Instruction";
import Assesment from "./pages/Assesment";
import Dashboard from "./pages/Dashboard";
import Leaderboard from "./pages/Leaderboard";
import Profile from "./pages/Profile";
import Result from "./pages/Result";
import AdminDashboard from "./pages/AdminDashboard";
import AdminRoute from "./components/AdminRoutes";
import Home from "./pages/Home";
import ManageQuestions from "./pages/ManageQuestion";
import Navbar from "./components/Navbar/NavBar";
import AdminNavbar from "./components/AdminNavbar/AdminNavbar";
import { storage } from "./utils/storage";

const AppLayout = () => {
  const location = useLocation();
  const isAdmin = storage.get("adminLoggedIn");
  const isAdminRoute = location.pathname.startsWith("/admin");
  const isAssesment = location.pathname === "/assesment";

  const showAdminNav = isAdminRoute && isAdmin;
  const showPublicNav = !isAdminRoute && !isAssesment;

  return (
    <>
      {showAdminNav && <AdminNavbar />}
      {showPublicNav && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/instruction" element={<Instruction />} />
        <Route path="/assesment" element={<Assesment />} />
        <Route path="/result" element={<Result />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route
          path="/admin/questions"
          element={
            <AdminRoute>
              <ManageQuestions />
            </AdminRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
};

const App = () => <AppLayout />;

export default App;
