import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem, 
  FormGroup, 
  FormControlLabel, 
  Checkbox, 
  FormHelperText 
} from '@mui/material';
import { useForm } from '../../context/FormContext';

const subjects = [
  'Mathematics',
  'Science',
  'English',
  'Social Studies',
  'Computer Science',
  'Physics',
  'Chemistry',
  'Biology',
  'History',
  'Geography',
];

const grades = [
  "Grade 1",
  "Grade 2",
  "Grade 3",
  "Grade 4",
  "Grade 5",
  "Grade 6",
  "Grade 7",
  "Grade 8",
  "Grade 9",
  "Grade 10",
  "Grade 11",
  "Grade 12"
];

const Step2AcademicPrefs = () => {
  const { formData, updateFormData, formErrors } = useForm();
  const [selectedSubjects, setSelectedSubjects] = useState(formData.subjects);

  const handleSubjectChange = (event) => {
    const value = event.target.value;
    setSelectedSubjects(value);
    updateFormData({ subjects: value });
  };

  const handleGradeChange = (event) => {
    updateFormData({ grade: event.target.value });
  };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Academic Preferences
      </Typography>
      
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <FormControl fullWidth error={!!formErrors.subjects}>
          <InputLabel id="subjects-label">Subjects of Interest</InputLabel>
          <Select
            labelId="subjects-label"
            id="subjects"
            label="Subjects of Interest"
            multiple
            value={selectedSubjects}
            onChange={handleSubjectChange}
            renderValue={(selected) => selected.join(', ')}
            required
          >
            {subjects.map((subject) => (
              <MenuItem key={subject} value={subject}>
                <Checkbox checked={selectedSubjects.includes(subject)} />
                {subject}
              </MenuItem>
            ))}
          </Select>
          {formErrors.subjects && (
            <FormHelperText>{formErrors.subjects}</FormHelperText>
          )}
          <FormHelperText>Select all that apply</FormHelperText>
        </FormControl>
        
        <FormControl fullWidth error={!!formErrors.grade}>
          <InputLabel id="grade-label">Grade Level</InputLabel>
          <Select
            labelId="grade-label"
            id="grade"
            value={formData.grade || ''}
            label="Grade Level"
            onChange={handleGradeChange}
            required
          >
            {grades.map((grade) => (
              <MenuItem key={grade} value={grade}>
                {grade}
              </MenuItem>
            ))}
          </Select>
          {formErrors.grade && (
            <FormHelperText>{formErrors.grade}</FormHelperText>
          )}
        </FormControl>
      </Box>
    </Box>
  );
};

export default Step2AcademicPrefs;
