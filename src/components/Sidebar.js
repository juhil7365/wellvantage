import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import logoBig from '../images/logoBig.png';

const Sidebar = ({ user, onLogout, onClose }) => {
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: '📊' },
    { name: 'Lead Management', path: '/leads', icon: '👥' },
    { name: 'WellVantage Leads', path: '/wellvantage-leads', icon: '✅' },
    { name: 'Member Management', path: '/members', icon: '👥' },
    { name: 'Membership Management', path: '/membership', icon: '📋' },
    { name: 'Attendance Tracking', path: '/attendance', icon: '📄' },
    { name: 'Employee Management', path: '/employees', icon: '👤' },
    { name: 'Revenue Management', path: '/revenue', icon: '💰' },
    { name: 'Expense Management & Profit', path: '/expenses', icon: '❓' },
    { name: 'Workout Management', path: '/workouts', icon: '🏋️' },
  ];

  const handleLinkClick = () => {
    // Close sidebar on mobile when a link is clicked
    if (onClose) {
      onClose();
    }
  };

  return (
    <div className="w-64 bg-[#D6E2D9] text-[#333333] min-h-screen font-poppins">
      {/* Mobile Close Button */}
      <div className="flex justify-end p-4 sm:hidden">
        <button
          onClick={onClose}
          className="text-[#333333] hover:text-[#28A745] transition-colors duration-200"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="p-6">
        <div className="flex flex-col items-center">
          <img 
            src={logoBig} 
            alt="WellVantage Logo" 
            className="w-16 h-16 object-contain mb-3"
          />
          <h1 className="text-xl font-bold text-[#333333]">WellVantage</h1>
        </div>
      </div>
      
      <nav className="mt-8">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.name}>
              <Link
                to={item.path}
                onClick={handleLinkClick}
                className={`
                  flex items-center px-4 py-3 rounded-lg transition-all duration-200 text-sm
                  ${location.pathname === item.path
                    ? 'bg-[#28A745] text-white'
                    : 'text-[#333333] hover:bg-[#28A745] hover:text-white'
                  }
                `}
              >
                <span className="text-lg mr-3">{item.icon}</span>
                <span className="font-medium">{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="absolute bottom-0 w-64 p-4">
        <div className="bg-[#28A745] rounded-lg p-4 mb-4">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <span className="text-[#28A745] font-bold text-lg">👤</span>
            </div>
            <div className="ml-3">
              <p className="text-white font-medium text-sm">{user?.name || 'David Smith'}</p>
            </div>
          </div>
        </div>
        <button
          onClick={() => {
            handleLinkClick();
            onLogout();
          }}
          className="w-full flex items-center justify-center text-[#333333] py-2 px-4 rounded-lg font-medium transition-colors duration-200 hover:bg-[#28A745] hover:text-white"
        >
          <span className="mr-2">🚪</span>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
