import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../store/authSlice';

const EmailLogin = () => {
  const [formData, setFormData] = useState({
    email: '',
    passcode: ['', '', '', '', '', '']
  });
  const [errors, setErrors] = useState({});
  const [showPasscode, setShowPasscode] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setFormData(prev => ({
      ...prev,
      email: value
    }));
    if (errors.email) {
      setErrors(prev => ({
        ...prev,
        email: ''
      }));
    }
  };

  const handlePasscodeChange = (index, value) => {
    // Only allow single digits
    if (value.length > 1) {
      value = value.slice(-1); // Take only the last character
    }
    
    // Only allow numbers
    if (value && !/^\d$/.test(value)) {
      return;
    }
    
    const newPasscode = [...formData.passcode];
    newPasscode[index] = value;
    setFormData(prev => ({
      ...prev,
      passcode: newPasscode
    }));
    
    // Auto-focus next input if current input has a value
    if (value && index < 5) {
      const nextInput = document.getElementById(`passcode-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
    
    // Check if all 6 digits are filled and auto-submit
    const updatedPasscode = newPasscode.join('');
    if (updatedPasscode.length === 6) {
      // Auto-submit after a short delay
      setTimeout(() => {
        handleAutoSubmit(updatedPasscode);
      }, 300);
    }
  };

  const handleAutoSubmit = async (passcode) => {
    try {
      const result = await dispatch(loginUser({
        email: formData.email,
        passcode: passcode
      }));

      if (loginUser.fulfilled.match(result)) {
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Login error:', error);
      setErrors({ passcode: 'Invalid passcode. Please try again.' });
    }
  };

  const handleKeyDown = (index, e) => {
    // Handle backspace
    if (e.key === 'Backspace') {
      if (!formData.passcode[index] && index > 0) {
        // If current input is empty, move to previous input
        const prevInput = document.getElementById(`passcode-${index - 1}`);
        if (prevInput) prevInput.focus();
      } else if (formData.passcode[index]) {
        // Clear current input
        const newPasscode = [...formData.passcode];
        newPasscode[index] = '';
        setFormData(prev => ({
          ...prev,
          passcode: newPasscode
        }));
      }
    }
    // Handle arrow keys
    else if (e.key === 'ArrowLeft' && index > 0) {
      const prevInput = document.getElementById(`passcode-${index - 1}`);
      if (prevInput) prevInput.focus();
    } else if (e.key === 'ArrowRight' && index < 5) {
      const nextInput = document.getElementById(`passcode-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text');
    const digits = pastedData.replace(/\D/g, '').slice(0, 6); // Only numbers, max 6 digits
    
    if (digits.length === 6) {
      const newPasscode = digits.split('');
      setFormData(prev => ({
        ...prev,
        passcode: newPasscode
      }));
      
      // Focus on the last input
      const lastInput = document.getElementById('passcode-5');
      if (lastInput) lastInput.focus();
      
      // Auto-submit after a short delay
      setTimeout(() => {
        handleAutoSubmit(digits);
      }, 300);
    }
  };

  const handleGetOTP = () => {
    if (!formData.email) {
      setErrors({ email: 'Email is required' });
      return;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setErrors({ email: 'Email is invalid' });
      return;
    }
    setShowPasscode(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (showPasscode) {
      const passcode = formData.passcode.join('');
      if (passcode.length !== 6) {
        setErrors({ passcode: 'Please enter complete passcode' });
        return;
      }
      
      try {
        const result = await dispatch(loginUser({
          email: formData.email,
          passcode: passcode
        }));

        if (loginUser.fulfilled.match(result)) {
          navigate('/dashboard');
        }
      } catch (error) {
        console.error('Login error:', error);
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row font-poppins">
      {/* Left Side - Logo Section */}
      <div className="w-full lg:w-2/5 bg-[#28A745] flex flex-col items-center justify-center p-6 sm:p-8 relative min-h-[40vh] lg:min-h-screen">
        {/* Back Button */}
        <button 
          onClick={() => navigate('/')}
          className="absolute top-4 sm:top-6 left-4 sm:left-6 text-black hover:text-gray-700 transition-colors"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Logo */}
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-orange-400 to-yellow-500 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 shadow-lg">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white rounded-xl flex items-center justify-center">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-orange-400 to-yellow-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-xl sm:text-2xl">👤</span>
              </div>
            </div>
          </div>
          <h1 className="text-[#333333] font-bold text-xl sm:text-2xl">Wellvantage</h1>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-3/5 bg-white flex flex-col justify-center p-4 sm:p-6 lg:p-8">
        <div className="max-w-md mx-auto w-full">
          {/* Title */}
          <h2 className="text-[#333333] font-bold text-xl sm:text-2xl mb-6 sm:mb-8">Login</h2>

          <form onSubmit={handleSubmit}>
            {/* Email Section */}
            <div className="mb-4 sm:mb-6">
              <label className="block text-[#333333] text-sm font-medium mb-2">Email Address</label>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                <input
                  type="email"
                  value={formData.email}
                  onChange={handleEmailChange}
                  className="flex-1 px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#28A745] focus:border-transparent text-sm sm:text-base"
                  placeholder="Enter your email"
                />
                <button
                  type="button"
                  onClick={handleGetOTP}
                  className="bg-[#28A745] text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium hover:bg-[#1e7e34] transition-colors whitespace-nowrap text-sm sm:text-base"
                >
                  Get OTP
                </button>
              </div>
              {errors.email && <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.email}</p>}
            </div>

            {/* Passcode Section */}
            {showPasscode && (
              <div className="mb-4 sm:mb-6">
                <label className="block text-[#333333] text-sm font-medium mb-2">Passcode</label>
                <div className="flex gap-1 sm:gap-2 justify-center">
                  {formData.passcode.map((digit, index) => (
                    <input
                      key={index}
                      id={`passcode-${index}`}
                      type="text"
                      maxLength="1"
                      value={digit}
                      onChange={(e) => handlePasscodeChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      onPaste={(e) => handlePaste(e)}
                      className="w-10 h-10 sm:w-12 sm:h-12 text-center border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#28A745] focus:border-transparent text-base sm:text-lg font-semibold"
                    />
                  ))}
                </div>
                {errors.passcode && <p className="text-red-500 text-xs sm:text-sm mt-1 text-center">{errors.passcode}</p>}
              </div>
            )}

            {/* OR Divider */}
            <div className="relative my-4 sm:my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-xs sm:text-sm">
                <span className="px-2 bg-white text-gray-500">OR</span>
              </div>
            </div>

            {/* Social Login Buttons */}
            <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
              <button
                type="button"
                className="w-full flex items-center justify-center gap-2 sm:gap-3 py-2 sm:py-3 px-3 sm:px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm sm:text-base"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span className="text-[#333333] font-medium">Continue with Google</span>
              </button>

              <button
                type="button"
                className="w-full flex items-center justify-center gap-2 sm:gap-3 py-2 sm:py-3 px-3 sm:px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm sm:text-base"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="black">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                <span className="text-[#333333] font-medium">Continue with Apple</span>
              </button>
            </div>

            {/* Sign Up Link */}
            <div className="text-center">
              <Link to="/signup" className="text-blue-500 hover:text-blue-600 transition-colors text-sm sm:text-base">
                Sign Up
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EmailLogin;
