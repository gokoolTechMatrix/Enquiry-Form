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
              <path d="M12 2C8.13401 2 5 5.13401 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13401 15.866 2 12 2Z" stroke="#6EA8FE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 11C13.6569 11 15 9.65685 15 8C15 6.34315 13.6569 5 12 5C10.3431 5 9 6.34315 9 8C9 9.65685 10.3431 11 12 11Z" stroke="#6EA8FE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <Typography variant="h6" style={{ fontWeight: 600, fontSize: '1.1rem' }}>
            Address & Preferences
          </Typography>
        </div>
        
        <Grid container spacing={1.5}>
          {/* Address Section */}
          <Grid size={{ xs: 12 }}>
            <Typography variant="subtitle2" gutterBottom style={{ fontWeight: 600, color: '#6EA8FE', fontSize: '0.9rem' }}>
              Address
            </Typography>
            <Divider style={{ marginBottom: '12px' }} />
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
              size="small"
              InputProps={{ style: { fontSize: '0.875rem' } }}
              InputLabelProps={{ style: { fontSize: '0.875rem' } }}
            />
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              label="City *"
              variant="outlined"
              value={formData.city}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('city', e.target.value)}
              error={!!errors.city}
              helperText={errors.city}
              size="small"
              InputProps={{ style: { fontSize: '0.875rem' } }}
              InputLabelProps={{ style: { fontSize: '0.875rem' } }}
            />
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              label="State *"
              variant="outlined"
              value={formData.state}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('state', e.target.value)}
              error={!!errors.state}
              helperText={errors.state}
              size="small"
              InputProps={{ style: { fontSize: '0.875rem' } }}
              InputLabelProps={{ style: { fontSize: '0.875rem' } }}
            />
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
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
              inputProps={{ maxLength: 6, style: { fontSize: '0.875rem' } }}
              size="small"
              InputLabelProps={{ style: { fontSize: '0.875rem' } }}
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
              size="small"
              InputProps={{ style: { fontSize: '0.875rem' } }}
              InputLabelProps={{ style: { fontSize: '0.875rem' } }}
            />
          </Grid>
          
          {/* Preferences Section */}
          <Grid size={{ xs: 12 }}>
            <Typography variant="subtitle2" gutterBottom style={{ fontWeight: 600, color: '#6EA8FE', marginTop: '12px', fontSize: '0.9rem' }}>
              Preferences
            </Typography>
            <Divider style={{ marginBottom: '12px' }} />
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth variant="outlined" error={!!errors.academicSession} size="small">
              <InputLabel style={{ fontSize: '0.875rem' }}>Academic Session *</InputLabel>
              <Select
                value={formData.academicSession}
                onChange={(e: SelectChangeEvent<string>) => onChange('academicSession', e.target.value as string)}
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
                  <em>Select Session</em>
                </MenuItem>
                <MenuItem value="2024-25">2024-25</MenuItem>
                <MenuItem value="2025-26">2025-26</MenuItem>
              </Select>
              {errors.academicSession && <FormHelperText style={{ fontSize: '0.75rem' }}>{errors.academicSession}</FormHelperText>}
            </FormControl>
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth variant="outlined" error={!!errors.branch} size="small">
              <InputLabel style={{ fontSize: '0.875rem' }}>Branch/Campus *</InputLabel>
              <Select
                value={formData.branch}
                onChange={(e: SelectChangeEvent<string>) => onChange('branch', e.target.value as string)}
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
                  <em>Select Branch</em>
                </MenuItem>
                <MenuItem value="Main">Main Campus</MenuItem>
                <MenuItem value="East Wing">East Wing</MenuItem>
                <MenuItem value="City Campus">City Campus</MenuItem>
              </Select>
              {errors.branch && <FormHelperText style={{ fontSize: '0.75rem' }}>{errors.branch}</FormHelperText>}
            </FormControl>
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.transportRequired}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('transportRequired', e.target.checked)}
                  color="primary"
                  size="small"
                />
              }
              label={<span style={{ fontSize: '0.875rem' }}>Transport Required?</span>}
            />
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.hostelRequired}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('hostelRequired', e.target.checked)}
                  color="primary"
                  size="small"
                />
              }
              label={<span style={{ fontSize: '0.875rem' }}>Hostel Required?</span>}
            />
          </Grid>
          
          {/* Referral Section */}
          <Grid size={{ xs: 12 }}>
            <Typography variant="subtitle2" gutterBottom style={{ fontWeight: 600, color: '#6EA8FE', marginTop: '12px', fontSize: '0.9rem' }}>
              How did you hear about us?
            </Typography>
            <Divider style={{ marginBottom: '12px' }} />
          </Grid>
          
          <Grid size={{ xs: 12 }}>
            <FormControl fullWidth variant="outlined" error={!!errors.referralSource} size="small">
              <InputLabel style={{ fontSize: '0.875rem' }}>Please Select *</InputLabel>
              <Select
                value={formData.referralSource}
                onChange={(e: SelectChangeEvent<string>) => onChange('referralSource', e.target.value as string)}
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
                  <em>Select Source</em>
                </MenuItem>
                <MenuItem value="Website">School Website</MenuItem>
                <MenuItem value="Walk-in">Walk-in</MenuItem>
                <MenuItem value="Referral">Referral</MenuItem>
                <MenuItem value="Social">Social Media</MenuItem>
                <MenuItem value="Campaign">Marketing Campaign</MenuItem>
                <MenuItem value="Other">Other</MenuItem>
              </Select>
              {errors.referralSource && <FormHelperText style={{ fontSize: '0.75rem' }}>{errors.referralSource}</FormHelperText>}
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
                size="small"
                InputProps={{ style: { fontSize: '0.875rem' } }}
                InputLabelProps={{ style: { fontSize: '0.875rem' } }}
              />
            </Grid>
          )}
          
          {/* Consent Section */}
          <Grid size={{ xs: 12 }}>
            <Typography variant="subtitle2" gutterBottom style={{ fontWeight: 600, color: '#6EA8FE', marginTop: '12px', fontSize: '0.9rem' }}>
              Consent & Preferences
            </Typography>
            <Divider style={{ marginBottom: '12px' }} />
          </Grid>
          
          <Grid size={{ xs: 12 }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.consent}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('consent', e.target.checked)}
                  color="primary"
                  size="small"
                />
              }
              label={<span style={{ fontSize: '0.875rem' }}>I authorize the school to contact me for admission updates and confirm that all information provided is accurate.</span>}
              style={{ alignItems: 'flex-start' }}
            />
            {errors.consent && <FormHelperText error style={{ fontSize: '0.75rem' }}>{errors.consent}</FormHelperText>}
          </Grid>
          
          <Grid size={{ xs: 12 }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.whatsappUpdates}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('whatsappUpdates', e.target.checked)}
                  color="primary"
                  size="small"
                />
              }
              label={<span style={{ fontSize: '0.875rem' }}>I would like to receive updates on WhatsApp</span>}
            />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default StepAddress;