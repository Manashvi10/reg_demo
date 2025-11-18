import React from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  List, 
  ListItem, 
  ListItemText, 
  Divider,
  Chip
} from '@mui/material';
import { useForm } from '../../context/FormContext';

const Step4FinalPreview = () => {
  const { formData } = useForm();

  const formatServiceType = (type) => {
    switch(type) {
      case '1on1': return '1:1 Class';
      case 'group': return 'Group Class';
      case 'doubt': return 'Doubt Solving';
      default: return type;
    }
  };

  const formatTiming = (timing) => {
    switch(timing) {
      case 'morning': return 'Morning (8 AM - 12 PM)';
      case 'afternoon': return 'Afternoon (12 PM - 4 PM)';
      case 'evening': return 'Evening (4 PM - 8 PM)';
      default: return timing;
    }
  };

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', p: 3 }}>
      <Typography variant="h5" gutterBottom align="center" sx={{ mb: 4 }}>
        Review Your Information
      </Typography>
      
      <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
        <Typography variant="h6" color="primary" gutterBottom>
          Basic Details
        </Typography>
        <Divider sx={{ mb: 2 }} />
        <List>
          <ListItem>
            <ListItemText 
              primary="Full Name" 
              secondary={formData.studentName || 'Not provided'} 
            />
          </ListItem>
          <ListItem>
            <ListItemText 
              primary="Email" 
              secondary={formData.email || 'Not provided'} 
            />
          </ListItem>
          <ListItem>
            <ListItemText 
              primary="Phone" 
              secondary={formData.phone || 'Not provided'} 
            />
          </ListItem>
          <ListItem>
            <ListItemText 
              primary="City" 
              secondary={formData.city || 'Not provided'} 
            />
          </ListItem>
        </List>
      </Paper>

      <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
        <Typography variant="h6" color="primary" gutterBottom>
          Academic Preferences
        </Typography>
        <Divider sx={{ mb: 2 }} />
        <List>
          <ListItem>
            <ListItemText 
              primary="Grade Level" 
              secondary={formData.grade || 'Not provided'} 
            />
          </ListItem>
          <ListItem>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              <Typography variant="body2" color="text.secondary" sx={{ mr: 1 }}>
                Subjects:
              </Typography>
              {formData.subjects?.length > 0 ? (
                formData.subjects.map((subject, index) => (
                  <Chip key={index} label={subject} size="small" />
                ))
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No subjects selected
                </Typography>
              )}
            </Box>
          </ListItem>
        </List>
      </Paper>

      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h6" color="primary" gutterBottom>
          Service Selection
        </Typography>
        <Divider sx={{ mb: 2 }} />
        <List>
          <ListItem>
            <ListItemText 
              primary="Service Type" 
              secondary={formatServiceType(formData.serviceType) || 'Not provided'} 
            />
          </ListItem>
          <ListItem>
            <ListItemText 
              primary="Preferred Timing" 
              secondary={formatTiming(formData.preferredTiming) || 'Not provided'} 
            />
          </ListItem>
        </List>
      </Paper>

      <Typography variant="body2" color="text.secondary" sx={{ mt: 3, textAlign: 'center' }}>
        Please review all the information before submitting. You can go back to edit any details if needed.
      </Typography>
    </Box>
  );
};

export default Step4FinalPreview;
