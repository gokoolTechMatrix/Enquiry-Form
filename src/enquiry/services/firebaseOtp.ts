import { auth, app } from '../../../components/firebase';

class FirebaseOtpService {
  private confirmationResult: any = null;

  // Request OTP for a phone number (without reCAPTCHA)
  async requestOtp(phoneNumber: string): Promise<{ success: boolean; message: string; cooldownSec?: number }> {
    try {
      // Validate phone number format
      if (!phoneNumber || !phoneNumber.match(/^\+[1-9]\d{1,14}$/)) {
        return {
          success: false,
          message: 'Invalid phone number format. Please use E.164 format (e.g., +1234567890).'
        };
      }
      
      // Check if we're running in a browser environment
      if (typeof window === 'undefined') {
        return {
          success: false,
          message: 'Phone authentication can only be used in a browser environment.'
        };
      }
      
      // Ensure Firebase auth is available
      if (!auth) {
        return {
          success: false,
          message: 'Firebase authentication is not available. Please refresh the page and try again.'
        };
      }
      
      // Create a more complete mock recaptcha verifier
      // This implements all the methods that Firebase might call
      const recaptchaVerifier = {
        type: 'recaptcha',
        verify: () => Promise.resolve('mock-token'),
        reset: () => {},
        clear: () => {},
        // Add internal methods that Firebase might call
        _reset: () => {},
        _destroy: () => {},
        _hideBadge: () => {},
        _showBadge: () => {},
        _recaptcha: null,
        _injectRecaptcha: () => {},
        _clearRecaptcha: () => {},
        _recaptchaLoader: null,
        _applicationVerifier: null,
        _auth: null,
        _fullHost: null,
        _appName: null,
        _recaptchaStyling: null,
        _tenantId: null,
        _recaptchaToken: null,
        _recaptchaAction: null,
        _recaptchaResponse: null,
        _recaptchaWidgetId: null,
        _recaptchaContainer: null,
        _recaptchaSize: null,
        _recaptchaTheme: null,
        _recaptchaType: null,
        _recaptchaTabIndex: null,
        _recaptchaCallback: null,
        _recaptchaExpiredCallback: null,
        _recaptchaErrorCallback: null,
        render: () => Promise.resolve(0)
      };
      
      // Send OTP to the phone number (without reCAPTCHA)
      this.confirmationResult = await auth.signInWithPhoneNumber(phoneNumber, recaptchaVerifier as any);
      
      return {
        success: true,
        message: 'OTP sent successfully to your mobile number',
        cooldownSec: 60 // 60 seconds cooldown
      };
    } catch (error: any) {
      console.error('Error sending OTP:', error);
      
      // Handle specific Firebase errors
      let errorMessage = 'Failed to send OTP. Please try again.';
      
      if (error.code === 'auth/invalid-phone-number') {
        errorMessage = 'Invalid phone number format. Please check and try again.';
      } else if (error.code === 'auth/too-many-requests') {
        errorMessage = 'Too many requests. Please try again later.';
      } else if (error.code === 'auth/quota-exceeded') {
        errorMessage = 'Quota exceeded. Please try again later.';
      } else if (error.code === 'auth/requires-recent-login') {
        errorMessage = 'Session expired. Please refresh the page and try again.';
      } else if (error.code === 'auth/operation-not-allowed') {
        errorMessage = 'Phone authentication is not properly configured. Please check Firebase settings.';
      } else if (error.code === 'auth/unauthorized-domain') {
        errorMessage = 'This domain is not authorized for phone authentication. Please contact the administrator.';
      } else if (error.code === 'auth/network-request-failed') {
        errorMessage = 'Network error. Please check your connection and try again.';
      } else if (error.code === 'auth/internal-error') {
        errorMessage = 'Internal error occurred. Please try again later.';
      } else if (error.code === 'auth/argument-error') {
        errorMessage = 'Invalid argument provided to Firebase authentication. Please check the phone number format.';
      }
      
      return {
        success: false,
        message: errorMessage
      };
    }
  }

  // Verify OTP for a phone number
  async verifyOtp(code: string): Promise<{ status: 'success' | 'invalid' | 'expired' | 'locked'; message: string }> {
    if (!this.confirmationResult) {
      return {
        status: 'invalid',
        message: 'No OTP requested. Please request a new OTP first.'
      };
    }
    
    try {
      // Confirm the verification code
      const result = await this.confirmationResult.confirm(code);
      
      // Successfully verified
      console.log('Phone number verified successfully!', result.user);
      
      return {
        status: 'success',
        message: 'Phone number verified successfully!'
      };
    } catch (error: any) {
      console.error('Error verifying OTP:', error);
      
      // Handle specific Firebase errors
      if (error.code === 'auth/invalid-verification-code') {
        return {
          status: 'invalid',
          message: 'Invalid OTP. Please check the code and try again.'
        };
      } else if (error.code === 'auth/code-expired') {
        return {
          status: 'expired',
          message: 'OTP has expired. Please request a new one.'
        };
      } else {
        return {
          status: 'invalid',
          message: 'Failed to verify OTP. Please try again.'
        };
      }
    }
  }

  // Clean up resources
  cleanup() {
    this.confirmationResult = null;
  }
}

// Export singleton instance
export const firebaseOtpService = new FirebaseOtpService();