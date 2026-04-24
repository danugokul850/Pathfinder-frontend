import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../common/Navbar';
import Sidebar from '../common/Sidebar';
import Footer from '../common/Footer';

const DashboardLayout = () => {
  return (
    <div className="drawer lg:drawer-open bg-base-200">
      {/* Invisible checkbox that controls the drawer state */}
      <input id="my-drawer" type="checkbox" className="drawer-toggle" />
      
      <div className="drawer-content flex flex-col min-h-screen">
        {/* Top Navigation */}
        <Navbar />
        
        {/* Main Content Area */}
        <main className="flex-grow p-4 md:p-8 lg:p-10">
          <div className="max-w-7xl mx-auto">
            {/* Outlet is where the child routes (Roadmap, Practice, etc.) 
               will be rendered automatically by React Router.
            */}
            <Outlet />
          </div>
        </main>

        <Footer />
      </div>

      {/* Sidebar Section */}
      <div className="drawer-side z-40">
        <label htmlFor="my-drawer" aria-label="close sidebar" className="drawer-overlay"></label>
        <Sidebar />
      </div>
    </div>
  );
};

export default DashboardLayout;