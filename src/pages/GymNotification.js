import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../store/authSlice';
import { useSidebar } from '../contexts/SidebarContext';
import Layout from '../components/Layout';

const GymNotification = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { toggleSidebar } = useSidebar();
  
  const [notificationText, setNotificationText] = useState('');
  const maxWords = 15;

  const handleTextChange = (e) => {
    const text = e.target.value;
    const wordCount = text.trim().split(/\s+/).filter(word => word.length > 0).length;
    
    if (wordCount <= maxWords) {
      setNotificationText(text);
    }
  };

  const getWordCount = () => {
    const wordCount = notificationText.trim().split(/\s+/).filter(word => word.length > 0).length;
    return wordCount;
  };

  const getWordsLeft = () => {
    return maxWords - getWordCount();
  };

  const handleUpdate = () => {
    // Handle notification update
    console.log('Updating gym notification:', notificationText);
    alert('Gym notification updated successfully!');
  };

  const handleBack = () => {
    navigate('/dashboard');
  };

  return (
    <Layout showSidebar={true}>
      <div className="w-full min-h-screen bg-white font-poppins">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 h-auto sm:h-[60px] w-full bg-[#F9F9FA] mb-2">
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
            <h1 className="font-poppins font-semibold text-[20px] sm:text-[31px] leading-[20px] tracking-normal text-[#474747]">
              Gym Notification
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
        <div className="px-4 sm:px-6 py-6 sm:py-8 animate-fade-in-left">
          <div className="max-w-full">
            {/* Notification Input Section */}
            <div className="mb-6 sm:mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="relative">
                <textarea
                  value={notificationText}
                  onChange={handleTextChange}
                  placeholder="Up to 15 words"
                  className="w-full h-[150px] sm:h-[200px] px-3 sm:px-4 py-3 sm:py-4 border border-[#D9D9D9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#28A745] focus:border-transparent transition-all duration-300 font-poppins text-[#333333] placeholder-[#474747] bg-white shadow-[0_0_0_1px_#D9D9D9] resize-none text-[18px] sm:text-[24px] leading-[24px] font-medium hover:shadow-lg focus:shadow-xl transform hover:scale-[1.02] focus:scale-[1.02]"
                />
                {/* Word Count Display */}
                <div className="absolute bottom-2 sm:bottom-3 right-2 sm:right-3 animate-bounce-in" style={{ animationDelay: '0.4s' }}>
                  <span className="font-poppins font-medium text-[16px] sm:text-[24px] leading-[24px] tracking-normal text-[#FE9832] animate-pulse">
                    {getWordsLeft()} words left
                  </span>
                </div>
              </div>
            </div>

            {/* Update Button */}
            <div className="flex justify-center sm:justify-end animate-scale-in" style={{ animationDelay: '0.6s' }}>
              <button
                onClick={handleUpdate}
                disabled={getWordCount() === 0}
                className="bg-[#28A745] text-white py-3 px-6 sm:px-8 rounded-lg font-poppins font-medium text-[16px] sm:text-[18px] leading-[24px] tracking-normal hover:bg-[#1e7e34] focus:outline-none focus:ring-2 focus:ring-[#28A745] focus:ring-offset-2 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 hover:shadow-xl active:scale-95 animate-float w-full sm:w-auto"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default GymNotification;
