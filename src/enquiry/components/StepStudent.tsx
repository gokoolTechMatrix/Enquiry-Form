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
  verifiedPhone: string;
}

const StepStudent: React.FC<StepStudentProps> = ({ 
  formData, 
  errors, 
  onChange,
  verifiedPhone
}) => {
  // Extract country code and phone number
  const extractPhoneParts = (fullPhone: string) => {
    if (!fullPhone) return { countryCode: '+91', phoneNumber: '' };
    
    // Check for known country codes (sorted by length descending to match longer codes first)
    const countryCodes = ['+971', '+65', '+81', '+33', '+49', '+61', '+44', '+1', '+91'];
    for (const code of countryCodes) {
      if (fullPhone.startsWith(code)) {
        return { countryCode: code, phoneNumber: fullPhone.slice(code.length) };
      }
    }
    
    // Default to +91 if no match
    return { countryCode: '+91', phoneNumber: fullPhone.startsWith('+91') ? fullPhone.slice(3) : fullPhone };
  };
  
  // Handle parent phone change
  const handleParentPhoneChange = (countryCode: string, phoneNumber: string) => {
    onChange('parentPhone', `${countryCode}${phoneNumber}`);
  };
  
  // Handle alternate contact change
  const handleAlternateContactChange = (countryCode: string, phoneNumber: string) => {
    onChange('alternateContact', `${countryCode}${phoneNumber}`);
  };
  
  const { countryCode: parentCountryCode, phoneNumber: parentPhoneNumber } = extractPhoneParts(formData.parentPhone);
  const { countryCode: alternateCountryCode, phoneNumber: alternatePhoneNumber } = extractPhoneParts(formData.alternateContact);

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
      marginBottom: '16px',
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(15,23,42,0.06)'
    }}>
      <CardContent style={{ padding: '16px' }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          marginBottom: '12px' 
        }}>
          <div style={{ 
            width: '32px', 
            height: '32px', 
            borderRadius: '50%', 
            background: 'linear-gradient(135deg, #6EA8FE33, #F7B2D933)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: '8px'
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" stroke="#6EA8FE" strokeWidth="2"/>
              <path d="M20.59 22C20.59 18.13 16.74 15 12 15C7.26 15 3.41 18.13 3.41 22" stroke="#6EA8FE" strokeWidth="2" strokeLinecap="round"/>
              <path d="M16 7H18" stroke="#6EA8FE" strokeWidth="2" strokeLinecap="round"/>
              <path d="M6 7H8" stroke="#6EA8FE" strokeWidth="2" strokeLinecap="round"/>
              <path d="M9 10C9 10 9.75 11.5 12 11.5C14.25 11.5 15 10 15 10" stroke="#6EA8FE" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <Typography variant="h6" style={{ fontWeight: 600, fontSize: '1.1rem' }}>
            Student & Parent Details
          </Typography>
        </div>
        
        <Grid container spacing={1.5}>
          {/* Student Details Section */}
          <Grid size={12}>
            <Typography variant="subtitle2" gutterBottom style={{ fontWeight: 600, color: '#6EA8FE', fontSize: '0.9rem' }}>
              Student Information
            </Typography>
            <Divider style={{ marginBottom: '12px' }} />
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              label="First Name *"
              variant="outlined"
              value={formData.firstName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('firstName', e.target.value)}
              error={!!errors.firstName}
              helperText={errors.firstName}
              size="small"
              InputProps={{ style: { fontSize: '0.875rem' } }}
              InputLabelProps={{ style: { fontSize: '0.875rem' } }}
            />
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              label="Middle Name"
              variant="outlined"
              value={formData.middleName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('middleName', e.target.value)}
              error={!!errors.middleName}
              helperText={errors.middleName}
              size="small"
              InputProps={{ style: { fontSize: '0.875rem' } }}
              InputLabelProps={{ style: { fontSize: '0.875rem' } }}
            />
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              label="Last Name *"
              variant="outlined"
              value={formData.lastName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('lastName', e.target.value)}
              error={!!errors.lastName}
              helperText={errors.lastName}
              size="small"
              InputProps={{ style: { fontSize: '0.875rem' } }}
              InputLabelProps={{ style: { fontSize: '0.875rem' } }}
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
                style: { fontSize: '0.875rem' }
              }}
              size="small"
              inputProps={{ style: { fontSize: '0.875rem' } }}
            />
          </Grid>
          
          <Grid size={{ xs: 12 }}>
            <FormControl component="fieldset" error={!!errors.gender} fullWidth>
              <Typography variant="body2" gutterBottom style={{ fontSize: '0.875rem' }}>Gender</Typography>
              <RadioGroup
                row
                value={formData.gender}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('gender', e.target.value)}
              >
                <FormControlLabel value="Male" control={<Radio color="primary" size="small" />} label={<span style={{ fontSize: '0.8rem' }}>Male</span>} />
                <FormControlLabel value="Female" control={<Radio color="primary" size="small" />} label={<span style={{ fontSize: '0.8rem' }}>Female</span>} />
                <FormControlLabel value="Other" control={<Radio color="primary" size="small" />} label={<span style={{ fontSize: '0.8rem' }}>Other</span>} />
                <FormControlLabel value="Prefer not to say" control={<Radio color="primary" size="small" />} label={<span style={{ fontSize: '0.8rem' }}>Prefer not to say</span>} />
              </RadioGroup>
              {errors.gender && <FormHelperText style={{ fontSize: '0.75rem' }}>{errors.gender}</FormHelperText>}
            </FormControl>
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth variant="outlined" error={!!errors.classApplying} size="small">
              <InputLabel style={{ fontSize: '0.875rem' }}>Class Applying For *</InputLabel>
              <Select
                value={formData.classApplying}
                onChange={(e: any) => onChange('classApplying', e.target.value as string)}
                label="Class Applying For *"
                size="small"
                MenuProps={{
                  PaperProps: {
                    style: {
                      maxHeight: 200,
                    },
                  },
                }}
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
              {errors.classApplying && <FormHelperText style={{ fontSize: '0.75rem' }}>{errors.classApplying}</FormHelperText>}
            </FormControl>
          </Grid>
          
          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              label="Current School"
              variant="outlined"
              value={formData.currentSchool}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('currentSchool', e.target.value)}
              error={!!errors.currentSchool}
              helperText={errors.currentSchool}
              size="small"
              InputProps={{ style: { fontSize: '0.875rem' } }}
              InputLabelProps={{ style: { fontSize: '0.875rem' } }}
            />
          </Grid>
          
          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              label="Any Special Needs or Medical Conditions"
              variant="outlined"
              multiline
              rows={3}
              value={formData.specialNeeds}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('specialNeeds', e.target.value)}
              error={!!errors.specialNeeds}
              helperText={errors.specialNeeds || "Please mention any special needs or medical conditions that we should be aware of"}
              size="small"
              InputProps={{ style: { fontSize: '0.875rem' } }}
              InputLabelProps={{ style: { fontSize: '0.875rem' } }}
            />
          </Grid>
          
          {/* Parent Details Section */}
          <Grid size={12}>
            <Typography variant="subtitle2" gutterBottom style={{ fontWeight: 600, color: '#6EA8FE', marginTop: '12px', fontSize: '0.9rem' }}>
              Parent/Guardian Information
            </Typography>
            <Divider style={{ marginBottom: '12px' }} />
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              label="Parent/Guardian Name *"
              variant="outlined"
              value={formData.parentName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('parentName', e.target.value)}
              error={!!errors.parentName}
              helperText={errors.parentName}
              size="small"
              InputProps={{ style: { fontSize: '0.875rem' } }}
              InputLabelProps={{ style: { fontSize: '0.875rem' } }}
            />
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth variant="outlined" error={!!errors.relationship} size="small">
              <InputLabel style={{ fontSize: '0.875rem' }}>Relationship to Student *</InputLabel>
              <Select
                value={formData.relationship}
                onChange={(e: any) => onChange('relationship', e.target.value as string)}
                label="Relationship to Student *"
                size="small"
              >
                <MenuItem value="">
                  <em>Select Relationship</em>
                </MenuItem>
                <MenuItem value="Father">Father</MenuItem>
                <MenuItem value="Mother">Mother</MenuItem>
                <MenuItem value="Guardian">Guardian</MenuItem>
                <MenuItem value="Other">Other</MenuItem>
              </Select>
              {errors.relationship && <FormHelperText style={{ fontSize: '0.75rem' }}>{errors.relationship}</FormHelperText>}
            </FormControl>
          </Grid>
          
          <Grid size={{ xs: 12 }}>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <FormControl variant="outlined" error={!!errors.parentPhone} style={{ width: '100px' }} size="small">
                <InputLabel style={{ fontSize: '0.875rem' }}>Code</InputLabel>
                <Select
                  value={parentCountryCode}
                  onChange={(e: any) => {
                    const countryCode = e.target.value as string;
                    handleParentPhoneChange(countryCode, parentPhoneNumber);
                  }}
                  label="Code"
                  size="small"
                >
                  <MenuItem value="+91">🇮🇳 +91 (India)</MenuItem>
                  <MenuItem value="+1">🇺🇸 +1 (USA)</MenuItem>
                  <MenuItem value="+44">🇬🇧 +44 (UK)</MenuItem>
                  <MenuItem value="+61">🇦🇺 +61 (Australia)</MenuItem>
                  <MenuItem value="+1">🇨🇦 +1 (Canada)</MenuItem>
                  <MenuItem value="+49">🇩🇪 +49 (Germany)</MenuItem>
                  <MenuItem value="+33">🇫🇷 +33 (France)</MenuItem>
                  <MenuItem value="+81">🇯🇵 +81 (Japan)</MenuItem>
                  <MenuItem value="+65">🇸🇬 +65 (Singapore)</MenuItem>
                  <MenuItem value="+971">🇦🇪 +971 (UAE)</MenuItem>
                </Select>
              </FormControl>
              <TextField
                fullWidth
                label="Phone Number *"
                variant="outlined"
                value={parentPhoneNumber}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  const phoneNumber = e.target.value.replace(/\D/g, '');
                  handleParentPhoneChange(parentCountryCode, phoneNumber);
                }}
                error={!!errors.parentPhone}
                helperText={errors.parentPhone || "Enter your mobile number"}
                size="small"
                InputProps={{ style: { fontSize: '0.875rem' } }}
                InputLabelProps={{ style: { fontSize: '0.875rem' } }}
              />
            </div>
            <Typography variant="caption" display="block" style={{ marginTop: '4px', color: '#666' }}>
              Kindly use mobile number with country code (example +91)
            </Typography>
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              label="Email Address"
              type="email"
              variant="outlined"
              value={formData.parentEmail}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('parentEmail', e.target.value)}
              error={!!errors.parentEmail}
              helperText={errors.parentEmail || "We'll use this to send important updates"}
              size="small"
              InputProps={{ style: { fontSize: '0.875rem' } }}
              InputLabelProps={{ style: { fontSize: '0.875rem' } }}
            />
          </Grid>
          
          <Grid size={{ xs: 12 }}>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <FormControl variant="outlined" error={!!errors.alternateContact} style={{ width: '100px' }} size="small">
                <InputLabel style={{ fontSize: '0.875rem' }}>Code</InputLabel>
                <Select
                  value={alternateCountryCode}
                  onChange={(e: any) => {
                    const countryCode = e.target.value as string;
                    handleAlternateContactChange(countryCode, alternatePhoneNumber);
                  }}
                  label="Code"
                  size="small"
                >
                  <MenuItem value="+91">🇮🇳 +91 (India)</MenuItem>
                  <MenuItem value="+1">🇺🇸 +1 (USA)</MenuItem>
                  <MenuItem value="+44">🇬🇧 +44 (UK)</MenuItem>
                  <MenuItem value="+61">🇦🇺 +61 (Australia)</MenuItem>
                  <MenuItem value="+1">🇨🇦 +1 (Canada)</MenuItem>
                  <MenuItem value="+49">🇩🇪 +49 (Germany)</MenuItem>
                  <MenuItem value="+33">🇫🇷 +33 (France)</MenuItem>
                  <MenuItem value="+81">🇯🇵 +81 (Japan)</MenuItem>
                  <MenuItem value="+65">🇸🇬 +65 (Singapore)</MenuItem>
                  <MenuItem value="+971">🇦🇪 +971 (UAE)</MenuItem>
                </Select>
              </FormControl>
              <TextField
                fullWidth
                label="Alternate Contact"
                variant="outlined"
                value={alternatePhoneNumber}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  const phoneNumber = e.target.value.replace(/\D/g, '');
                  handleAlternateContactChange(alternateCountryCode, phoneNumber);
                }}
                error={!!errors.alternateContact}
                helperText={errors.alternateContact || "Enter alternate contact number"}
                size="small"
                InputProps={{ style: { fontSize: '0.875rem' } }}
                InputLabelProps={{ style: { fontSize: '0.875rem' } }}
              />
            </div>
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
              size="small"
              InputProps={{ style: { fontSize: '0.875rem' } }}
              InputLabelProps={{ style: { fontSize: '0.875rem' } }}
            />
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth variant="outlined" error={!!errors.annualIncome} size="small">
              <InputLabel style={{ color: 'rgba(0, 0, 0, 0.6)', fontSize: '0.875rem' }}>Select Annual Income</InputLabel>
              <Select
                value={formData.annualIncome || ''}
                onChange={(e: any) => onChange('annualIncome', e.target.value as string)}
                displayEmpty
                renderValue={(selected) => {
                  if (selected === '' || !selected) {
                    return <em style={{ color: 'rgba(0, 0, 0, 0.6)', fontSize: '0.875rem' }}>Select Annual Income</em>;
                  }
                  return <span style={{ color: 'black', fontSize: '0.875rem' }}>{selected}</span>;
                }}
                size="small"
                MenuProps={{
                  PaperProps: {
                    style: {
                      maxHeight: 200,
                    },
                  },
                }}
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
              {errors.annualIncome && <FormHelperText style={{ fontSize: '0.75rem' }}>{errors.annualIncome}</FormHelperText>}
            </FormControl>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default StepStudent;