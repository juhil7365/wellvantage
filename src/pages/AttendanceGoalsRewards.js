import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../store/authSlice';
import { useSidebar } from '../contexts/SidebarContext';
import Layout from '../components/Layout';

const AttendanceGoalsRewards = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { toggleSidebar } = useSidebar();
  
  const [goalsData, setGoalsData] = useState({
    monthlyGoal: '20 Days',
    monthlyReward: '20% off on protien supplements!',
    yearlyGoal: '150 Days',
    yearlyReward: '20% off on next year\'s membership!'
  });

  const handleInputChange = (field, value) => {
    setGoalsData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleDelete = (field) => {
    setGoalsData(prev => ({
      ...prev,
      [field]: ''
    }));
  };

  const handleUpdate = () => {
    console.log('Updating attendance goals and rewards:', goalsData);
    alert('Attendance goals and rewards updated successfully!');
  };

  const handleBack = () => {
    navigate('/dashboard');
  };

  const renderGoalSection = (label, value, rewardValue, onGoalChange, onRewardChange, onGoalDelete, onRewardDelete, delay) => (
    <div className="mb-6 sm:mb-8 animate-fade-in-left" style={{ animationDelay: `${delay}s` }}>
      {/* Goal Section */}
      <div className="mb-4 sm:mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 mb-4">
          <label className="font-poppins font-semibold text-[24px] sm:text-[31px] leading-[35px] tracking-normal text-[#474747] whitespace-nowrap w-full sm:w-[120px]">
            {label}
          </label>
          <input
            type="text"
            value={value}
            onChange={(e) => onGoalChange(e.target.value)}
            className="flex-1 px-3 sm:px-4 py-2 sm:py-3 border border-[#D9D9D9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#28A745] focus:border-transparent transition-all duration-200 font-poppins text-[#333333] bg-white shadow-[0_0_0_1px_#D9D9D9] hover:shadow-lg focus:shadow-xl text-sm sm:text-base"
          />
        </div>
      </div>
      
      {/* Reward Section */}
      <div className="relative">
        <div className="flex flex-col sm:flex-row sm:items-start space-y-2 sm:space-y-0 sm:space-x-4">
          <label className="font-poppins font-semibold text-[24px] sm:text-[31px] leading-[35px] tracking-normal text-[#474747] whitespace-nowrap pt-3 w-full sm:w-[120px] text-left">
            Reward
          </label>
          <div className="flex-1 flex items-start space-x-2 sm:space-x-4">
            <textarea
              value={rewardValue}
              onChange={(e) => onRewardChange(e.target.value)}
              className="flex-1 px-3 sm:px-4 py-2 sm:py-3 border border-[#D9D9D9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#28A745] focus:border-transparent transition-all duration-200 font-poppins text-[#333333] bg-white shadow-[0_0_0_1px_#D9D9D9] h-[60px] sm:h-[80px] resize-none hover:shadow-lg focus:shadow-xl text-sm sm:text-base"
              rows={3}
            />
            <button
              onClick={onRewardDelete}
              className="text-red-500 hover:text-red-700 transition-all duration-200 hover:scale-110 mt-2 sm:mt-3 flex-shrink-0"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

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
              Attendance Goal and Reward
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
          <div className="w-full text-center" >
            {/* Section Title */}
            <h2 className="font-poppins font-semibold text-[24px] sm:text-[31px] leading-[35px] tracking-normal text-[#474747] mb-8 sm:mb-12 animate-bounce-in" style={{ animationDelay: '0.5s' }}>
              Set Attendance Goal and Rewards
            </h2>

            {/* Monthly Section */}
            {renderGoalSection(
              'Monthly',
              goalsData.monthlyGoal,
              goalsData.monthlyReward,
              (value) => handleInputChange('monthlyGoal', value),
              (value) => handleInputChange('monthlyReward', value),
              () => handleDelete('monthlyGoal'),
              () => handleDelete('monthlyReward'),
              0.6
            )}

            {/* Yearly Section */}
            {renderGoalSection(
              'Yearly',
              goalsData.yearlyGoal,
              goalsData.yearlyReward,
              (value) => handleInputChange('yearlyGoal', value),
              (value) => handleInputChange('yearlyReward', value),
              () => handleDelete('yearlyGoal'),
              () => handleDelete('yearlyReward'),
              0.8
            )}

            {/* Update Button */}
            <div className="flex justify-center mt-6 sm:mt-8 animate-scale-in" style={{ animationDelay: '1.0s' }}>
              <button
                onClick={handleUpdate}
                className="bg-[#28A745] text-white py-3 sm:py-4 px-8 sm:px-16 rounded-lg font-poppins font-semibold text-[16px] sm:text-[18px] leading-[24px] tracking-normal hover:bg-[#1e7e34] focus:outline-none focus:ring-2 focus:ring-[#28A745] focus:ring-offset-2 transition-all duration-300 transform hover:scale-105 hover:shadow-xl animate-float w-full sm:w-auto"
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

export default AttendanceGoalsRewards;
