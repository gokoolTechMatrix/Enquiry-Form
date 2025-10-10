import React, { useState, useEffect } from 'react';
import { 
  Card, 
  CardContent, 
  Typography, 
  TextField, 
  Button, 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem,
  Chip,
  CircularProgress,
  FormHelperText,
  Grid
} from '@mui/material';
import { mockOtpService, type OtpRequestResponse, type OtpVerifyResponse } from '../services/mockOtp';
import OtpInput from './OtpInput';

interface StepPhoneProps {
  phone: string;
  onPhoneChange: (phone: string) => void;
  onVerificationChange: (verified: boolean) => void;
  phoneVerified: boolean;
}

const StepPhone: React.FC<StepPhoneProps> = ({ 
  phone, 
  onPhoneChange, 
  onVerificationChange,
  phoneVerified
}) => {
  // Extract country code and phone number from the full phone string
  const extractPhoneParts = (fullPhone: string) => {
    if (!fullPhone) return { countryCode: '+91', phoneNumber: '' };
    
    // Check for known country codes
    const countryCodes = ['+91', '+1', '+44', '+61'];
    for (const code of countryCodes) {
      if (fullPhone.startsWith(code)) {
        return { countryCode: code, phoneNumber: fullPhone.slice(code.length) };
      }
    }
    
    // Default to +91 if no match
    return { countryCode: '+91', phoneNumber: fullPhone.startsWith('+91') ? fullPhone.slice(3) : fullPhone };
  };
  
  const { countryCode: initialCountryCode, phoneNumber: initialPhoneNumber } = extractPhoneParts(phone);
  const [countryCode, setCountryCode] = useState(initialCountryCode);
  const [phoneNumber, setPhoneNumber] = useState(initialPhoneNumber);
  const [otp, setOtp] = useState('');
  const [cooldown, setCooldown] = useState(0);
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [verificationError, setVerificationError] = useState('');
  const [otpError, setOtpError] = useState('');

  // Update phone when countryCode or phoneNumber changes
  useEffect(() => {
    onPhoneChange(`${countryCode}${phoneNumber}`);
  }, [countryCode, phoneNumber]);
  
  // Update state when phone prop changes
  useEffect(() => {
    const { countryCode: newCountryCode, phoneNumber: newPhoneNumber } = extractPhoneParts(phone);
    setCountryCode(newCountryCode);
    setPhoneNumber(newPhoneNumber);
  }, [phone]);

  // Handle cooldown timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (cooldown > 0) {
      timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [cooldown]);

  // Request OTP
  const handleRequestOtp = async () => {
    if (!phoneNumber) {
      setVerificationError('Please enter a phone number');
      return;
    }

    if (phoneNumber.length < 8 || phoneNumber.length > 15) {
      setVerificationError('Please enter a valid phone number');
      return;
    }

    setLoading(true);
    setVerificationError('');
    
    try {
      const response: OtpRequestResponse = await mockOtpService.requestOtp(`${countryCode}${phoneNumber}`);
      
      if (response.success) {
        setOtpSent(true);
        setCooldown(response.cooldownSec);
        setVerificationError('');
      } else {
        setVerificationError(response.message);
      }
    } catch (_error) {
      setVerificationError('Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP
  const handleVerifyOtp = async (code: string) => {
    if (code.length !== 6) return;
    
    setLoading(true);
    setOtpError('');
    
    try {
      const response: OtpVerifyResponse = await mockOtpService.verifyOtp(`${countryCode}${phoneNumber}`, code);
      
      if (response.status === 'success') {
        onVerificationChange(true);
        setOtpError('');
      } else {
        setOtpError(response.message);
        setOtp('');
      }
    } catch (_error) {
      setOtpError('Failed to verify OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Handle phone number change
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, ''); // Only allow digits
    setPhoneNumber(value);
    setVerificationError('');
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
              <path d="M3 5C3 3.89543 3.89543 3 5 3H8.2C8.75228 3 9.2 3.44772 9.2 4C9.2 4.55228 8.75228 5 8.2 5H5V19H19V15.8C19 15.2477 19.4477 14.8 20 14.8C20.5523 14.8 21 15.2477 21 15.8V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V5Z" stroke="#6EA8FE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M7 17V15C7 13.3431 8.34315 12 10 12H14C15.6569 12 17 13.3431 17 15V17" stroke="#6EA8FE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M10 8H14" stroke="#6EA8FE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 6V10" stroke="#6EA8FE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <Typography variant="h6" style={{ fontWeight: 600 }}>
            Verify Phone Number
          </Typography>
        </div>
        
        <Typography variant="body2" color="textSecondary" gutterBottom>
          We&apos;ll use this number to send exam updates and communicate important information.
        </Typography>
        
        {!phoneVerified ? (
          <>
            <Grid container spacing={2} style={{ marginTop: '16px' }}>
              <Grid size={{ xs: 12, sm: 4 }}>
                <FormControl fullWidth variant="outlined">
                  <InputLabel>Country</InputLabel>
                  <Select
                    value={countryCode}
                    onChange={(e: any) => setCountryCode(e.target.value as string)}
                    disabled={loading}
                  >
                    <MenuItem value="+91">🇮🇳 +91 (India)</MenuItem>
                    <MenuItem value="+1">🇺🇸 +1 (USA)</MenuItem>
                    <MenuItem value="+44">🇬🇧 +44 (UK)</MenuItem>
                    <MenuItem value="+61">🇦🇺 +61 (Australia)</MenuItem>
                    <MenuItem value="+1">🇨🇦 +1 (Canada)</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid size={{ xs: 12, sm: 8 }}>
                <TextField
                  fullWidth
                  label="Phone Number"
                  variant="outlined"
                  value={phoneNumber}
                  onChange={handlePhoneChange}
                  disabled={loading}
                  error={!!verificationError}
                  helperText={verificationError || 'Enter your mobile number'}
                  inputProps={{ maxLength: 15 }}
                />
              </Grid>
            </Grid>
            
            <div style={{ marginTop: '16px' }}>
              <Button
                variant="contained"
                color="primary"
                onClick={handleRequestOtp}
                disabled={loading || cooldown > 0 || !phoneNumber}
                style={{ 
                  marginRight: '16px',
                  borderRadius: '16px',
                  fontWeight: 600
                }}
              >
                {loading ? (
                  <CircularProgress size={24} style={{ color: 'white' }} />
                ) : cooldown > 0 ? (
                  `Resend OTP in ${cooldown}s`
                ) : (
                  'Send OTP'
                )}
              </Button>
              
              {otpSent && (
                <Chip 
                  label="OTP Sent" 
                  color="primary" 
                  variant="outlined" 
                  style={{ 
                    height: '32px',
                    borderRadius: '16px'
                  }}
                />
              )}
            </div>
            
            {otpSent && (
              <div style={{ marginTop: '24px' }}>
                <Typography variant="subtitle1" gutterBottom style={{ fontWeight: 600 }}>
                  Enter OTP
                </Typography>
                
                <OtpInput 
                  length={6}
                  onChange={setOtp}
                  onComplete={handleVerifyOtp}
                  disabled={loading}
                />
                
                {otpError && (
                  <FormHelperText error style={{ textAlign: 'center', marginTop: '8px' }}>
                    {otpError}
                  </FormHelperText>
                )}
                
                <div style={{ marginTop: '16px', textAlign: 'center' }}>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={() => handleVerifyOtp(otp)}
                    disabled={loading || otp.length !== 6}
                    style={{ 
                      borderRadius: '16px',
                      fontWeight: 600,
                      minWidth: '120px'
                    }}
                  >
                    {loading ? (
                      <CircularProgress size={24} style={{ color: 'white' }} />
                    ) : (
                      'Verify OTP'
                    )}
                  </Button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            padding: '16px', 
            backgroundColor: '#f0f8ff', 
            borderRadius: '16px',
            marginTop: '16px',
            border: '1px solid #6EA8FE'
          }}>
            <Chip 
              label="Phone Verified ✅" 
              color="primary" 
              style={{ 
                marginRight: '16px',
                backgroundColor: '#9BE7C4',
                color: '#0F172A',
                fontWeight: 600
              }}
            />
            <Typography variant="body2">
              {countryCode} {phoneNumber}
            </Typography>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default StepPhone;