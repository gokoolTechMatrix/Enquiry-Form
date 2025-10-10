// Mock OTP service for admission enquiry form
interface OtpRequestResponse {
  cooldownSec: number;
  success: boolean;
  message: string;
}

interface OtpVerifyResponse {
  status: 'success' | 'invalid' | 'expired' | 'locked';
  message: string;
}

class MockOtpService {
  private otpStore: Record<string, { 
    code: string; 
    createdAt: number; 
    attempts: number;
    locked: boolean;
  }> = {};

  private readonly OTP_EXPIRY_TIME = 5 * 60 * 1000; // 5 minutes
  private readonly MAX_ATTEMPTS = 5;
  private readonly COOLDOWN_TIME = 45 * 1000; // 45 seconds

  // Request OTP for a phone number
  async requestOtp(phone: string): Promise<OtpRequestResponse> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Check if phone is already in cooldown
    const storedOtp = this.otpStore[phone];
    if (storedOtp) {
      const timeSinceLastRequest = Date.now() - storedOtp.createdAt;
      if (timeSinceLastRequest < this.COOLDOWN_TIME) {
        const remainingCooldown = Math.ceil((this.COOLDOWN_TIME - timeSinceLastRequest) / 1000);
        return {
          cooldownSec: remainingCooldown,
          success: false,
          message: `Please wait ${remainingCooldown} seconds before requesting another OTP`
        };
      }
    }
    
    // Generate a new 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Store OTP with timestamp and reset attempts
    this.otpStore[phone] = {
      code: otp,
      createdAt: Date.now(),
      attempts: 0,
      locked: false
    };
    
    console.log(`OTP for ${phone}: ${otp}`); // For testing purposes
    
    return {
      cooldownSec: 45,
      success: true,
      message: 'OTP sent successfully to your mobile number'
    };
  }

  // Verify OTP for a phone number
  async verifyOtp(phone: string, code: string): Promise<OtpVerifyResponse> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 600));
    
    const storedOtp = this.otpStore[phone];
    
    // Check if phone number exists in store
    if (!storedOtp) {
      return {
        status: 'invalid',
        message: 'No OTP requested for this number. Please request a new OTP.'
      };
    }
    
    // Check if account is locked
    if (storedOtp.locked) {
      return {
        status: 'locked',
        message: 'Too many failed attempts. Please try again later.'
      };
    }
    
    // Check if OTP is expired
    if (Date.now() - storedOtp.createdAt > this.OTP_EXPIRY_TIME) {
      return {
        status: 'expired',
        message: 'OTP has expired. Please request a new one.'
      };
    }
    
    // Check if OTP matches
    if (storedOtp.code === code) {
      // Reset attempts on successful verification
      storedOtp.attempts = 0;
      return {
        status: 'success',
        message: 'Phone number verified successfully!'
      };
    } else {
      // Increment attempts
      storedOtp.attempts += 1;
      
      // Lock account if max attempts reached
      if (storedOtp.attempts >= this.MAX_ATTEMPTS) {
        storedOtp.locked = true;
        return {
          status: 'locked',
          message: 'Too many failed attempts. Please try again later.'
        };
      }
      
      return {
        status: 'invalid',
        message: `Invalid OTP. ${this.MAX_ATTEMPTS - storedOtp.attempts} attempts remaining.`
      };
    }
  }

  // Get remaining cooldown time for a phone number
  getCooldownTime(phone: string): number {
    const storedOtp = this.otpStore[phone];
    if (!storedOtp) return 0;
    
    const timeSinceLastRequest = Date.now() - storedOtp.createdAt;
    const remainingCooldown = this.COOLDOWN_TIME - timeSinceLastRequest;
    
    return Math.max(0, Math.ceil(remainingCooldown / 1000));
  }

  // Check if phone number is verified
  isPhoneVerified(phone: string): boolean {
    const storedOtp = this.otpStore[phone];
    if (!storedOtp) return false;
    
    // Check if OTP is expired
    if (Date.now() - storedOtp.createdAt > this.OTP_EXPIRY_TIME) {
      return false;
    }
    
    // Check if account is locked
    if (storedOtp.locked) {
      return false;
    }
    
    return true;
  }
}

// Export singleton instance
export const mockOtpService = new MockOtpService();

export type { OtpRequestResponse, OtpVerifyResponse };