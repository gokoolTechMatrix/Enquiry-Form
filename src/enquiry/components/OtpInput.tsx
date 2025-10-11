import React, { useState, useRef, useEffect } from 'react';
import TextField from '@mui/material/TextField';

interface OtpInputProps {
  length?: number;
  onChange: (value: string) => void;
  onComplete: (value: string) => void;
  disabled?: boolean;
}

const OtpInput: React.FC<OtpInputProps> = ({ 
  length = 6, 
  onChange, 
  onComplete,
  disabled = false
}) => {
  const [otp, setOtp] = useState<string[]>(Array(length).fill(''));
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  // Focus first input on mount
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  // Handle input change
  const handleChange = (value: string, index: number) => {
    // Allow only digits
    if (!/^\d*$/.test(value)) return;
    
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); // Take only the last digit if pasted multiple
    setOtp(newOtp);
    
    const otpString = newOtp.join('');
    onChange(otpString);
    
    // Move to next input if current is filled
    if (value && index < length - 1 && inputRefs.current[index + 1]) {
      inputRefs.current[index + 1]?.focus();
    }
    
    // Trigger onComplete when all digits are entered
    if (otpString.length === length) {
      onComplete(otpString);
    }
  };

  // Handle key down events
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    // Handle backspace
    if (e.key === 'Backspace' && !otp[index] && index > 0 && inputRefs.current[index - 1]) {
      inputRefs.current[index - 1]?.focus();
    }
    
    // Handle arrow keys for navigation
    if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    
    if (e.key === 'ArrowRight' && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
    
    // Handle Enter key
    if (e.key === 'Enter') {
      const otpString = otp.join('');
      if (otpString.length === length) {
        onComplete(otpString);
      }
    }
  };

  // Handle paste event
  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text/plain').replace(/\D/g, '').slice(0, length);
    
    if (pasteData) {
      const newOtp = [...otp];
      pasteData.split('').forEach((char, i) => {
        if (i < length) {
          newOtp[i] = char;
        }
      });
      
      setOtp(newOtp);
      const otpString = newOtp.join('');
      onChange(otpString);
      
      // Focus the last filled input or the first empty one
      const lastFilledIndex = Math.min(pasteData.length, length) - 1;
      if (inputRefs.current[lastFilledIndex]) {
        inputRefs.current[lastFilledIndex]?.focus();
      }
      
      // Trigger onComplete if all digits are entered
      if (otpString.length === length) {
        onComplete(otpString);
      }
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '12px', flexWrap: 'wrap' }}>
      {otp.map((digit, index) => (
        <TextField
          key={index}
          inputRef={(el) => (inputRefs.current[index] = el)}
          value={digit}
          onChange={(e) => handleChange(e.target.value, index)}
          onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => handleKeyDown(e, index)}
          onPaste={handlePaste}
          variant="outlined"
          disabled={disabled}
          inputProps={{
            maxLength: 1,
            style: { 
              textAlign: 'center', 
              fontSize: '1.25rem',
              width: '2.5rem',
              height: '2.5rem',
              padding: '0.25rem'
            }
          }}
          style={{ 
            width: 'auto'
          }}
          size="small"
        />
      ))}
    </div>
  );
};

export default OtpInput;