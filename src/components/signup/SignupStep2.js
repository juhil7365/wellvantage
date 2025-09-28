import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateFormData, nextStep, prevStep, setPhoneVerified, setPrivacyPolicyAccepted } from '../../store/signupSlice';
import Input from '../Input';
import logoBig from '../../images/logoBig.png';

const SignupStep2 = () => {
  const dispatch = useDispatch();
  const { formData } = useSelector((state) => state.signup);
  const [otp, setOtp] = useState(['', '', '', '']);

  const handleInputChange = (field, value) => {
    dispatch(updateFormData({ [field]: value }));
  };

  const handleOtpChange = (index, value) => {
    // Only allow single digits
    if (value.length > 1) {
      value = value.slice(-1); // Take only the last character
    }
    
    // Only allow numbers
    if (value && !/^\d$/.test(value)) {
      return;
    }
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    
    // Auto-focus next input if current input has a value
    if (value && index < 3) {
      const nextInput = document.getElementById(`phone-otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
    
    // Auto-verify if all digits are filled
    if (newOtp.every(digit => digit !== '') && newOtp.join('') === '1234') {
      setTimeout(() => {
        dispatch(setPhoneVerified(true));
      }, 300);
    }
  };

  const handleKeyDown = (index, e) => {
    // Handle backspace
    if (e.key === 'Backspace') {
      if (!otp[index] && index > 0) {
        // If current input is empty, move to previous input
        const prevInput = document.getElementById(`phone-otp-${index - 1}`);
        if (prevInput) prevInput.focus();
      } else if (otp[index]) {
        // Clear current input
        const newOtp = [...otp];
        newOtp[index] = '';
        setOtp(newOtp);
      }
    }
    // Handle arrow keys
    else if (e.key === 'ArrowLeft' && index > 0) {
      const prevInput = document.getElementById(`phone-otp-${index - 1}`);
      if (prevInput) prevInput.focus();
    } else if (e.key === 'ArrowRight' && index < 3) {
      const nextInput = document.getElementById(`phone-otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text');
    const digits = pastedData.replace(/\D/g, '').slice(0, 4); // Only numbers, max 4 digits
    
    if (digits.length === 4) {
      const newOtp = digits.split('');
      setOtp(newOtp);
      
      // Focus on the last input
      const lastInput = document.getElementById('phone-otp-3');
      if (lastInput) lastInput.focus();
      
      // Auto-verify if OTP is correct
      if (digits === '1234') {
        setTimeout(() => {
          dispatch(setPhoneVerified(true));
        }, 300);
      }
    }
  };

  const handleVerifyPhone = () => {
    // Simulate phone verification
    dispatch(setPhoneVerified(true));
  };

  const handlePrivacyPolicyChange = (e) => {
    dispatch(setPrivacyPolicyAccepted(e.target.checked));
  };

  const handleNext = () => {
    if (formData.privacyPolicyAccepted) {
      dispatch(nextStep());
    }
  };

  const handlePrev = () => {
    dispatch(prevStep());
  };

  return (
    <div className="h-screen flex font-poppins overflow-hidden">
      {/* Left Side - Green Background (Hidden on mobile) */}
      <div className="hidden sm:flex w-1/2 bg-[#28A745] flex-col items-center justify-center relative">
        {/* Back Arrow */}
        <button 
          onClick={handlePrev}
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

      {/* Right Side - Details Form */}
      <div className="w-full sm:w-1/2 bg-[#FFFFFF] flex flex-col p-8 overflow-y-auto">
        <div className="w-full max-w-md mx-auto">
          {/* Mobile Back Arrow */}
          <button 
            onClick={handlePrev}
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

          <div className="text-left mb-12">
            <h2 className="text-[#333333] mb-6 font-poppins font-semibold text-[31px] leading-[35px] tracking-normal text-center">Details</h2>
            <p className="text-[#666666] font-poppins font-semibold text-[18px] leading-[24px] tracking-normal mb-2 text-left">
              Let's build your gym's digital HQ! ⭐
            </p>
            <p className="text-[#666666] font-poppins font-semibold text-[15px] leading-[24px] tracking-normal text-left">
              Enter your name, address & contact so we can tailor everything for your business.
            </p>
          </div>

          <div className="space-y-6">
            {/* Gym Name */}
            <Input
              label="Gym Name*"
              type="text"
              name="gymName"
              value={formData.gymName}
              onChange={(e) => handleInputChange('gymName', e.target.value)}
              placeholder="Enter your gym name"
              required
            />

            {/* Owner First Name */}
            <div>
              <Input
                label="Gym Owner's First Name*"
                type="text"
                name="ownerFirstName"
                value={formData.ownerFirstName}
                onChange={(e) => handleInputChange('ownerFirstName', e.target.value)}
                placeholder="Enter first name"
                required
              />
              <p className="text-xs text-[#666666] mt-1">(will have access to all features of the app)</p>
            </div>

            {/* Last Name */}
            <Input
              label="Last Name*"
              type="text"
              name="ownerLastName"
              value={formData.ownerLastName}
              onChange={(e) => handleInputChange('ownerLastName', e.target.value)}
              placeholder="Enter last name"
              required
            />

            {/* Address Line 1 */}
            <Input
              label="Address Line 1*"
              type="text"
              name="addressLine1"
              value={formData.addressLine1}
              onChange={(e) => handleInputChange('addressLine1', e.target.value)}
              placeholder="Enter address line 1"
              required
            />

            {/* Address Line 2 */}
            <Input
              label="Address Line 2"
              type="text"
              name="addressLine2"
              value={formData.addressLine2}
              onChange={(e) => handleInputChange('addressLine2', e.target.value)}
              placeholder="Enter address line 2"
            />

            {/* City */}
            <Input
              label="City*"
              type="text"
              name="city"
              value={formData.city}
              onChange={(e) => handleInputChange('city', e.target.value)}
              placeholder="Enter city"
              required
            />

            {/* State */}
            <Input
              label="State*"
              type="text"
              name="state"
              value={formData.state}
              onChange={(e) => handleInputChange('state', e.target.value)}
              placeholder="Enter state"
              required
            />

            {/* Country */}
            <Input
              label="Country*"
              type="text"
              name="country"
              value={formData.country}
              onChange={(e) => handleInputChange('country', e.target.value)}
              placeholder="Enter country"
              required
            />

            {/* Phone Number */}
            <div>
              <label className="block font-poppins font-medium text-[20px] leading-[24px] tracking-normal text-[#737373] mb-2 text-left">Phone Number</label>
              <div className="flex space-x-2">
                <select className="px-3 h-[55px] border border-[#D9D9D9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#28A745] bg-white shadow-[0_0_0_1px_#D9D9D9]">
                  <option value="+91">+91</option>
                  <option value="+1">+1</option>
                  <option value="+44">+44</option>
                </select>
                <input
                  type="tel"
                  value={formData.phoneNumber}
                  onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                  placeholder="Enter phone number"
                  className="flex-1 px-3 h-[55px] border border-[#D9D9D9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#28A745] bg-white shadow-[0_0_0_1px_#D9D9D9]"
                />
                <button
                  onClick={handleVerifyPhone}
                  className="px-4 h-[55px] bg-[#28A745] text-white rounded-lg hover:bg-[#1e7e34] transition-colors font-medium"
                >
                  Verify
                </button>
              </div>
              
              {/* OTP Input */}
              {formData.phoneVerified && (
                <div className="mt-4">
                  <p className="text-sm text-[#666666] mb-2">Enter OTP sent to your phone:</p>
                  <div className="flex space-x-2 justify-center">
                    {otp.map((digit, index) => (
                      <input
                        key={index}
                        id={`phone-otp-${index}`}
                        type="text"
                        maxLength="1"
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                        onPaste={(e) => handlePaste(e)}
                        className="w-12 h-12 text-center border border-[#D9D9D9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#28A745] focus:border-transparent text-base font-semibold"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Privacy Policy */}
            <div className="flex items-start space-x-2">
              <input
                type="checkbox"
                id="privacyPolicy"
                checked={formData.privacyPolicyAccepted}
                onChange={handlePrivacyPolicyChange}
                className="mt-1 w-4 h-4 text-[#28A745] border-[#D9D9D9] rounded focus:ring-[#28A745]"
              />
              <label htmlFor="privacyPolicy" className="font-poppins font-medium text-[20px] leading-[24px] tracking-normal text-[#737373] text-left">
                I agree to the{' '}
                <a href="#" className="text-[#28A745] hover:underline">Privacy Policy</a>.
              </label>
            </div>
          </div>

          {/* Next Button */}
          <button
            onClick={handleNext}
            disabled={!formData.privacyPolicyAccepted}
            className="w-full mt-12 bg-[#28A745] text-white py-4 px-4 rounded-lg font-medium hover:bg-[#1e7e34] focus:outline-none focus:ring-2 focus:ring-[#28A745] focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignupStep2;
