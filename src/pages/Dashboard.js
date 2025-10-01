import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useSidebar } from '../contexts/SidebarContext';
import Layout from '../components/Layout';

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const { toggleSidebar } = useSidebar();
  // notification

  const profileOptions = [
    { name: 'Switch Gym', icon: '🔄', action: () => {} },
    { name: 'Edit Profile', icon: '✏️', action: () => {} },
    { name: 'Add Gym', icon: '➕', action: () => {} },
    { name: 'Lead Management', icon: '👥', action: () => navigate('/leads') },
    { name: 'Advertise Your Gym', icon: '📢', action: () => navigate('/advertise') },
    { name: 'Message Inbox', icon: '💬', action: () => navigate('/notification') },
    { name: 'Yoga and Zumba Session', icon: '🧘', action: () => navigate('/yoga-zumba') },
    { name: 'Set Attendance Goals and Rewards', icon: '📋', action: () => navigate('/attendance-goals') },
    { name: 'Biometric Devices', icon: '🔍', action: () => {} },
    { name: 'Biometric Attendance', icon: '🔐', action: () => {} },
    { name: 'WellVantage Subscription', icon: '💳', action: () => navigate('/subscription') },
    { name: 'Unit Preferences', icon: '📏', action: () => navigate('/unit-preferences') },
    { name: 'Logout', icon: 'logout', action: () => {} },
  ];

  return (
    <Layout showSidebar={true}>
      <div className="w-full min-h-screen bg-white font-poppins animate-fade-in-left">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 h-auto sm:h-[60px] w-full bg-[#F9F9FA] mb-2 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center space-x-3">
            {/* Hamburger Menu Button - Mobile Only */}
            <button
              onClick={toggleSidebar}
              className="sm:hidden text-[#474747] hover:text-[#28A745] transition-colors duration-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <h1 className="font-poppins font-semibold text-[24px] sm:text-[31px] leading-[20px] tracking-normal text-[#474747] animate-bounce-in" style={{ animationDelay: '0.3s' }}>
              Profile
            </h1>
          </div>
          <div className="w-[60px] h-[60px] sm:w-[97px] sm:h-[97px] rounded-full flex items-center justify-center border-[3px] sm:border-[5px] border-white animate-scale-in hover:scale-110 transition-all duration-300" style={{ animationDelay: '0.2s' }}>
            <div className="w-full h-full bg-gradient-to-br from-orange-400 to-purple-600 rounded-full flex items-center justify-center mt-6 sm:mt-10 animate-float">
              <span className="text-white text-lg sm:text-2xl animate-pulse">👤</span>
            </div>
          </div>
        </div>

        {/* Profile Options */}
        <div className="px-4 sm:px-6 space-y-2 mt-5 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          {profileOptions.map((option, index) => (
            <div
              key={index}
              onClick={option.action}
              className="w-full max-w-full sm:max-w-[555px] h-auto sm:h-[54px] min-h-[54px] bg-[#F6F6F8] rounded-lg flex items-center cursor-pointer transition-all duration-300 shadow-[0px_3px_3px_0px_#73737340] hover:bg-[#E8F5E8] hover:shadow-xl hover:scale-[1.02] hover:-translate-y-1 active:scale-[0.98] animate-fade-in-left p-2 sm:p-0"
              style={{ 
                animationDelay: `${0.5 + (index * 0.1)}s`,
                opacity: 0
              }}
            >
              {option.icon === 'logout' ? (
                <div className="ml-2 sm:ml-4 mr-2 sm:mr-4 w-5 h-5 sm:w-6 sm:h-6 animate-bounce-in" style={{ animationDelay: `${0.6 + (index * 0.1)}s` }}>
                  <svg 
                    className="w-5 h-5 sm:w-6 sm:h-6 text-[#474747] transition-all duration-300 hover:text-[#28A745] hover:scale-110" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M21 12H9" 
                    />
                  </svg>
                </div>
              ) : (
                <span className="text-xl sm:text-2xl ml-2 sm:ml-4 mr-2 sm:mr-4 transition-all duration-300 hover:scale-125 hover:animate-pulse">{option.icon}</span>
              )}
              <span className="text-[#474747] font-medium transition-colors duration-300 hover:text-[#28A745] text-sm sm:text-base flex-1">{option.name}</span>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
