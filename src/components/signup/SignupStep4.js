import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { completeSignup, resetSignup } from '../../store/signupSlice';
import { signupUser } from '../../store/authSlice';
import logoBig from '../../images/logoBig.png';

const SignupStep4 = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { formData } = useSelector((state) => state.signup);

  const handleComplete = async () => {
    try {
      // Create user account with collected data
      const result = await dispatch(signupUser({
        name: `${formData.ownerFirstName} ${formData.ownerLastName}`,
        email: formData.email,
        password: 'temp-password', // In real app, this would be set earlier
        gymData: {
          gymName: formData.gymName,
          address: {
            line1: formData.addressLine1,
            line2: formData.addressLine2,
            city: formData.city,
            state: formData.state,
            country: formData.country
          },
          phoneNumber: formData.phoneNumber,
          phoneVerified: formData.phoneVerified
        }
      }));

      if (signupUser.fulfilled.match(result)) {
        dispatch(completeSignup());
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Signup completion error:', error);
    }
  };

  const handleStartOver = () => {
    dispatch(resetSignup());
  };

  return (
    <div className="h-screen flex font-poppins overflow-hidden">
      {/* Left Side - Green Background (Hidden on mobile) */}
      <div className="hidden sm:flex w-1/2 bg-[#28A745] flex-col items-center justify-center relative">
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

      {/* Right Side - Completion */}
      <div className="w-full sm:w-1/2 bg-[#FFFFFF] flex flex-col p-8 overflow-y-auto">
        <div className="w-full max-w-md text-center mx-auto">
          {/* Mobile Logo */}
          <div className="text-center mb-8 sm:hidden">
            <img 
              src={logoBig} 
              alt="GymApp Logo" 
              className="mx-auto object-contain w-[150px] h-auto mb-6"
            />
          </div>
          <div className="mb-8">
            {/* Success Icon */}
            <div className="w-16 h-16 bg-[#28A745] rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>

            <h2 className="text-3xl font-bold text-[#333333] mb-4">Welcome to GymApp!</h2>
            <p className="text-[#666666] text-sm leading-relaxed mb-6">
              Your account has been created successfully. You can now start managing your gym with our comprehensive tools.
            </p>

            {/* Account Summary */}
            <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
              <h3 className="font-semibold text-[#333333] mb-3">Account Summary:</h3>
              <div className="space-y-2 text-sm">
                <div><span className="font-medium">Gym:</span> {formData.gymName}</div>
                <div><span className="font-medium">Owner:</span> {formData.ownerFirstName} {formData.ownerLastName}</div>
                <div><span className="font-medium">Email:</span> {formData.email}</div>
                <div><span className="font-medium">Phone:</span> {formData.phoneNumber}</div>
                <div><span className="font-medium">Location:</span> {formData.city}, {formData.state}</div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <button
              onClick={handleComplete}
              className="w-full bg-[#28A745] text-white py-3 px-4 rounded-lg font-medium hover:bg-[#1e7e34] focus:outline-none focus:ring-2 focus:ring-[#28A745] focus:ring-offset-2 transition-all duration-200"
            >
              Get Started
            </button>
            
            <button
              onClick={handleStartOver}
              className="w-full text-[#666666] py-2 px-4 font-medium hover:text-[#333333] transition-colors"
            >
              Start Over
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupStep4;
