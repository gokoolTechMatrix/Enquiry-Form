'use client';

import React, { useState } from 'react';
import { firebaseOtpService } from '../enquiry/services/firebaseOtp';

export default function TestPage() {
  const [phoneNumber, setPhoneNumber] = useState('+91');
  const [otp, setOtp] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async () => {
    setLoading(true);
    setMessage('');
    
    try {
      const response = await firebaseOtpService.requestOtp(phoneNumber);
      setMessage(response.message);
    } catch (error) {
      setMessage('Error: ' + (error as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    setLoading(true);
    setMessage('');
    
    try {
      const response = await firebaseOtpService.verifyOtp(otp);
      setMessage(response.message);
    } catch (error) {
      setMessage('Error: ' + (error as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
      <h1>Firebase OTP Test</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <label>Phone Number:</label>
        <input
          type="tel"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          style={{ width: '100%', padding: '10px', marginTop: '5px' }}
          placeholder="+919876543210"
        />
        <button 
          onClick={handleSendOtp} 
          disabled={loading}
          style={{ marginTop: '10px', padding: '10px 20px' }}
        >
          {loading ? 'Sending...' : 'Send OTP'}
        </button>
      </div>
      
      <div style={{ marginBottom: '20px' }}>
        <label>OTP:</label>
        <input
          type="text"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          style={{ width: '100%', padding: '10px', marginTop: '5px' }}
          placeholder="Enter 6-digit OTP"
        />
        <button 
          onClick={handleVerifyOtp} 
          disabled={loading}
          style={{ marginTop: '10px', padding: '10px 20px' }}
        >
          {loading ? 'Verifying...' : 'Verify OTP'}
        </button>
      </div>
      
      {message && (
        <div style={{ padding: '10px', backgroundColor: '#f0f0f0', borderRadius: '5px' }}>
          {message}
        </div>
      )}
    </div>
  );
}