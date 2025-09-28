import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../store/authSlice';
import { useSidebar } from '../contexts/SidebarContext';
import Layout from '../components/Layout';

const WellVantageSubscription = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { toggleSidebar } = useSidebar();
  
  const [currentPlan] = useState('Standard');

  const handleUpgrade = () => {
    console.log('Upgrading to Premium plan');
    alert('Redirecting to Premium upgrade page...');
    // Here you would typically redirect to a payment/upgrade page
  };

  const handleBack = () => {
    navigate('/dashboard');
  };

  const features = [
    {
      icon: '🚀',
      title: 'Remove all limits',
      description: 'Remove all limits — leads, members, and staff, without restrictions. Save time and effort on member communication and scheduling'
    },
    {
      icon: '💰',
      title: 'Boost client retention',
      description: 'Boost client retention with wellness tools and automated reminders.'
    },
    {
      icon: '📊',
      title: 'Save time and grow smarter',
      description: 'Save time and grow smarter with scheduling, communication, and deep insights.'
    }
  ];

  return (
    <Layout showSidebar={true}>
      <div className="w-full min-h-screen bg-white font-poppins animate-fade-in-left">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 h-auto sm:h-[60px] w-full bg-[#F9F9FA] mb-2 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Hamburger Menu Button - Mobile Only */}
            <button
              onClick={toggleSidebar}
              className="sm:hidden text-[#474747] hover:text-[#28A745] transition-colors duration-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <button
              onClick={handleBack}
              className="text-[#474747] hover:text-[#28A745] transition-colors"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h1 className="font-poppins font-semibold text-[18px] sm:text-[31px] leading-[20px] tracking-normal text-[#474747] animate-bounce-in" style={{ animationDelay: '0.3s' }}>
              WellVantage Subscription
            </h1>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button className="text-[#474747] hover:text-[#28A745] transition-colors">
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="px-4 sm:px-6 py-6 sm:py-8 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <div className="max-w-full text-left">
            {/* Section Title */}
            <div className="mb-8 sm:mb-12 animate-fade-in-left" style={{ animationDelay: '0.5s' }}>
              <h2 className="font-poppins font-semibold text-[24px] sm:text-[31px] leading-[35px] tracking-normal text-[#474747] mb-3 sm:mb-4">
                Subscription Settings
              </h2>
              <p className="font-poppins font-medium text-[16px] sm:text-[18px] leading-[24px] tracking-normal text-[#666666]">
                Manage your WellVantage Membership
              </p>
            </div>

            {/* Current Plan Section */}
            <div className="mb-8 sm:mb-12 animate-fade-in-left" style={{ animationDelay: '0.6s' }}>
              <div className="bg-[#F6F6F8] rounded-lg p-4 sm:p-6 shadow-[0px_3px_3px_0px_#73737340] hover:shadow-lg transition-all duration-300">
                <h3 className="font-poppins font-semibold text-[20px] sm:text-[24px] leading-[28px] tracking-normal text-[#474747] mb-3 sm:mb-4">
                  Current Plan
                </h3>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-2 sm:space-y-0">
                  <span className="font-poppins font-medium text-[16px] sm:text-[18px] leading-[22px] tracking-normal text-[#474747]">
                    Plan Name:
                  </span>
                  <span className="font-poppins font-semibold text-[18px] sm:text-[20px] leading-[24px] tracking-normal text-[#28A745]">
                    {currentPlan}
                  </span>
                </div>
              </div>
            </div>

            {/* Features Section */}
            <div className="mb-8 sm:mb-12 animate-fade-in-left" style={{ animationDelay: '0.7s' }}>
              <div className="space-y-4 sm:space-y-6">
                {features.map((feature, index) => (
                  <div 
                    key={index}
                    className="flex flex-col sm:flex-row sm:items-start space-y-3 sm:space-y-0 sm:space-x-4 p-4 bg-[#F6F6F8] rounded-lg shadow-[0px_3px_3px_0px_#73737340] hover:shadow-lg transition-all duration-300 hover:scale-[1.02] animate-fade-in-left"
                    style={{ animationDelay: `${0.8 + (index * 0.1)}s` }}
                  >
                    <div className="text-2xl sm:text-3xl animate-bounce-in flex-shrink-0" style={{ animationDelay: `${0.9 + (index * 0.1)}s` }}>
                      {feature.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-poppins font-semibold text-[16px] sm:text-[18px] leading-[22px] tracking-normal text-[#474747] mb-2">
                        {feature.title}
                      </h4>
                      <p className="font-poppins font-medium text-[14px] sm:text-[16px] leading-[20px] tracking-normal text-[#666666]">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upgrade Button */}
            <div className="flex justify-center animate-scale-in" style={{ animationDelay: '1.1s' }}>
              <button
                onClick={handleUpgrade}
                className="bg-[#28A745] text-white py-3 sm:py-4 px-8 sm:px-12 rounded-lg font-poppins font-semibold text-[16px] sm:text-[18px] leading-[24px] tracking-normal hover:bg-[#1e7e34] focus:outline-none focus:ring-2 focus:ring-[#28A745] focus:ring-offset-2 transition-all duration-300 transform hover:scale-105 hover:shadow-xl animate-float w-full sm:w-auto"
              >
                Upgrade to Premium
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default WellVantageSubscription;
