import React, { useState, useEffect } from 'react';
import { 
  Grid, 
  Button, 
  Stepper, 
  Step, 
  StepLabel, 
  Paper, 
  Typography, 
  CircularProgress, 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  Slide, 
  Chip,
  Container
} from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import StepPhone from './components/StepPhone';
import StepStudent from './components/StepStudent';
import StepAddress from './components/StepAddress';
import SummaryCard from './components/SummaryCard';
import { admissionEnquirySchema } from './validation/schema';
import { db } from '../../components/firebase'; // Import Firestore

// Define form data interface
interface FormData {
  phone: string;
  purposeOfEnquiry: string;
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
}

// Initial form data
const initialFormData: FormData = {
  phone: '',
  purposeOfEnquiry: '',
  firstName: '',
  middleName: '',
  lastName: '',
  dateOfBirth: '',
  gender: '',
  classApplying: '',
  currentSchool: '',
  specialNeeds: '',
  parentName: '',
  relationship: '',
  parentPhone: '',
  parentEmail: '',
  alternateContact: '',
  occupation: '',
  annualIncome: '',
  addressLine: '',
  city: '',
  state: '',
  pincode: '',
  country: 'India',
  academicSession: '2025-26',
  branch: '',
  transportRequired: false,
  hostelRequired: false,
  referralSource: '',
  referralDetails: '',
  consent: false,
  whatsappUpdates: false,
};

const steps = ['Verify Phone', 'Student & Parent', 'Address & Preferences'];

