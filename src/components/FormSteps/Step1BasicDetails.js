import React from 'react';
import { TextField, Box, Typography } from '@mui/material';
import { useForm } from '../../context/FormContext';

const Step1BasicDetails = () => {
  const { formData, updateFormData, formErrors } = useForm();

  
  function handleChange(e) {
  const name = e.target.name;
  const value = e.target.value;

  updateFormData({
    [name]: value
  });
}


  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Basic Details
      </Typography>
      
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <TextField
          fullWidth
          label="Student Name"
          name="studentName"
          value={formData.studentName}
          onChange={handleChange}
          error={!!formErrors.studentName}
          helperText={formErrors.studentName}
          variant="outlined"
          required
        />
        
        <TextField
          fullWidth
          label="Email Address"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          error={!!formErrors.email}
          helperText={formErrors.email}
          variant="outlined"
          required
        />
        
        <TextField
          fullWidth
          label="Phone Number"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          error={!!formErrors.phone}
          helperText={formErrors.phone || '10-digit number'}
          variant="outlined"
          required
        />
        
        <TextField
          fullWidth
          label="City"
          name="city"
          value={formData.city}
          onChange={handleChange}
          error={!!formErrors.city}
          helperText={formErrors.city}
          variant="outlined"
          required
        />
      </Box>
    </Box>
  );
};

export default Step1BasicDetails;
