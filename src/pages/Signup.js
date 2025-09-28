import React from 'react';
import { useSelector } from 'react-redux';
import SignupStep1 from '../components/signup/SignupStep1';
import SignupStep2 from '../components/signup/SignupStep2';
import SignupStep3 from '../components/signup/SignupStep3';
import SignupStep4 from '../components/signup/SignupStep4';

const Signup = () => {
  const { currentStep } = useSelector((state) => state.signup);

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <SignupStep1 />;
      case 2:
        return <SignupStep2 />;
      case 3:
        return <SignupStep3 />;
      case 4:
        return <SignupStep4 />;
      default:
        return <SignupStep1 />;
    }
  };

  return (
    <div className="min-h-screen">
      {renderStep()}
    </div>
  );
};

export default Signup;
