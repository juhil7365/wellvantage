import React from 'react';

const Input = ({ 
  type = 'text', 
  placeholder = '', 
  value = '', 
  onChange = () => {}, 
  className = '', 
  label = '',
  error = '',
  required = false,
  disabled = false,
  ...props 
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block font-poppins font-medium text-[20px] leading-[24px] tracking-normal text-[#737373] mb-2 text-left">
          {label}
          {/* {required && <span className="text-red-500 ml-1">*</span>} */}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`
          w-full px-3 border border-[#D9D9D9] rounded-lg 
          focus:outline-none focus:ring-2 focus:ring-[#28A745] focus:border-transparent
          transition-all duration-200 ease-in-out
          font-poppins text-[#333333] placeholder-[#999999] bg-white
          h-[55px] shadow-[0_0_0_1px_#D9D9D9]
          ${error ? 'border-red-500 focus:ring-red-500' : ''}
          ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}
          ${className}
        `}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-500 font-poppins">{error}</p>
      )}
    </div>
  );
};

export default Input;
