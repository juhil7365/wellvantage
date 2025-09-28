import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../store/authSlice';
import { useSidebar } from '../contexts/SidebarContext';
import Layout from '../components/Layout';

const AdvertiseYourGym = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { toggleSidebar } = useSidebar();
  
  const [formData, setFormData] = useState({
    googleMapsLink: '',
    latitude: '',
    longitude: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleUpdate = () => {
    // Handle form submission
    console.log('Updating gym location:', formData);
    // Here you would typically make an API call to update the gym's location
    alert('Gym location updated successfully!');
  };

  const handleNotification = () => {
    navigate('/notification');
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
              Advertise Your Gym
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
        <div className="px-4 sm:px-6 py-6 sm:py-8">
          <div className="max-w-full">
            {/* Instructions */}
            <p className="text-[#474747] font-poppins font-bold text-[16px] sm:text-[18px] leading-[24px] tracking-normal mb-6 sm:mb-8">
              Share your location to make it available on our B2C app
            </p>

            {/* Google Maps Link */}
            <div className="mb-6 flex flex-col sm:flex-row sm:items-start space-y-2 sm:space-y-0 sm:space-x-4">
              <label className="font-poppins font-semibold text-[14px] sm:text-[15px] leading-[25px] tracking-normal text-[#333333] text-start whitespace-nowrap pt-3 w-full sm:w-[120px]">
                Google Maps link
              </label>
              <textarea
                value={formData.googleMapsLink}
                onChange={(e) => handleInputChange('googleMapsLink', e.target.value)}
                placeholder="Enter your Google Maps link here..."
                className="flex-1 h-[100px] sm:h-[120px] px-3 py-3 border border-[#D9D9D9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#28A745] focus:border-transparent transition-all duration-200 font-poppins text-[#333333] placeholder-[#999999] bg-white shadow-[0_0_0_1px_#D9D9D9] resize-none"
              />
            </div>

            {/* OR Separator */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#D9D9D9]"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-[#666666] font-poppins font-medium">Or</span>
              </div>
            </div>

            {/* Latitude and Longitude */}
            <div className="space-y-4 sm:space-y-0 sm:flex sm:items-start sm:space-x-6 mb-8">
              <div className="flex flex-col sm:flex-row sm:items-start space-y-2 sm:space-y-0 sm:space-x-4 flex-1">
                <label className="font-poppins font-semibold text-[14px] sm:text-[15px] leading-[25px] tracking-normal text-[#333333] text-start whitespace-nowrap pt-3 w-full sm:w-[120px]">
                  Latitude
                </label>
                <input
                  type="text"
                  value={formData.latitude}
                  onChange={(e) => handleInputChange('latitude', e.target.value)}
                  placeholder="Enter latitude..."
                  className="flex-1 px-3 py-3 h-[50px] sm:h-[55px] border border-[#D9D9D9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#28A745] focus:border-transparent transition-all duration-200 font-poppins text-[#333333] placeholder-[#999999] bg-white shadow-[0_0_0_1px_#D9D9D9]"
                />
              </div>
              
              <div className="flex flex-col sm:flex-row sm:items-start space-y-2 sm:space-y-0 sm:space-x-4 flex-1 sm:mt-[29px]">
                <label className="font-poppins font-semibold text-[14px] sm:text-[15px] leading-[25px] tracking-normal text-[#333333] text-start whitespace-nowrap pt-3 w-full sm:w-[120px]">
                  Longitude
                </label>
                <input
                  type="text"
                  value={formData.longitude}
                  onChange={(e) => handleInputChange('longitude', e.target.value)}
                  placeholder="Enter longitude..."
                  className="flex-1 px-3 py-3 h-[50px] sm:h-[55px] border border-[#D9D9D9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#28A745] focus:border-transparent transition-all duration-200 font-poppins text-[#333333] placeholder-[#999999] bg-white shadow-[0_0_0_1px_#D9D9D9]"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-center sm:justify-end space-x-4 mt-6 sm:mt-8">
              <button
                onClick={handleUpdate}
                className="bg-[#28A745] text-white py-3 px-6 sm:px-8 rounded-lg font-poppins font-medium text-[16px] sm:text-[18px] leading-[24px] tracking-normal hover:bg-[#1e7e34] focus:outline-none focus:ring-2 focus:ring-[#28A745] focus:ring-offset-2 transition-all duration-200 w-full sm:w-auto"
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

export default AdvertiseYourGym;
