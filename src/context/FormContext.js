import React, { createContext, useState, useContext } from 'react';

const FormContext = createContext();

export const FormProvider = ({ children }) => {
  const [formData, setFormData] = useState({
    // Step 1
    studentName: '',
    email: '',
    phone: '',
    city: '',

    // Step 2
    subjects: [],
    grade: '',

    // Step 3
    serviceType: '',
    preferredTiming: '',
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [formErrors, setFormErrors] = useState({});

  // Update form data
  const updateFormData = (data) => {
    setFormData(prev => ({
      ...prev,
      ...data
    }));
  };

  // Handle next step
  const nextStep = () => setCurrentStep(prev => prev + 1);

  // Handle previous step
  const prevStep = () => setCurrentStep(prev => prev - 1);

  // Jump to specific step
  const goToStep = (step) => setCurrentStep(step);

  // Validate current step
  const validateStep = (step) => {
    const errors = {};

    if (step === 1) {
      if (!formData.studentName.trim()) errors.studentName = 'Name is required';
      if (!formData.email.trim()) {
        errors.email = 'Email is required';
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        errors.email = 'Email is invalid';
      }
      if (!formData.phone.trim()) {
        errors.phone = 'Phone number is required';
      } else if (!/^\d{10}$/.test(formData.phone)) {
        errors.phone = 'Phone number must be 10 digits';
      }
      if (!formData.city.trim()) errors.city = 'City is required';
    }
    else if (step === 2) {
      if (formData.subjects.length === 0) {
        errors.subjects = 'Select at least one subject';
      }
      if (!formData.grade) {
        errors.grade = 'Please select a grade';
      }
    }
    else if (step === 3) {
      if (!formData.serviceType) {
        errors.serviceType = 'Please select a service type';
      }
      if (!formData.preferredTiming) {
        errors.preferredTiming = 'Please select a preferred timing';
      }
    }


    setFormErrors(errors);
    if (Object.keys(errors).length === 0) {
      return true;   
    } else {
      return false;  
    }
   
  };

  return (
    <FormContext.Provider
      value={{
        formData,
        updateFormData,
        currentStep,
        nextStep,
        prevStep,
        goToStep,
        totalSteps: 4,
        formErrors,
        validateStep
      }}
    >
      {children}
    </FormContext.Provider>
  );
};

export const useForm = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useForm must be used within a FormProvider');
  }
  return context;
};
