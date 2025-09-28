import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';
import { useSidebar } from '../contexts/SidebarContext';
import Sidebar from './Sidebar';

const Layout = ({ children, showSidebar = false }) => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const { isSidebarOpen, closeSidebar } = useSidebar();

  const handleLogout = () => {
    dispatch(logout());
  };

  // If sidebar should be shown and user is authenticated, show sidebar layout
  if (showSidebar && isAuthenticated) {
    return (
      <div className="flex min-h-screen bg-gray-100 font-poppins">
        {/* Mobile Overlay */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40 sm:hidden"
            onClick={closeSidebar}
          />
        )}
        
        {/* Sidebar */}
        <div className={`
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          fixed inset-y-0 left-0 z-50 w-64 transition-transform duration-300 ease-in-out
          sm:translate-x-0 sm:static sm:inset-auto
        `}>
          <Sidebar user={user} onLogout={handleLogout} onClose={closeSidebar} />
        </div>
        
        <main className="flex-1 w-full sm:w-auto">
          <div className="mx-auto">
            {children}
          </div>
        </main>
      </div>
    );
  }

  // Default layout without sidebar
  return (
    <div className="min-h-screen bg-gray-100 font-poppins">
      {children}
    </div>
  );
};

export default Layout;
