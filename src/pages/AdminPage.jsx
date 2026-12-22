import React, { useState } from "react";
import { useHotel } from "../context/HotelContext";
import AdminLogin from "../admin/AdminLogin";
import AdminLayout from "../admin/AdminLayout";
import AdminDashboard from "../admin/AdminDashboard";
import AdminRooms from "../admin/AdminRooms";
import AdminBranches from "../admin/AdminBranches";
import AdminBookings from "../admin/AdminBookings";
import AdminReviews from "../admin/AdminReviews";

export default function AdminPage() {
  const { isAdminAuth } = useHotel();
  const [activeTab, setActiveTab] = useState("dashboard");

  if (!isAdminAuth) {
    return <AdminLogin />;
  }

  return (
    <AdminLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === "dashboard" && <AdminDashboard />}
      {activeTab === "rooms" && <AdminRooms />}
      {activeTab === "branches" && <AdminBranches />}
      {activeTab === "bookings" && <AdminBookings />}
      {activeTab === "reviews" && <AdminReviews />}
    </AdminLayout>
  );
}
