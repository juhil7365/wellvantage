import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setAuthMethod, nextStep } from '../../store/signupSlice';
import logoBig from '../../images/logoBig.png';

const SignupStep1 = () => {
  const dispatch = useDispatch();
  const { formData } = useSelector((state) => state.signup);

  const handleAuthMethod = (method) => {
    dispatch(setAuthMethod(method));
    dispatch(nextStep());
  };

  const handleContinue = () => {
    dispatch(nextStep());
  };

  return (
    <div className="min-h-screen flex font-poppins">
      {/* Left Side - Green Background (Hidden on mobile) */}
      <div className="hidden sm:flex w-1/2 bg-[#28A745] flex-col items-center justify-center relative">
        {/* Back Arrow */}
        <button 
          onClick={() => window.history.back()}
          className="absolute top-8 left-8 text-white hover:text-gray-200 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Logo */}
        <div className="text-center">
          <div className="mb-6">
            <img 
              src={logoBig} 
              alt="GymApp Logo" 
              className="mx-auto object-contain w-[200px] h-auto"
            />
          </div>
        </div>
      </div>

      {/* Right Side - Sign Up Form */}
      <div className="w-full sm:w-1/2 bg-[#FFFFFF] flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile Back Arrow */}
          <button 
            onClick={() => window.history.back()}
            className="sm:hidden absolute top-8 left-8 text-[#333333] hover:text-[#28A745] transition-colors z-10"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Mobile Logo */}
          <div className="text-center mb-8 sm:hidden">
            <img 
              src={logoBig} 
              alt="GymApp Logo" 
              className="mx-auto object-contain w-[150px] h-auto mb-6"
            />
          </div>

          <div className="text-center mb-12">
            <h2 className="text-[#333333] mb-6 font-poppins font-semibold text-[31px] leading-[35px] tracking-normal text-center">
              Sign Up
            </h2>
            <p className="text-[#666666] font-poppins font-semibold text-[25px] leading-[35px] tracking-normal text-center">
              Welcome! Manage, Track and Grow your Gym with GymApp.
            </p>
          </div>

          {/* Social Login Buttons */}
          <div className="space-y-4 mb-8">
            <button
              onClick={() => handleAuthMethod('google')}
              className="w-full flex items-center justify-center px-4 py-3 border border-[#D9D9D9] rounded-lg bg-white hover:bg-gray-50 transition-colors font-poppins font-medium text-[25px] leading-[24px] tracking-normal"
            >
              <svg 
                className="mr-3 opacity-100 w-[31.44px] h-[33px]" 
                viewBox="0 0 24 24"
              >
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span className="text-[#333333]">Continue with Google</span>
            </button>

            <button
              onClick={() => handleAuthMethod('apple')}
              className="w-full flex items-center justify-center px-4 py-3 border border-[#D9D9D9] rounded-lg bg-white hover:bg-gray-50 transition-colors font-poppins font-medium text-[25px] leading-[24px] tracking-normal"
            >
              <svg 
                className="mr-3 opacity-100 w-[31.44px] h-[33px]" 
                fill="currentColor" 
                viewBox="0 0 24 24"
              >
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <span className="text-[#333333]">Continue with Apple</span>
            </button>
          </div>

          {/* OR Separator */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#D9D9D9]"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-[#666666]">OR</span>
            </div>
          </div>

          {/* Continue Button */}
          <button
            onClick={handleContinue}
            className="w-full bg-[#333333] text-white py-4 px-4 rounded-lg hover:bg-[#555555] focus:outline-none focus:ring-2 focus:ring-[#333333] focus:ring-offset-2 transition-all duration-200 font-poppins font-medium text-[25px] leading-[24px] tracking-normal"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignupStep1;
