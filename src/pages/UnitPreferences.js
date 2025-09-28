import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../store/authSlice';
import { useSidebar } from '../contexts/SidebarContext';
import Layout from '../components/Layout';

const UnitPreferences = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { toggleSidebar } = useSidebar();
  
  const [activeTab, setActiveTab] = useState('Help');
  const [expandedFAQ, setExpandedFAQ] = useState('what-is-wellvantage');

  const tabs = ['Notification', 'Messages', 'Help'];

  const faqs = [
    {
      id: 'what-is-wellvantage',
      question: 'What is WellVantage?',
      answer: 'WellVantage is your all-in-one fitness and wellness companion – track workouts, meditate, log meals, and stay on top of your health with smart insights.'
    },
    {
      id: 'gym-membership',
      question: 'Do I need a gym membership to use the app?',
      answer: 'No, you don\'t need a gym membership to use WellVantage. Our app provides workouts, meal tracking, and wellness features that you can use anywhere.'
    },
    {
      id: 'meal-tracking',
      question: 'How Does meal tracking work?',
      answer: 'Meal tracking in WellVantage allows you to log your daily meals, track calories, and monitor your nutrition goals with our comprehensive food database.'
    },
    {
      id: 'premium-features',
      question: 'What do I get with Premium?',
      answer: 'Premium users get unlimited access to all features, advanced analytics, personalized meal plans, workout recommendations, and priority customer support.'
    },
    {
      id: 'data-security',
      question: 'Is my data secure?',
      answer: 'Yes, we take data security seriously. All your personal information and health data are encrypted and stored securely, following industry best practices.'
    }
  ];

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const toggleFAQ = (faqId) => {
    setExpandedFAQ(expandedFAQ === faqId ? null : faqId);
  };

  const handleBack = () => {
    navigate('/dashboard');
  };

  const renderFAQItem = (faq, index) => (
    <div 
      key={faq.id}
      className="mb-3 sm:mb-4 animate-fade-in-left"
      style={{ animationDelay: `${0.6 + (index * 0.1)}s` }}
    >
      <button
        onClick={() => toggleFAQ(faq.id)}
        className="w-full text-left p-3 sm:p-4 bg-[#F6F6F8] rounded-lg shadow-[0px_3px_3px_0px_#73737340] hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-poppins font-semibold text-[16px] sm:text-[18px] leading-[22px] tracking-normal text-[#474747] pr-2">
            {faq.question}
          </h3>
          <div className="ml-2 sm:ml-4 flex-shrink-0">
            {expandedFAQ === faq.id ? (
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#28A745]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
            ) : (
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#666666]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            )}
          </div>
        </div>
        {expandedFAQ === faq.id && (
          <div className="mt-3 sm:mt-4 animate-slide-up">
            <p className="font-poppins font-medium text-[14px] sm:text-[16px] leading-[20px] tracking-normal text-[#666666]">
              {faq.answer}
            </p>
          </div>
        )}
      </button>
    </div>
  );

  const renderHelpContent = () => (
    <div className="animate-fade-in-left" style={{ animationDelay: '0.5s' }}>
      <h2 className="font-poppins font-semibold text-[20px] sm:text-[24px] leading-[28px] tracking-normal text-[#474747] mb-6 sm:mb-8">
        Help And Support
      </h2>
      
      <div className="mb-6 sm:mb-8">
        <h3 className="font-poppins font-semibold text-[18px] sm:text-[20px] leading-[24px] tracking-normal text-[#474747] mb-4 sm:mb-6">
          FAQS
        </h3>
        <div className="space-y-3 sm:space-y-4">
          {faqs.map((faq, index) => renderFAQItem(faq, index))}
        </div>
      </div>

      <div className="space-y-3 sm:space-y-4 animate-fade-in-left" style={{ animationDelay: '1.1s' }}>
        <a 
          href="#" 
          className="block font-poppins font-medium text-[14px] sm:text-[16px] leading-[20px] tracking-normal text-[#28A745] hover:text-[#1e7e34] transition-colors duration-200 hover:underline"
        >
          Terms & Privacy Policy
        </a>
        <a 
          href="#" 
          className="block font-poppins font-medium text-[14px] sm:text-[16px] leading-[20px] tracking-normal text-[#28A745] hover:text-[#1e7e34] transition-colors duration-200 hover:underline"
        >
          Request Account Disablement/ Data Deletion
        </a>
      </div>
    </div>
  );

  const renderNotificationContent = () => (
    <div className="animate-fade-in-left" style={{ animationDelay: '0.5s' }}>
      <h2 className="font-poppins font-semibold text-[20px] sm:text-[24px] leading-[28px] tracking-normal text-[#474747] mb-6 sm:mb-8">
        Notification Settings
      </h2>
      <p className="font-poppins font-medium text-[14px] sm:text-[16px] leading-[20px] tracking-normal text-[#666666]">
        Manage your notification preferences here.
      </p>
    </div>
  );

  const renderMessagesContent = () => (
    <div className="animate-fade-in-left" style={{ animationDelay: '0.5s' }}>
      <h2 className="font-poppins font-semibold text-[20px] sm:text-[24px] leading-[28px] tracking-normal text-[#474747] mb-6 sm:mb-8">
        Messages
      </h2>
      <p className="font-poppins font-medium text-[14px] sm:text-[16px] leading-[20px] tracking-normal text-[#666666]">
        View and manage your messages here.
      </p>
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
              Help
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

        {/* Tabs */}
        <div className="px-4 sm:px-6 py-3 sm:py-4 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <div className="flex space-x-4 sm:space-x-8 border-b border-[#D9D9D9] overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                className={`pb-2 sm:pb-3 font-poppins font-medium text-[14px] sm:text-[16px] leading-[20px] tracking-normal transition-colors duration-200 whitespace-nowrap ${
                  activeTab === tab
                    ? 'text-[#28A745] border-b-2 border-[#28A745]'
                    : 'text-[#666666] hover:text-[#474747]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="px-4 sm:px-6 py-6 sm:py-8">
          <div className="max-w-full">
            {activeTab === 'Help' && renderHelpContent()}
            {activeTab === 'Notification' && renderNotificationContent()}
            {activeTab === 'Messages' && renderMessagesContent()}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default UnitPreferences;