const Transition = React.forwardRef(function Transition(
  props: any,
  ref: React.Ref<unknown>,
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const EnquiryPage: React.FC<{}> = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successDialogOpen, setSuccessDialogOpen] = useState(false);
  const [draftSaved, setDraftSaved] = useState(false);

  // Load draft from localStorage on mount (client-side only)
  useEffect(() => {
    // Check if we're running on the client-side
    if (typeof window !== 'undefined' && window.localStorage) {
      const savedDraft = localStorage.getItem('admissionEnquiryDraft');
      if (savedDraft) {
        try {
          const draft = JSON.parse(savedDraft);
          setFormData(draft.formData);
          setActiveStep(draft.step);
          setPhoneVerified(draft.phoneVerified);
          setDraftSaved(true);
        } catch (e) {
          console.error('Failed to load draft', e);
        }
      }
    }
  }, []);

  // Auto-save draft to localStorage (client-side only)
  useEffect(() => {
    // Check if we're running on the client-side
    if (typeof window !== 'undefined' && window.localStorage) {
      const saveDraft = () => {
        const draft = {
          formData,
          step: activeStep,
          phoneVerified,
          timestamp: new Date().toISOString()
        };
        localStorage.setItem('admissionEnquiryDraft', JSON.stringify(draft));
        setDraftSaved(true);
      };

      const timer = setTimeout(saveDraft, 2000);
      return () => clearTimeout(timer);
    }
  }, [formData, activeStep, phoneVerified]);

  // Handle phone verification change
  const handlePhoneVerificationChange = (verified: boolean) => {
    setPhoneVerified(verified);
    if (verified && formData.parentPhone !== formData.phone) {
      setFormData(prev => ({ ...prev, parentPhone: prev.phone }));
    }
  };

  // Handle form field changes
  const handleFieldChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  // Handle phone change
  const handlePhoneChange = (phone: string) => {
    setFormData(prev => ({ ...prev, phone }));
  };

  // Validate current step
  const validateStep = async (step: number) => {
    try {
      switch (step) {
        case 0:
          // For step 0, we just need to ensure phone is verified
          return phoneVerified;
        case 1:
          // Validate student and parent details
          await admissionEnquirySchema.validateAt('firstName', { ...formData });
          await admissionEnquirySchema.validateAt('lastName', { ...formData });
          await admissionEnquirySchema.validateAt('dateOfBirth', { ...formData });
          await admissionEnquirySchema.validateAt('classApplying', { ...formData });
          await admissionEnquirySchema.validateAt('parentName', { ...formData });
          await admissionEnquirySchema.validateAt('relationship', { ...formData });
          await admissionEnquirySchema.validateAt('parentPhone', { ...formData });
          return true;
        case 2:
          // Validate address and preferences
          await admissionEnquirySchema.validateAt('addressLine', { ...formData });
          await admissionEnquirySchema.validateAt('city', { ...formData });
          await admissionEnquirySchema.validateAt('state', { ...formData });
          await admissionEnquirySchema.validateAt('pincode', { ...formData });
          await admissionEnquirySchema.validateAt('academicSession', { ...formData });
          await admissionEnquirySchema.validateAt('branch', { ...formData });
          await admissionEnquirySchema.validateAt('referralSource', { ...formData });
          await admissionEnquirySchema.validateAt('consent', { ...formData });
          return true;
        default:
          return true;
      }
    } catch (error: any) {
      // Set validation errors
      setErrors(prev => ({
        ...prev,
        [error.path]: error.message
      }));
      return false;
    }
  };

  // Handle next step
  const handleNext = async () => {
    if (activeStep === 0 && !phoneVerified) {
      setErrors({ phone: 'Please verify your phone number before proceeding.' });
      return;
    }

    setLoading(true);
    
    try {
      const isValid = await validateStep(activeStep);
      if (isValid) {
        setActiveStep(prev => prev + 1);
        setErrors({});
      }
    } catch (error) {
      console.error('Validation error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Handle previous step
  const handleBack = () => {
    setActiveStep(prev => prev - 1);
  };

  // Handle form submission
  const handleSubmit = async () => {
    if (!phoneVerified) {
      setErrors({ phone: 'Please verify your phone number before submitting.' });
      return;
    }

    setLoading(true);
    
    try {
      // Validate the entire form
      await admissionEnquirySchema.validate(formData, { abortEarly: false });
      
      // Save to Firebase Firestore
      const enquiryData = {
        ...formData,
        submittedAt: new Date(),
        status: 'pending'
      };
      
      await db.collection('enquiry_form').add(enquiryData);
      
      // Show success dialog
      setSuccessDialogOpen(true);
      
      // Clear draft
      localStorage.removeItem('admissionEnquiryDraft');
    } catch (error: any) {
      // Set validation errors
      const newErrors: Record<string, string> = {};
      if (error.inner) {
        error.inner.forEach((err: any) => {
          newErrors[err.path] = err.message;
        });
      } else {
        // Handle Firebase errors
        console.error('Submission error:', error);
        alert('Failed to submit enquiry. Please try again.');
      }
      setErrors(newErrors);
    } finally {
      setLoading(false);
    }
  };

  // Handle draft save (client-side only)
  const handleSaveDraft = () => {
    // Check if we're running on the client-side
    if (typeof window !== 'undefined' && window.localStorage) {
      const draft = {
        formData,
        step: activeStep,
        phoneVerified,
        timestamp: new Date().toISOString()
      };
      localStorage.setItem('admissionEnquiryDraft', JSON.stringify(draft));
      setDraftSaved(true);
      alert('Draft saved successfully!');
    }
  };

  // Handle continue later
  const handleContinueLater = () => {
    handleSaveDraft();
    alert('You can continue later by refreshing the page. Your draft has been saved.');
  };

  // Check if we're running on the client-side
  const isClient = typeof window !== 'undefined';

  // Get student full name
  const getStudentName = () => {
    const { firstName, middleName, lastName } = formData;
    return [firstName, middleName, lastName].filter(Boolean).join(' ') || 'Not provided';
  };

  return (
    <Container maxWidth="lg" style={{ padding: '24px 0' }}>
      {/* Hero Section */}
      <Paper 
        style={{ 
          padding: '32px', 
          marginBottom: '32px',
          background: 'linear-gradient(135deg, #90CAF9, #E3F2FD)',
          position: 'relative',
          overflow: 'hidden',
          borderRadius: '20px',
          boxShadow: '0 6px 20px rgba(15,23,42,0.06)'
        }}
      >
        <div style={{ 
          position: 'absolute', 
          top: '-50px', 
          right: '-50px', 
          width: '200px', 
          height: '200px', 
          background: 'radial-gradient(circle, rgba(163,216,255,0.3) 0%, rgba(163,216,255,0) 70%)',
          borderRadius: '50%' 
        }} />
        
        <Grid container spacing={4} alignItems="center">
          <Grid size={{ xs: 12, md: 8 }}>
            <Typography variant="h4" gutterBottom style={{ fontWeight: 600 }}>
              Admission Enquiry
            </Typography>
            <Typography variant="subtitle1" color="textSecondary">
              Fill in your basic details
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }} style={{ textAlign: 'center' }}>
            <div style={{ 
              width: '120px', 
              height: '120px', 
              background: 'linear-gradient(135deg, #6EA8FE33, #F7B2D933)',
              borderRadius: '50%',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto',
              boxShadow: '0 6px 20px rgba(15,23,42,0.06)'
            }}>
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" stroke="#6EA8FE" strokeWidth="2"/>
                <path d="M20.59 22C20.59 18.13 16.74 15 12 15C7.26 15 3.41 18.13 3.41 22" stroke="#6EA8FE" strokeWidth="2" strokeLinecap="round"/>
                <path d="M16 7H18" stroke="#6EA8FE" strokeWidth="2" strokeLinecap="round"/>
                <path d="M6 7H8" stroke="#6EA8FE" strokeWidth="2" strokeLinecap="round"/>
                <path d="M9 10C9 10 9.75 11.5 12 11.5C14.25 11.5 15 10 15 10" stroke="#6EA8FE" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
          </Grid>
        </Grid>
      </Paper>

      <Grid container spacing={4}>
        {/* Form Section */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Stepper activeStep={activeStep} alternativeLabel style={{ marginBottom: '24px' }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          <div style={{ marginTop: '24px' }}>
            {activeStep === 0 && (
              <StepPhone 
                phone={formData.phone}
                purposeOfEnquiry={formData.purposeOfEnquiry}
                onPhoneChange={handlePhoneChange}
                onPurposeChange={(value) => handleFieldChange('purposeOfEnquiry', value)}
                onVerificationChange={handlePhoneVerificationChange}
                phoneVerified={phoneVerified}
              />
            )}

            {activeStep === 1 && (
              <StepStudent 
                formData={{
                  firstName: formData.firstName,
                  middleName: formData.middleName || '',
                  lastName: formData.lastName,
                  dateOfBirth: formData.dateOfBirth,
                  gender: formData.gender || '',
                  classApplying: formData.classApplying,
                  currentSchool: formData.currentSchool || '',
                  specialNeeds: formData.specialNeeds || '',
                  parentName: formData.parentName,
                  relationship: formData.relationship,
                  parentPhone: formData.parentPhone,
                  parentEmail: formData.parentEmail || '',
                  alternateContact: formData.alternateContact || '',
                  occupation: formData.occupation || '',
                  annualIncome: formData.annualIncome || ''
                }}
                errors={errors}
                onChange={handleFieldChange}
                phoneVerified={phoneVerified}
                verifiedPhone={formData.phone}
              />
            )}

            {activeStep === 2 && (
              <StepAddress 
                formData={{
                  addressLine: formData.addressLine,
                  city: formData.city,
                  state: formData.state,
                  pincode: formData.pincode,
                  country: formData.country,
                  academicSession: formData.academicSession,
                  branch: formData.branch,
                  transportRequired: formData.transportRequired || false,
                  hostelRequired: formData.hostelRequired || false,
                  referralSource: formData.referralSource,
                  referralDetails: formData.referralDetails || '',
                  consent: formData.consent,
                  whatsappUpdates: formData.whatsappUpdates || false
                }}
                errors={errors}
                onChange={handleFieldChange}
              />
            )}
          </div>

          {/* Action Buttons */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            marginTop: '24px',
            padding: '16px 0',
            position: 'sticky',
            bottom: 0,
            backgroundColor: 'white',
            zIndex: 100
          }}>
            <div>
              <Button
                onClick={handleContinueLater}
                variant="outlined"
                color="primary"
                style={{ marginRight: '16px' }}
              >
                Continue Later
              </Button>
              {isClient && draftSaved && (
                <Chip 
                  label="Draft saved" 
                  size="small" 
                  style={{ 
                    backgroundColor: '#9BE7C4', 
                    color: '#0F172A',
                    height: '24px'
                  }} 
                />
              )}
            </div>

            <div>
              <Button
                disabled={activeStep === 0}
                onClick={handleBack}
                variant="outlined"
                color="primary"
                style={{ marginRight: '16px' }}
              >
                Back
              </Button>

              {activeStep === steps.length - 1 ? (
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleSubmit}
                  disabled={loading}
                  style={{ minWidth: '120px' }}
                >
                  {loading ? <CircularProgress size={24} style={{ color: 'white' }} /> : 'Submit'}
                </Button>
              ) : (
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleNext}
                  disabled={loading}
                  style={{ minWidth: '120px' }}
                >
                  {loading ? <CircularProgress size={24} style={{ color: 'white' }} /> : 'Continue'}
                </Button>
              )}
            </div>
          </div>
        </Grid>

        {/* Summary Section */}
        <Grid size={{ xs: 12, md: 4 }}>
          <SummaryCard 
            studentName={getStudentName()}
            classApplying={formData.classApplying}
            phoneVerified={phoneVerified}
            academicSession={formData.academicSession}
            branch={formData.branch}
          />
        </Grid>
      </Grid>

      {/* Success Dialog */}
      <Dialog
        open={successDialogOpen}
        TransitionComponent={Transition}
        keepMounted
        onClose={() => setSuccessDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle style={{ textAlign: 'center', padding: '32px 24px 16px' }}>
          <CheckCircleOutlineIcon style={{ fontSize: '64px', color: '#4caf50', marginBottom: '16px' }} />
          <Typography variant="h4" component="div">
            Thank You!
          </Typography>
        </DialogTitle>
        <DialogContent style={{ textAlign: 'center', padding: '16px 24px' }}>
          <Typography variant="h6" gutterBottom>
            Your enquiry was received successfully
          </Typography>
          <Typography variant="body1" color="textSecondary" gutterBottom>
            Enquiry Reference: <strong>ENQ-2025-00123</strong>
          </Typography>
          <Typography variant="body1" style={{ marginTop: '24px' }}>
            Thank you for Applying, We will get back to you shortly.
          </Typography>
        </DialogContent>
        <DialogActions style={{ justifyContent: 'center', padding: '24px' }}>
          <Button
            onClick={() => setSuccessDialogOpen(false)}
            variant="contained"
            color="primary"
            size="large"
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default EnquiryPage;