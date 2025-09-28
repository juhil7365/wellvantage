import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../store/authSlice';
import Input from '../components/Input';
import ImageSlider from '../components/ImageSlider';
import loginimg1 from '../images/loginimg1.png';
import loginimg2 from '../images/loginimg2.png';
import loginimg3 from '../images/loginimg3.png';
import logo from '../images/logo.png';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);

  // Slider images data
  const sliderImages = [
    {
      src: loginimg1,
      alt: "Gym Management",
      title: "More Members, More Revenue.",
      subtitle: "Smarter Gym Management."
    },
    {
      src: loginimg2,
      alt: "Payment Automation",
      title: "Automate Payments, Retain Members",
      subtitle: "Effortlessly"
    },
    {
      src: loginimg3,
      alt: "Gym Management",
      title: "More Members, More Revenue.",
      subtitle: "Smarter Gym Management."
    }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      try {
        const result = await dispatch(loginUser({
          email: formData.email,
          password: formData.password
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
    <div className="min-h-screen flex flex-col lg:flex-row font-poppins overflow-hidden">
      {/* Top Section - Image Slider (Mobile) / Left Side (Desktop) */}
      <div className="w-full lg:w-1/2 relative animate-fade-in-left">
        <ImageSlider images={sliderImages} autoSlideInterval={6000} />
      </div>

      {/* Bottom Section - Login Form (Mobile) / Right Side (Desktop) */}
      <div className="w-full lg:w-1/2 bg-[#FFFFFF] flex items-center justify-center p-4 sm:p-6 lg:p-8 animate-fade-in-right">
        <div className="w-full max-w-md">
          {/* Welcome Text */}
          <div className="text-center mb-6 sm:mb-8 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <p className="text-[#28A745] mb-2 font-poppins font-bold text-2xl sm:text-3xl lg:text-4xl leading-[35px] tracking-normal text-center animate-bounce-in" style={{ animationDelay: '0.5s' }}>
              Welcome to
            </p>
            <div className="flex items-center justify-center mb-4 sm:mb-6 animate-scale-in" style={{ animationDelay: '0.7s' }}>
              <img 
                src={logo} 
                alt="GymApp Logo" 
                className="object-contain opacity-100 w-[200px] h-[47px] sm:w-[250px] sm:h-[59px] lg:w-[294px] lg:h-[69.43px]"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mb-6 sm:mb-8 space-y-3 sm:space-y-4">
            <button
              onClick={() => navigate('/signup')}
              className="w-full bg-[#28A745] text-white py-3 sm:py-4 px-4 rounded-lg font-medium hover:bg-[#1e7e34] focus:outline-none focus:ring-2 focus:ring-[#28A745] focus:ring-offset-2 transition-all duration-300 transform hover:scale-105 hover:shadow-lg animate-slide-up text-sm sm:text-base"
              style={{ animationDelay: '0.9s' }}
            >
              Gym Owner - Sign Up
            </button>
            <button
              onClick={() => navigate('/email-login')}
              className="w-full text-[#333333] py-2 sm:py-3 px-4 font-medium hover:text-[#28A745] transition-all duration-300 transform hover:scale-105 animate-slide-up text-sm sm:text-base"
              style={{ animationDelay: '1.1s' }}
            >
              Log In
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;
