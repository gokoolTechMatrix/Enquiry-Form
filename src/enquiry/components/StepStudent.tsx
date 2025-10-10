import React from 'react';
import { 
  Card, 
  CardContent, 
  Typography, 
  TextField, 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem,
  FormControlLabel,
  Radio,
  RadioGroup,
  FormHelperText,
  Grid,
  Divider
} from '@mui/material';
import { classAgeMap } from '../validation/schema';

interface StepStudentProps {
  formData: {
    firstName: string;
    middleName: string;
    lastName: string;
    dateOfBirth: string;
    gender: string;
    classApplying: string;
    currentSchool: string;
    specialNeeds: string;
    parentName: string;
    relationship: string;
    parentPhone: string;
    parentEmail: string;
    alternateContact: string;
    occupation: string;
    annualIncome: string;
  };
  errors: Record<string, string>;
  onChange: (field: string, value: string) => void;
  phoneVerified: boolean;
  verifiedPhone: string;
}

const StepStudent: React.FC<StepStudentProps> = ({ 
  formData, 
  errors, 
  onChange,
  phoneVerified,
  verifiedPhone
}) => {
  // Handle date of birth change
  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    onChange('dateOfBirth', value);
    
    // Check age validation when date changes
    if (value && formData.classApplying) {
      const dob = new Date(value);
      const age = Math.floor((new Date().getTime() - dob.getTime()) / (365.25 * 24 * 60 * 60 * 1000));
      const ageRange = classAgeMap[formData.classApplying];
      
      if (ageRange && (age < ageRange.min || age > ageRange.max)) {
        // We could show a warning here if needed
      }
    }
  };

  return (
    <Card style={{ 
      marginBottom: '24px',
      borderRadius: '20px',
      boxShadow: '0 6px 20px rgba(15,23,42,0.06)'
    }}>
      <CardContent>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          marginBottom: '16px' 
        }}>
          <div style={{ 
            width: '40px', 
            height: '40px', 
            borderRadius: '50%', 
            background: 'linear-gradient(135deg, #6EA8FE33, #F7B2D933)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: '12px'
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" stroke="#6EA8FE" strokeWidth="2"/>
              <path d="M20.59 22C20.59 18.13 16.74 15 12 15C7.26 15 3.41 18.13 3.41 22" stroke="#6EA8FE" strokeWidth="2" strokeLinecap="round"/>
              <path d="M16 7H18" stroke="#6EA8FE" strokeWidth="2" strokeLinecap="round"/>
              <path d="M6 7H8" stroke="#6EA8FE" strokeWidth="2" strokeLinecap="round"/>
              <path d="M9 10C9 10 9.75 11.5 12 11.5C14.25 11.5 15 10 15 10" stroke="#6EA8FE" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <Typography variant="h6" style={{ fontWeight: 600 }}>
            Student & Parent Details
          </Typography>
        </div>
        
        <Grid container spacing={3}>
          {/* Student Details Section */}
          <Grid size={12}>
            <Typography variant="subtitle1" gutterBottom style={{ fontWeight: 600, color: '#6EA8FE' }}>
              Student Information
            </Typography>
            <Divider style={{ marginBottom: '16px' }} />
          </Grid>
          
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField
              fullWidth
              label="First Name *"
              variant="outlined"
              value={formData.firstName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('firstName', e.target.value)}
              error={!!errors.firstName}
              helperText={errors.firstName}
            />
          </Grid>
          
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField
              fullWidth
              label="Middle Name"
              variant="outlined"
              value={formData.middleName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('middleName', e.target.value)}
              error={!!errors.middleName}
              helperText={errors.middleName}
            />
          </Grid>
          
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField
              fullWidth
              label="Last Name *"
              variant="outlined"
              value={formData.lastName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('lastName', e.target.value)}
              error={!!errors.lastName}
              helperText={errors.lastName}
            />
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              label="Date of Birth *"
              type="date"
              variant="outlined"
              value={formData.dateOfBirth}
              onChange={handleDateChange}
              error={!!errors.dateOfBirth}
              helperText={errors.dateOfBirth}
              InputLabelProps={{
                shrink: true,
              }}
            />
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl component="fieldset" error={!!errors.gender} fullWidth>
              <Typography variant="body1" gutterBottom>Gender</Typography>
              <RadioGroup
                row
                value={formData.gender}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('gender', e.target.value)}
              >
                <FormControlLabel value="Male" control={<Radio color="primary" />} label="Male" />
                <FormControlLabel value="Female" control={<Radio color="primary" />} label="Female" />
                <FormControlLabel value="Other" control={<Radio color="primary" />} label="Other" />
                <FormControlLabel value="Prefer not to say" control={<Radio color="primary" />} label="Prefer not to say" />
              </RadioGroup>
              {errors.gender && <FormHelperText>{errors.gender}</FormHelperText>}
            </FormControl>
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth variant="outlined" error={!!errors.classApplying}>
              <InputLabel>Class Applying For *</InputLabel>
              <Select
                value={formData.classApplying}
                onChange={(e: any) => onChange('classApplying', e.target.value as string)}
              >
                <MenuItem value="">
                  <em>Select Class</em>
                </MenuItem>
                <MenuItem value="Nursery">Nursery</MenuItem>
                <MenuItem value="LKG">LKG</MenuItem>
                <MenuItem value="UKG">UKG</MenuItem>
                <MenuItem value="1">Grade 1</MenuItem>
                <MenuItem value="2">Grade 2</MenuItem>
                <MenuItem value="3">Grade 3</MenuItem>
                <MenuItem value="4">Grade 4</MenuItem>
                <MenuItem value="5">Grade 5</MenuItem>
                <MenuItem value="6">Grade 6</MenuItem>
                <MenuItem value="7">Grade 7</MenuItem>
                <MenuItem value="8">Grade 8</MenuItem>
                <MenuItem value="9">Grade 9</MenuItem>
                <MenuItem value="10">Grade 10</MenuItem>
                <MenuItem value="11">Grade 11</MenuItem>
                <MenuItem value="12">Grade 12</MenuItem>
              </Select>
              {errors.classApplying && <FormHelperText>{errors.classApplying}</FormHelperText>}
            </FormControl>
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              label="Current/Previous School"
              variant="outlined"
              value={formData.currentSchool}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('currentSchool', e.target.value)}
              error={!!errors.currentSchool}
              helperText={errors.currentSchool}
            />
          </Grid>
          
          <Grid size={12}>
            <TextField
              fullWidth
              label="Special Needs / Learning Support"
              variant="outlined"
              multiline
              rows={3}
              value={formData.specialNeeds}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('specialNeeds', e.target.value)}
              error={!!errors.specialNeeds}
              helperText={errors.specialNeeds || "Please provide details if your child has any special needs"}
            />
          </Grid>
          
          {/* Parent Details Section */}
          <Grid size={12}>
            <Typography variant="subtitle1" gutterBottom style={{ fontWeight: 600, color: '#6EA8FE', marginTop: '16px' }}>
              Parent / Guardian Information
            </Typography>
            <Divider style={{ marginBottom: '16px' }} />
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              label="Full Name *"
              variant="outlined"
              value={formData.parentName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('parentName', e.target.value)}
              error={!!errors.parentName}
              helperText={errors.parentName}
            />
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth variant="outlined" error={!!errors.relationship}>
              <InputLabel>Relationship *</InputLabel>
              <Select
                value={formData.relationship}
                onChange={(e: any) => onChange('relationship', e.target.value as string)}
              >
                <MenuItem value="">
                  <em>Select Relationship</em>
                </MenuItem>
                <MenuItem value="Father">Father</MenuItem>
                <MenuItem value="Mother">Mother</MenuItem>
                <MenuItem value="Guardian">Guardian</MenuItem>
                <MenuItem value="Other">Other</MenuItem>
              </Select>
              {errors.relationship && <FormHelperText>{errors.relationship}</FormHelperText>}
            </FormControl>
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              label="Mobile *"
              variant="outlined"
              value={phoneVerified ? verifiedPhone : formData.parentPhone}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('parentPhone', e.target.value)}
              disabled={phoneVerified}
              error={!!errors.parentPhone}
              helperText={
                phoneVerified 
                  ? "Verified phone number (cannot be changed)" 
                  : errors.parentPhone || "Enter the same number as verified or a different one"
              }
            />
            {phoneVerified && (
              <FormHelperText>
                <a 
                  href="#" 
                  onClick={(e) => {
                    e.preventDefault();
                    onChange('parentPhone', '');
                  }}
                  style={{ textDecoration: 'underline', color: '#6EA8FE' }}
                >
                  Verify different number
                </a>
              </FormHelperText>
            )}
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              label="Email"
              type="email"
              variant="outlined"
              value={formData.parentEmail}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('parentEmail', e.target.value)}
              error={!!errors.parentEmail}
              helperText={errors.parentEmail}
            />
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              label="Alternate Contact"
              variant="outlined"
              value={formData.alternateContact}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('alternateContact', e.target.value)}
              error={!!errors.alternateContact}
              helperText={errors.alternateContact}
            />
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              label="Occupation"
              variant="outlined"
              value={formData.occupation}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('occupation', e.target.value)}
              error={!!errors.occupation}
              helperText={errors.occupation}
            />
          </Grid>
          
          <Grid size={12}>
            <FormControl fullWidth variant="outlined" error={!!errors.annualIncome}>
              <InputLabel>Annual Income Range</InputLabel>
              <Select
                value={formData.annualIncome}
                onChange={(e: any) => onChange('annualIncome', e.target.value as string)}
              >
                <MenuItem value="">
                  <em>Prefer not to disclose</em>
                </MenuItem>
                <MenuItem value="Below ₹2 Lakhs">Below ₹2 Lakhs</MenuItem>
                <MenuItem value="₹2 Lakhs - ₹5 Lakhs">₹2 Lakhs - ₹5 Lakhs</MenuItem>
                <MenuItem value="₹5 Lakhs - ₹10 Lakhs">₹5 Lakhs - ₹10 Lakhs</MenuItem>
                <MenuItem value="₹10 Lakhs - ₹20 Lakhs">₹10 Lakhs - ₹20 Lakhs</MenuItem>
                <MenuItem value="Above ₹20 Lakhs">Above ₹20 Lakhs</MenuItem>
              </Select>
              {errors.annualIncome && <FormHelperText>{errors.annualIncome}</FormHelperText>}
            </FormControl>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default StepStudent;