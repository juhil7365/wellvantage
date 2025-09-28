import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentStep: 1,
  totalSteps: 4,
  formData: {
    // Step 1: Social Auth
    authMethod: null, // 'google', 'apple', 'email'
    
    // Step 2: Details
    gymName: '',
    ownerFirstName: '',
    ownerLastName: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    country: '',
    phoneNumber: '',
    phoneVerified: false,
    privacyPolicyAccepted: false,
    
    // Step 3: Email
    email: '',
    emailVerified: false,
    
    // Step 4: Complete
    completed: false
  },
  loading: false,
  error: null
};

const signupSlice = createSlice({
  name: 'signup',
  initialState,
  reducers: {
    // Navigation
    nextStep: (state) => {
      if (state.currentStep < state.totalSteps) {
        state.currentStep += 1;
      }
    },
    prevStep: (state) => {
      if (state.currentStep > 1) {
        state.currentStep -= 1;
      }
    },
    goToStep: (state, action) => {
      state.currentStep = action.payload;
    },
    
    // Form data updates
    updateFormData: (state, action) => {
      state.formData = { ...state.formData, ...action.payload };
    },
    
    // Auth method selection
    setAuthMethod: (state, action) => {
      state.formData.authMethod = action.payload;
    },
    
    // Phone verification
    setPhoneVerified: (state, action) => {
      state.formData.phoneVerified = action.payload;
    },
    
    // Email verification
    setEmailVerified: (state, action) => {
      state.formData.emailVerified = action.payload;
    },
    
    // Privacy policy
    setPrivacyPolicyAccepted: (state, action) => {
      state.formData.privacyPolicyAccepted = action.payload;
    },
    
    // Loading states
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    
    // Error handling
    setError: (state, action) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    
    // Reset signup
    resetSignup: () => initialState,
    
    // Complete signup
    completeSignup: (state) => {
      state.formData.completed = true;
      state.currentStep = state.totalSteps;
    }
  }
});

export const {
  nextStep,
  prevStep,
  goToStep,
  updateFormData,
  setAuthMethod,
  setPhoneVerified,
  setEmailVerified,
  setPrivacyPolicyAccepted,
  setLoading,
  setError,
  clearError,
  resetSignup,
  completeSignup
} = signupSlice.actions;

export default signupSlice.reducer;
