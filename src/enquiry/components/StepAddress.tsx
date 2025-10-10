import React from 'react';
import { 
  Card, 
  CardContent, 
  Typography, 
  TextField, 
  FormControl, 
  InputLabel, 
  Select, 
  SelectChangeEvent,
  MenuItem,
  FormControlLabel,
  Checkbox,
  FormHelperText,
  Grid,
  Divider
} from '@mui/material';

interface StepAddressProps {
  formData: {
    addressLine: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
    academicSession: string;
    branch: string;
    transportRequired: boolean;
    hostelRequired: boolean;
    referralSource: string;
    referralDetails: string;
    consent: boolean;
    whatsappUpdates: boolean;
  };
  errors: Record<string, string>;
  onChange: (field: string, value: string | boolean) => void;
}

const StepAddress: React.FC<StepAddressProps> = ({ 
  formData, 
  errors, 
  onChange
}) => {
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
              <path d="M12 2C8.13401 2 5 5.13401 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13401 15.866 2 12 2Z" stroke="#6EA8FE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 11C13.6569 11 15 9.65685 15 8C15 6.34315 13.6569 5 12 5C10.3431 5 9 6.34315 9 8C9 9.65685 10.3431 11 12 11Z" stroke="#6EA8FE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <Typography variant="h6" style={{ fontWeight: 600 }}>
            Address & Preferences
          </Typography>
        </div>
        
        <Grid container spacing={2}>
          {/* Address Section */}
          <Grid size={{ xs: 12 }}>
            <Typography variant="subtitle1" gutterBottom style={{ fontWeight: 600, color: '#6EA8FE' }}>
              Address
            </Typography>
            <Divider style={{ marginBottom: '16px' }} />
          </Grid>
          
          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              label="Address Line *"
              variant="outlined"
              value={formData.addressLine}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('addressLine', e.target.value)}
              error={!!errors.addressLine}
              helperText={errors.addressLine}
            />
          </Grid>
          
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField
              fullWidth
              label="City *"
              variant="outlined"
              value={formData.city}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('city', e.target.value)}
              error={!!errors.city}
              helperText={errors.city}
            />
          </Grid>
          
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField
              fullWidth
              label="State *"
              variant="outlined"
              value={formData.state}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('state', e.target.value)}
              error={!!errors.state}
              helperText={errors.state}
            />
          </Grid>
          
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField
              fullWidth
              label="Pincode *"
              variant="outlined"
              value={formData.pincode}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                const value = e.target.value.replace(/\D/g, '').slice(0, 6);
                onChange('pincode', value);
              }}
              error={!!errors.pincode}
              helperText={errors.pincode}
              inputProps={{ maxLength: 6 }}
            />
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              label="Country *"
              variant="outlined"
              value={formData.country}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('country', e.target.value)}
              error={!!errors.country}
              helperText={errors.country}
              disabled
            />
          </Grid>
          
          {/* Preferences Section */}
          <Grid size={{ xs: 12 }}>
            <Typography variant="subtitle1" gutterBottom style={{ fontWeight: 600, color: '#6EA8FE', marginTop: '16px' }}>
              Preferences
            </Typography>
            <Divider style={{ marginBottom: '16px' }} />
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth variant="outlined" error={!!errors.academicSession}>
              <InputLabel>Academic Session *</InputLabel>
              <Select
                value={formData.academicSession}
                onChange={(e: SelectChangeEvent<string>) => onChange('academicSession', e.target.value as string)}
              >
                <MenuItem value="">
                  <em>Select Session</em>
                </MenuItem>
                <MenuItem value="2024-25">2024-25</MenuItem>
                <MenuItem value="2025-26">2025-26</MenuItem>
              </Select>
              {errors.academicSession && <FormHelperText>{errors.academicSession}</FormHelperText>}
            </FormControl>
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth variant="outlined" error={!!errors.branch}>
              <InputLabel>Branch/Campus *</InputLabel>
              <Select
                value={formData.branch}
                onChange={(e: SelectChangeEvent<string>) => onChange('branch', e.target.value as string)}
              >
                <MenuItem value="">
                  <em>Select Branch</em>
                </MenuItem>
                <MenuItem value="Main">Main Campus</MenuItem>
                <MenuItem value="East Wing">East Wing</MenuItem>
                <MenuItem value="City Campus">City Campus</MenuItem>
              </Select>
              {errors.branch && <FormHelperText>{errors.branch}</FormHelperText>}
            </FormControl>
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.transportRequired}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('transportRequired', e.target.checked)}
                  color="primary"
                />
              }
              label="Transport Required?"
            />
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.hostelRequired}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('hostelRequired', e.target.checked)}
                  color="primary"
                />
              }
              label="Hostel Required?"
            />
          </Grid>
          
          {/* Referral Section */}
          <Grid size={{ xs: 12 }}>
            <Typography variant="subtitle1" gutterBottom style={{ fontWeight: 600, color: '#6EA8FE', marginTop: '16px' }}>
              How did you hear about us?
            </Typography>
            <Divider style={{ marginBottom: '16px' }} />
          </Grid>
          
          <Grid size={{ xs: 12 }}>
            <FormControl fullWidth variant="outlined" error={!!errors.referralSource}>
              <InputLabel>Please Select *</InputLabel>
              <Select
                value={formData.referralSource}
                onChange={(e: SelectChangeEvent<string>) => onChange('referralSource', e.target.value as string)}
              >
                <MenuItem value="">
                  <em>Select Source</em>
                </MenuItem>
                <MenuItem value="Website">School Website</MenuItem>
                <MenuItem value="Walk-in">Walk-in</MenuItem>
                <MenuItem value="Referral">Referral</MenuItem>
                <MenuItem value="Social">Social Media</MenuItem>
                <MenuItem value="Campaign">Marketing Campaign</MenuItem>
                <MenuItem value="Other">Other</MenuItem>
              </Select>
              {errors.referralSource && <FormHelperText>{errors.referralSource}</FormHelperText>}
            </FormControl>
          </Grid>
          
          {formData.referralSource === 'Other' && (
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                label="Please Specify *"
                variant="outlined"
                value={formData.referralDetails}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('referralDetails', e.target.value)}
                error={!!errors.referralDetails}
                helperText={errors.referralDetails}
              />
            </Grid>
          )}
          
          {/* Consent Section */}
          <Grid size={{ xs: 12 }}>
            <Typography variant="subtitle1" gutterBottom style={{ fontWeight: 600, color: '#6EA8FE', marginTop: '16px' }}>
              Consent & Preferences
            </Typography>
            <Divider style={{ marginBottom: '16px' }} />
          </Grid>
          
          <Grid size={{ xs: 12 }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.consent}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('consent', e.target.checked)}
                  color="primary"
                />
              }
              label="I authorize the school to contact me for admission updates and confirm that all information provided is accurate."
              style={{ alignItems: 'flex-start' }}
            />
            {errors.consent && <FormHelperText error>{errors.consent}</FormHelperText>}
          </Grid>
          
          <Grid size={{ xs: 12 }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.whatsappUpdates}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('whatsappUpdates', e.target.checked)}
                  color="primary"
                />
              }
              label="I would like to receive updates on WhatsApp"
            />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default StepAddress;