import React, { useState, useEffect } from 'react';
import { 
  Card, 
  CardContent, 
  Typography, 
  TextField, 
  Button, 
  CircularProgress, 
  Chip, 
  Grid, 
  FormControl, 
  InputLabel, 
  Select,
  SelectChangeEvent,
  MenuItem, 
  FormHelperText
} from '@mui/material';
import { firebaseOtpService } from '../services/firebaseOtp';
import OtpInput from './OtpInput';

interface StepPhoneProps {
  phone: string;
  purposeOfEnquiry: string;
  onPhoneChange: (phone: string) => void;
  onPurposeChange: (purpose: string) => void;
  onVerificationChange: (verified: boolean) => void;
  phoneVerified: boolean;
}

const StepPhone: React.FC<StepPhoneProps> = ({ 
  phone,
  purposeOfEnquiry,
  onPhoneChange, 
  onPurposeChange,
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
  const [isClient, setIsClient] = useState(false);

  // Initialize component
  useEffect(() => {
    // Set isClient to true to indicate we're on the client-side
    setIsClient(true);
  }, []);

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
    if (!isClient) return; // Only run on client side
    
    let timer: NodeJS.Timeout;
    if (cooldown > 0) {
      timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [cooldown, isClient]);

  // Request OTP
  const handleRequestOtp = async () => {
    if (!isClient) return; // Only run on client side
    
    if (!phoneNumber) {
      setVerificationError('Please enter a phone number');
      return;
    }

    if (phoneNumber.length < 8 || phoneNumber.length > 15) {
      setVerificationError('Please enter a valid phone number');
      return;
    }

    // Validate E.164 format
    const fullPhoneNumber = `${countryCode}${phoneNumber}`;
    if (!fullPhoneNumber.match(/^\+[1-9]\d{1,14}$/)) {
      setVerificationError('Please enter a valid phone number in E.164 format');
      return;
    }

    setLoading(true);
    setVerificationError('');
    
    try {
      console.log('Requesting OTP for phone:', fullPhoneNumber);
      const response: { success: boolean; message: string; cooldownSec?: number } = 
        await firebaseOtpService.requestOtp(fullPhoneNumber);
      console.log('OTP request response:', response);
      
      if (response.success) {
        setOtpSent(true);
        setCooldown(response.cooldownSec || 60);
        setVerificationError('');
      } else {
        setVerificationError(response.message);
      }
    } catch (_error) {
      console.error('Unexpected error in handleRequestOtp:', _error);
      setVerificationError('Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP
  const handleVerifyOtp = async (code: string) => {
    if (!isClient) return; // Only run on client side
    
    if (code.length !== 6) return;
    
    setLoading(true);
    setOtpError('');
    
    try {
      const response: { status: 'success' | 'invalid' | 'expired' | 'locked'; message: string } = 
        await firebaseOtpService.verifyOtp(code);
      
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
    if (!isClient) return; // Only run on client side
    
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
        {/* Purpose of Enquiry Section */}
        <div style={{ 
          padding: '20px',
          borderRadius: '16px',
          marginBottom: '24px'
        }}>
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
                <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM12 8C14.21 8 16 9.79 16 12V16C16 17.1 15.1 18 14 18H10C8.9 18 8 17.1 8 16V12C8 9.79 9.79 8 12 8ZM18 12V16C18 18.21 16.21 20 14 20H10C7.79 20 6 18.21 6 16V12C6 8.69 8.69 6 12 6C15.31 6 18 8.69 18 12Z" fill="#6EA8FE"/>
                <path d="M20 12C20 16.42 16.42 20 12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4C16.42 4 20 7.58 20 12Z" stroke="#6EA8FE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <Typography variant="h6" gutterBottom style={{ fontWeight: 600, color: '#000000' }}>
              Purpose of Enquiry
            </Typography>
          </div>
          <TextField
            fullWidth
            label="Please describe your purpose for this enquiry"
            variant="outlined"
            multiline
            rows={3}
            value={purposeOfEnquiry}
            onChange={(e) => onPurposeChange(e.target.value)}
            placeholder="e.g., Seeking admission for my child in Grade 5, Interested in scholarship opportunities, etc."
          />
        </div>
        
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
            <Grid container spacing={2} style={{ marginTop: '24px' }}>
              <Grid size={{ xs: 12, sm: 4 }}>
                <FormControl fullWidth variant="outlined">
                  <InputLabel>Country</InputLabel>
                  <Select
                    value={countryCode}
                    onChange={(e: SelectChangeEvent<string>) => setCountryCode(e.target.value as string)}
                    disabled={loading || !isClient}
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
                  disabled={loading || !isClient}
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
                disabled={loading || cooldown > 0 || !phoneNumber || !isClient}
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
              
              {otpSent && isClient && (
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
            
            {otpSent && isClient && (
              <div style={{ marginTop: '24px' }}>
                <Typography variant="subtitle1" gutterBottom style={{ fontWeight: 600 }}>
                  Enter OTP
                </Typography>
                
                <OtpInput 
                  length={6}
                  onChange={setOtp}
                  onComplete={handleVerifyOtp}
                  disabled={loading || !isClient}
                />
                
                {otpError && (
                  <FormHelperText error style={{ textAlign: 'center', marginTop: '8px' }}>
                    {otpError}
                  </FormHelperText>
                )}
                
                <div style={{ marginTop: '16px', textAlign: 'center' }}>
                  <Button
                    variant="outlined"
                    color="primary"
                    onClick={handleRequestOtp}
                    disabled={loading || cooldown > 0 || !isClient}
                    style={{ 
                      borderRadius: '16px',
                      fontWeight: 600
                    }}
                  >
                    Resend OTP
                  </Button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div style={{ 
            background: 'linear-gradient(135deg, #E8F5E9, #FFFFFF)',
            padding: '20px',
            borderRadius: '16px',
            border: '1px solid #C8E6C9',
            textAlign: 'center'
          }}>
            <div style={{ 
              width: '50px', 
              height: '50px', 
              borderRadius: '50%', 
              background: 'linear-gradient(135deg, #4CAF50, #81C784)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '16px'
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 13L9 17L19 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <Typography variant="h6" style={{ fontWeight: 600, color: '#2E7D32' }}>
              Phone Number Verified
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Your phone number has been successfully verified.
            </Typography>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default StepPhone;