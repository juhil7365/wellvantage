import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../store/authSlice';
import { useSidebar } from '../contexts/SidebarContext';
import Layout from '../components/Layout';

const YogaZumbaSession = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { toggleSidebar } = useSidebar();
  
  const [yogaSlots, setYogaSlots] = useState([
    { id: 1, startTime: '9:00 am', endTime: '10:00 am' }
  ]);
  
  const [zumbaSlots, setZumbaSlots] = useState([
    { id: 1, startTime: '9:00 am', endTime: '10:00 am' }
  ]);

  // Generate time options
  const timeOptions = [
    '6:00 am', '6:30 am', '7:00 am', '7:30 am', '8:00 am', '8:30 am',
    '9:00 am', '9:30 am', '10:00 am', '10:30 am', '11:00 am', '11:30 am',
    '12:00 pm', '12:30 pm', '1:00 pm', '1:30 pm', '2:00 pm', '2:30 pm',
    '3:00 pm', '3:30 pm', '4:00 pm', '4:30 pm', '5:00 pm', '5:30 pm',
    '6:00 pm', '6:30 pm', '7:00 pm', '7:30 pm', '8:00 pm', '8:30 pm',
    '9:00 pm', '9:30 pm', '10:00 pm'
  ];

  const addYogaSlot = () => {
    const newId = Math.max(...yogaSlots.map(slot => slot.id), 0) + 1;
    setYogaSlots([...yogaSlots, { id: newId, startTime: '9:00 am', endTime: '10:00 am' }]);
  };

  const removeYogaSlot = (id) => {
    setYogaSlots(yogaSlots.filter(slot => slot.id !== id));
  };

  const updateYogaSlot = (id, field, value) => {
    setYogaSlots(yogaSlots.map(slot => 
      slot.id === id ? { ...slot, [field]: value } : slot
    ));
  };

  const addZumbaSlot = () => {
    const newId = Math.max(...zumbaSlots.map(slot => slot.id), 0) + 1;
    setZumbaSlots([...zumbaSlots, { id: newId, startTime: '9:00 am', endTime: '10:00 am' }]);
  };

  const removeZumbaSlot = (id) => {
    setZumbaSlots(zumbaSlots.filter(slot => slot.id !== id));
  };

  const updateZumbaSlot = (id, field, value) => {
    setZumbaSlots(zumbaSlots.map(slot => 
      slot.id === id ? { ...slot, [field]: value } : slot
    ));
  };

  const handleUpdate = () => {
    console.log('Yoga slots:', yogaSlots);
    console.log('Zumba slots:', zumbaSlots);
    alert('Session schedules updated successfully!');
  };

  const handleBack = () => {
    navigate('/dashboard');
  };

  const renderTimeSlot = (slot, updateSlot, removeSlot, type) => (
    <div key={slot.id} className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 mb-4 animate-fade-in-left">
      <div className="flex items-center space-x-2 sm:space-x-4 flex-1">
        <select
          value={slot.startTime}
          onChange={(e) => updateSlot(slot.id, 'startTime', e.target.value)}
          className="flex-1 sm:min-w-[120px] px-3 sm:px-4 py-2 sm:py-3 border border-[#D9D9D9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#28A745] focus:border-transparent transition-all duration-200 font-poppins text-[#333333] bg-white shadow-[0_0_0_1px_#D9D9D9] text-sm sm:text-base"
        >
          {timeOptions.map(time => (
            <option key={time} value={time}>{time}</option>
          ))}
        </select>
        
        <div className="w-6 sm:w-8 h-px bg-[#D9D9D9] hidden sm:block"></div>
        <div className="w-full h-px bg-[#D9D9D9] sm:hidden"></div>
        
        <select
          value={slot.endTime}
          onChange={(e) => updateSlot(slot.id, 'endTime', e.target.value)}
          className="flex-1 sm:min-w-[120px] px-3 sm:px-4 py-2 sm:py-3 border border-[#D9D9D9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#28A745] focus:border-transparent transition-all duration-200 font-poppins text-[#333333] bg-white shadow-[0_0_0_1px_#D9D9D9] text-sm sm:text-base"
        >
          {timeOptions.map(time => (
            <option key={time} value={time}>{time}</option>
          ))}
        </select>
      </div>
      
      <div className="flex items-center justify-end space-x-2 sm:space-x-4">
        <button
          onClick={() => removeSlot(slot.id)}
          className="text-red-500 hover:text-red-700 transition-colors duration-200 hover:scale-110"
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
        
        <button
          onClick={type === 'yoga' ? addYogaSlot : addZumbaSlot}
          className="w-6 h-6 sm:w-8 sm:h-8 bg-[#28A745] text-white rounded-full flex items-center justify-center hover:bg-[#1e7e34] transition-all duration-200 hover:scale-110"
        >
          <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </button>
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
            <h1 className="font-poppins font-semibold text-[20px] sm:text-[31px] leading-[20px] tracking-normal text-[#474747] animate-bounce-in" style={{ animationDelay: '0.3s' }}>
              Yoga and Zumba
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
        <div className="px-4 sm:px-6 py-6 sm:py-8 animate-slide-up " style={{ animationDelay: '0.4s' }}>
          <div className="max-w-full text-left">
            {/* Yoga Section */}
            <div className="mb-8 sm:mb-12 animate-fade-in-left" style={{ animationDelay: '0.5s' }}>
              <h2 className="font-poppins font-semibold text-[24px] sm:text-[31px] leading-[35px] tracking-normal text-[#474747] mb-4 sm:mb-6">
                Yoga
              </h2>
              <div className="space-y-3 sm:space-y-4">
                {yogaSlots.map(slot => 
                  renderTimeSlot(slot, updateYogaSlot, removeYogaSlot, 'yoga')
                )}
              </div>
            </div>

            {/* Zumba Section */}
            <div className="mb-8 sm:mb-12 animate-fade-in-left" style={{ animationDelay: '0.7s' }}>
              <h2 className="font-poppins font-semibold text-[24px] sm:text-[31px] leading-[35px] tracking-normal text-[#474747] mb-4 sm:mb-6">
                Zumba
              </h2>
              <div className="space-y-3 sm:space-y-4">
                {zumbaSlots.map(slot => 
                  renderTimeSlot(slot, updateZumbaSlot, removeZumbaSlot, 'zumba')
                )}
              </div>
            </div>

            {/* Update Button */}
            <div className="flex justify-center animate-scale-in" style={{ animationDelay: '0.9s' }}>
              <button
                onClick={handleUpdate}
                className="bg-[#28A745] text-white py-3 sm:py-4 px-8 sm:px-12 rounded-lg font-poppins font-semibold text-[16px] sm:text-[18px] leading-[24px] tracking-normal hover:bg-[#1e7e34] focus:outline-none focus:ring-2 focus:ring-[#28A745] focus:ring-offset-2 transition-all duration-300 transform hover:scale-105 hover:shadow-xl animate-float w-full sm:w-auto"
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

export default YogaZumbaSession;
