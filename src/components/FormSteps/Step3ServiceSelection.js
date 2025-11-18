import React from 'react';
import { 
  Box, 
  Typography, 
  FormControl, 
  FormLabel, 
  RadioGroup, 
  FormControlLabel, 
  Radio,
  FormHelperText
} from '@mui/material';
import { useForm } from '../../context/FormContext';

const serviceTypes = [
  { value: '1on1', label: '1:1 Class' },
  { value: 'group', label: 'Group Class' },
  { value: 'doubt', label: 'Doubt Solving' },
];

const timeSlots = [
  { value: 'morning', label: 'Morning (8 AM - 12 PM)' },
  { value: 'afternoon', label: 'Afternoon (12 PM - 4 PM)' },
  { value: 'evening', label: 'Evening (4 PM - 8 PM)' },
];

const Step3ServiceSelection = () => {
  const { formData, updateFormData, formErrors } = useForm();

  const handleServiceChange = (event) => {
    updateFormData({ serviceType: event.target.value });
  };

  const handleTimeChange = (event) => {
    updateFormData({ preferredTiming: event.target.value });
  };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Service Selection
      </Typography>
      
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <FormControl component="fieldset" error={!!formErrors.serviceType}>
          <FormLabel component="legend" required>Service Interested In</FormLabel>
          <RadioGroup
            aria-label="service-type"
            name="service-type"
            value={formData.serviceType || ''}
            onChange={handleServiceChange}
          >
            {serviceTypes.map((service) => (
              <FormControlLabel
                key={service.value}
                value={service.value}
                control={<Radio />}
                label={service.label}
              />
            ))}
          </RadioGroup>
          {formErrors.serviceType && (
            <FormHelperText>{formErrors.serviceType}</FormHelperText>
          )}
        </FormControl>
        
        <FormControl component="fieldset" error={!!formErrors.preferredTiming}>
          <FormLabel component="legend" required>Preferred Timing</FormLabel>
          <RadioGroup
            aria-label="preferred-timing"
            name="preferred-timing"
            value={formData.preferredTiming || ''}
            onChange={handleTimeChange}
          >
            {timeSlots.map((slot) => (
              <FormControlLabel
                key={slot.value}
                value={slot.value}
                control={<Radio />}
                label={slot.label}
              />
            ))}
          </RadioGroup>
          {formErrors.preferredTiming && (
            <FormHelperText>{formErrors.preferredTiming}</FormHelperText>
          )}
        </FormControl>
      </Box>
    </Box>
  );
};

export default Step3ServiceSelection;
