import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";
import ForgotPassword from "../pages/auth/ForgotPassword";

import Dashboard from "../pages/student/Dashboard";
import MyCourses from "../pages/student/MyCourses";
import CourseDetails from "../pages/student/CourseDetails";
import Profile from "../pages/student/Profile";
import Settings from "../pages/student/Settings";
import Leaderboard from "../pages/student/Leaderboard";

import StudentLayout from "../components/layout/StudentLayout";
import ProtectedRoute from "./ProtectedRoute";

import AdminLayout from "../components/layout/AdminLayout";
import AdminDashboard from "../pages/admin/AdminDashboard";
import ManageCourses from "../pages/admin/ManageCourses";
import Students from "../pages/admin/Students";
import Analytics from "../pages/admin/Analytics";
import AdminSettings from "../pages/admin/AdminSettings";

const AppRoutes = () => {
    const { isAuthenticated, user } = useSelector(
        (state) => state.auth
    );

    const homePath =
        user?.role === "admin" ? "/admin/dashboard" : "/dashboard";

    return (
        <Routes>
            {/* Public routes */}
            <Route
                path="/"
                element={
                    <Navigate
                        to={isAuthenticated ? homePath : "/login"}
                        replace
                    />
                }
            />

            <Route
                path="/login"
                element={
                    isAuthenticated ? (
                        <Navigate to={homePath} replace />
                    ) : (
                        <Login />
                    )
                }
            />

            <Route
                path="/signup"
                element={
                    isAuthenticated ? (
                        <Navigate to={homePath} replace />
                    ) : (
                        <Signup />
                    )
                }
            />

            <Route
                path="/forgot-password"
                element={<ForgotPassword />}
            />

            {/* Protected student routes */}
            <Route element={<ProtectedRoute allowedRoles={["student"]} />}>
                <Route element={<StudentLayout />}>
                    <Route path="/dashboard" element={<Dashboard />} />

                    {/* Course catalog */}
                    <Route path="/courses" element={<MyCourses />} />
                    <Route path="/explore" element={<MyCourses />} />

                    <Route
                        path="/courses/:courseId"
                        element={<CourseDetails />}
                    />

                    <Route path="/leaderboard" element={<Leaderboard />} />

                    <Route path="/profile" element={<Profile />} />

                    <Route path="/settings" element={<Settings />} />
                </Route>
            </Route>

            {/* Protected admin routes */}
            <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
                <Route element={<AdminLayout />}>
                    <Route path="/admin/dashboard" element={<AdminDashboard />} />
                    <Route path="/admin/courses" element={<ManageCourses />} />
                    <Route path="/admin/students" element={<Students />} />
                    <Route path="/admin/analytics" element={<Analytics />} />
                    <Route path="/admin/settings" element={<AdminSettings />} />
                </Route>
            </Route>

            {/* Fallback */}
            <Route
                path="*"
                element={<Navigate to="/" replace />}
            />
        </Routes>
    );
};

export default AppRoutes;
