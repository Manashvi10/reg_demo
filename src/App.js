import React from 'react';
import { ThemeProvider, CssBaseline, Container, Box, Stepper, Step, StepLabel, Button, Typography, Paper } from '@mui/material';
import { FormProvider, useForm } from './context/FormContext';
import Step1BasicDetails from './components/FormSteps/Step1BasicDetails';
import Step2AcademicPrefs from './components/FormSteps/Step2AcademicPrefs';
import Step3ServiceSelection from './components/FormSteps/Step3ServiceSelection';
import Step4FinalPreview from './components/FormSteps/Step4FinalPreview';
import theme from './styles/theme';

const steps = ['Basic Details', 'Academic Preferences', 'Service Selection', 'Review & Submit'];


function App() {

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <FormProvider>
        <FormContent />
      </FormProvider>
    </ThemeProvider>


  );
}


function FormContent() {
  const { currentStep, nextStep, prevStep, validateStep, formData } = 
  useForm();

  const handleNext = () => {
    if (validateStep(currentStep)) {
      nextStep();
    }
  };

  const handleBack = () => {
    prevStep();
  };

  const handleSubmit = () => {
    
    console.log('Form submitted:', formData);
    alert('Form submitted successfully!');

    
  };

  const getStepContent = (step) => {
    switch (step) {
      case 1:
        return <Step1BasicDetails />;
      case 2:
        return <Step2AcademicPrefs />;
      case 3:
        return <Step3ServiceSelection />;
      case 4:
        return <Step4FinalPreview />;
      default:
        return 'Unknown step';
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: theme.palette.background.default,
        py: 4,
      }}
    >
      <Container maxWidth="md">
        <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
          <Typography variant="h4" component="h1" align="center" gutterBottom>
            Student Registration
          </Typography>
          <Typography variant="subtitle1" align="center" color="text.secondary" paragraph>
            Please fill in your details to complete the registration
          </Typography>
          
          <Stepper activeStep={currentStep - 1} alternativeLabel sx={{ mb: 4 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {getStepContent(currentStep)}

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
            <Button
              disabled={currentStep === 1}
              onClick={handleBack}
              variant="outlined"
            >
              Back
            </Button>
            
            {currentStep < steps.length ? (
              <Button
                variant="contained"
                onClick={handleNext}
              >
                Next
              </Button>
            ) : (
              <Button
                variant="contained"
                color="primary"
                onClick={handleSubmit}
              >
                Submit
              </Button>
            )}
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}

export default App;
