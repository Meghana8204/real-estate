import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import DashboardSidebar from '../components/dashboard/DashboardSidebar';
import Navbar from '../components/common/Navbar';

const DashboardLayout = () => {
  // Mock auth check
  const isAuthenticated = true;

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex flex-1 pt-16">
        <DashboardSidebar />
        <main className="flex-1 md:ml-64 p-4 md:p-8 transition-all duration-300">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
