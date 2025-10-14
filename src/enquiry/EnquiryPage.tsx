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
  Container,
  TextField
} from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import StepStudent from './components/StepStudent';
import StepAddress from './components/StepAddress';
import SummaryCard from './components/SummaryCard';
import { admissionEnquirySchema } from './validation/schema';
import { db } from '../../components/firebase'; // Import Firestore
import { doc } from 'firebase/firestore';

// Define form data interface
interface FormData {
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

const steps = ['Purpose of Enquiry', 'Student & Parent', 'Address & Preferences'];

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
  const [loading, setLoading] = useState(false);
  const [successDialogOpen, setSuccessDialogOpen] = useState(false);
  const [draftSaved, setDraftSaved] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [enquiryReference, setEnquiryReference] = useState('');

  // Set isClient to true on mount (client-side only)
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Load draft from localStorage on mount (client-side only)
  useEffect(() => {
    if (isClient && typeof window !== 'undefined' && window.localStorage) {
      const savedDraft = localStorage.getItem('admissionEnquiryDraft');
      if (savedDraft) {
        try {
          const draft = JSON.parse(savedDraft);
          setFormData(draft.formData);
          setActiveStep(draft.step);
          setDraftSaved(true);
        } catch (e) {
          console.error('Failed to load draft', e);
        }
      }
    }
  }, [isClient]);

  // Auto-save draft to localStorage (client-side only)
  useEffect(() => {
    if (isClient && typeof window !== 'undefined' && window.localStorage) {
      const saveDraft = () => {
        const draft = {
          formData,
          step: activeStep,
          timestamp: new Date().toISOString()
        };
        localStorage.setItem('admissionEnquiryDraft', JSON.stringify(draft));
        setDraftSaved(true);
      };

      const timer = setTimeout(saveDraft, 2000);
      return () => clearTimeout(timer);
    }
  }, [formData, activeStep, isClient]);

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

  // Handle next step
  const handleNext = async () => {
    if (!isClient) return;
    
    console.log('handleNext called, activeStep:', activeStep);
    setLoading(true);
    
    try {
      // Validate current step
      switch (activeStep) {
        case 0:
          // For step 0, no validation needed, just move to next step
          console.log('Moving from step 0 to step 1');
          setActiveStep(prev => prev + 1);
          setErrors({});
          break;
        case 1:
          // Validate student and parent details
          console.log('Validating step 1 data');
          await admissionEnquirySchema.validateAt('firstName', { ...formData });
          await admissionEnquirySchema.validateAt('lastName', { ...formData });
          await admissionEnquirySchema.validateAt('dateOfBirth', { ...formData });
          await admissionEnquirySchema.validateAt('classApplying', { ...formData });
          await admissionEnquirySchema.validateAt('parentName', { ...formData });
          await admissionEnquirySchema.validateAt('relationship', { ...formData });
          await admissionEnquirySchema.validateAt('parentPhone', { ...formData });
          console.log('Step 1 validation passed, moving to step 2');
          setActiveStep(prev => prev + 1);
          setErrors({});
          break;
        case 2:
          // Validate address and preferences
          console.log('Validating step 2 data');
          await admissionEnquirySchema.validateAt('addressLine', { ...formData });
          await admissionEnquirySchema.validateAt('city', { ...formData });
          await admissionEnquirySchema.validateAt('state', { ...formData });
          await admissionEnquirySchema.validateAt('pincode', { ...formData });
          await admissionEnquirySchema.validateAt('academicSession', { ...formData });
          await admissionEnquirySchema.validateAt('branch', { ...formData });
          await admissionEnquirySchema.validateAt('referralSource', { ...formData });
          await admissionEnquirySchema.validateAt('consent', { ...formData });
          
          // Submit the form when reaching the end of step 2
          console.log('Step 2 validation passed, calling handleSubmit');
          await handleSubmit();
          break;
      }
    } catch (error: any) {
      console.error('Validation error:', error);
      // Set validation errors
      setErrors(prev => ({
        ...prev,
        [error.path]: error.message
      }));
      console.error('Validation error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Handle previous step
  const handleBack = () => {
    if (!isClient) return;
    setActiveStep(prev => prev - 1);
  };

  // Handle form submission
  const handleSubmit = async () => {
    if (!isClient) return;
    
    console.log('Form submission started');
    setLoading(true);
    
    try {
      // Generate enquiry reference on client side only and keep it stable for dialog display
      const generatedRef = enquiryReference || `ENQ-2025-${Math.floor(10000 + Math.random() * 90000)}`;
      setEnquiryReference(generatedRef);
      // Generate a school_id for each enquiry submission
      const generatedSchoolId = `SCH-2025-${Math.floor(10000 + Math.random() * 90000)}`;
      
      // Validate the entire form
      console.log('Validating form data:', formData);
      await admissionEnquirySchema.validate(formData, { abortEarly: false });
      console.log('Form validation passed');
      
      // Save to Firebase Firestore
      const enquiryData = {
        ...formData,
        submittedAt: new Date(),
        status: 'received',
        schoolId: doc(db, '/school/hicas_cbe'), // Add schoolId as a reference
        school_id: generatedSchoolId,
        enquiryReference: generatedRef
      };
      
      console.log('Saving to Firestore:', enquiryData);
      const { collection, addDoc } = await import('firebase/firestore');
      await addDoc(collection(db, 'enquiry_form'), enquiryData);
      console.log('Data saved to Firestore successfully');
      
      // Show success dialog
      setSuccessDialogOpen(true);
      console.log('Form submission completed successfully');
    } catch (error: any) {
      console.error('Submission error:', error);
      // Set validation errors
      const newErrors: Record<string, string> = {};
      if (error.inner) {
        error.inner.forEach((err: any) => {
          newErrors[err.path] = err.message;
        });
      } else {
        // Handle Firebase errors
        console.error('Submission error:', error);
        if (isClient) {
          alert('Failed to submit enquiry. Please check your internet connection and try again.');
        }
      }
      setErrors(newErrors);
    } finally {
      setLoading(false);
    }
  };

  // Handle draft save (client-side only)
  const handleSaveDraft = () => {
    if (!isClient) return;
    
    if (typeof window !== 'undefined' && window.localStorage) {
      const draft = {
        formData,
        step: activeStep,
        timestamp: new Date().toISOString()
      };
      localStorage.setItem('admissionEnquiryDraft', JSON.stringify(draft));
      setDraftSaved(true);
      alert('Draft saved successfully!');
    }
  };

  // Handle continue later
  const handleContinueLater = () => {
    if (!isClient) return;
    handleSaveDraft();
    alert('You can continue later by refreshing the page. Your draft has been saved.');
  };

  // Handle success dialog close and then reset form state
  const handleCloseSuccessDialog = () => {
    setSuccessDialogOpen(false);
    // Reset form after user acknowledges success
    setFormData(initialFormData);
    setActiveStep(0);
    setErrors({});
    setEnquiryReference('');
    setDraftSaved(false);
    // Clear draft
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem('admissionEnquiryDraft');
    }
  };

  // Get student full name
  const getStudentName = () => {
    if (!formData) return 'Not provided';
    const { firstName, middleName, lastName } = formData;
    return [firstName, middleName, lastName].filter(Boolean).join(' ') || 'Not provided';
  };

  return (
    <Container maxWidth="lg" style={{ padding: '12px 8px' }}>
      {/* Show a loading indicator while determining if we're on the client */}
      {!isClient ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '20px' }}>
          <CircularProgress />
        </div>
      ) : (
        <>
          {/* Hero Section */}
          <Paper 
            style={{ 
              padding: '16px', 
              marginBlockEnd: '16px',
              background: 'linear-gradient(135deg, #90CAF9, #E3F2FD)',
              position: 'relative',
              overflow: 'hidden',
              borderRadius: '12px',
              boxShadow: '0 2px 8px rgba(15,23,42,0.06)'
            }}
          >
            <div style={{ 
              position: 'absolute', 
              insetBlockStart: '-30px', 
              insetInlineEnd: '-30px', 
              inlineSize: '120px', 
              blockSize: '120px', 
              background: 'radial-gradient(circle, rgba(163,216,255,0.3) 0%, rgba(163,216,255,0) 70%)',
              borderRadius: '50%' 
            }} />
            
            <Grid container spacing={2} alignItems="center">
              <Grid size={{ xs: 12, md: 8 }}>
                <Typography variant="h6" gutterBottom style={{ fontWeight: 600, fontSize: '1.25rem' }}>
                  Admission Enquiry
                </Typography>
                <Typography variant="subtitle2" color="textSecondary" style={{ fontSize: '0.875rem' }}>
                  Fill in your basic details
                </Typography>
              </Grid>
              <Grid size={{ xs: 12, md: 4 }} style={{ textAlign: 'center' }}>
                <div style={{ 
                  inlineSize: '80px', 
                  blockSize: '80px', 
                  background: 'linear-gradient(135deg, #6EA8FE33, #F7B2D933)',
                  borderRadius: '50%',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto',
                  boxShadow: '0 2px 8px rgba(15,23,42,0.06)'
                }}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12ZM12 8C14.21 8 16 9.79 16 12V16C16 18.21 14.21 20 12 20C7.79 20 4 18.21 4 16V12C4 8.69 8.69 6 12 6C15.31 6 18 8.69 18 12ZM18 12V16C18 18.21 16.21 20 14 20H10C7.79 20 6 18.21 6 16V12C6 8.69 8.69 6 12 6C15.31 6 18 8.69 18 12Z" stroke="#6EA8FE" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M20 12C20 16.42 16.42 20 12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4C16.42 4 20 7.58 20 12Z" stroke="#6EA8FE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </Grid>
            </Grid>
          </Paper>

          <Grid container spacing={2}>
            {/* Form Section */}
            <Grid size={{ xs: 12, md: 8 }}>
              <Stepper activeStep={activeStep} alternativeLabel style={{ marginBlockEnd: '16px' }}>
                {steps.map((label) => (
                  <Step key={label}>
                    <StepLabel 
                      style={{ 
                        fontSize: '0.75rem',
                        flexDirection: 'column',
                        alignItems: 'center'
                      }}
                    >
                      <span style={{ fontSize: '0.75rem' }}>{label}</span>
                    </StepLabel>
                  </Step>
                ))}
              </Stepper>

              <div style={{ marginBlockStart: '16px' }}>
                {activeStep === 0 && (
                  <div style={{ 
                    padding: '16px',
                    borderRadius: '12px',
                    marginBlockEnd: '16px'
                  }}>
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      marginBlockEnd: '12px' 
                    }}>
                      <div style={{ 
                        inlineSize: '32px', 
                        blockSize: '32px', 
                        borderRadius: '50%', 
                        background: 'linear-gradient(135deg, #6EA8FE33, #F7B2D933)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginInlineEnd: '8px'
                      }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12ZM12 8C14.21 8 16 9.79 16 12V16C16 18.21 14.21 20 12 20C7.79 20 4 18.21 4 16V12C4 8.69 8.69 6 12 6C15.31 6 18 8.69 18 12ZM18 12V16C18 18.21 16.21 20 14 20H10C7.79 20 6 18.21 6 16V12C6 8.69 8.69 6 12 6C15.31 6 18 8.69 18 12Z" stroke="#6EA8FE" strokeWidth="2" strokeLinecap="round"/>
                          <path d="M20 12C20 16.42 16.42 20 12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4C16.42 4 20 7.58 20 12Z" stroke="#6EA8FE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <Typography variant="h6" gutterBottom style={{ fontWeight: 600, color: '#000000', fontSize: '1.1rem' }}>
                        Purpose of Enquiry
                      </Typography>
                    </div>
                    <TextField
                      fullWidth
                      label="Please describe your purpose for this enquiry"
                      variant="outlined"
                      multiline
                      rows={4}
                      value={formData.purposeOfEnquiry}
                      onChange={(e) => handleFieldChange('purposeOfEnquiry', e.target.value)}
                      placeholder="e.g., Seeking admission for my child in Grade 5, Interested in scholarship opportunities, etc."
                      error={!!errors.purposeOfEnquiry}
                      helperText={errors.purposeOfEnquiry || 'Please describe your purpose for this enquiry'}
                      InputProps={{ style: { fontSize: '0.875rem' } }}
                      InputLabelProps={{ style: { fontSize: '0.875rem' } }}
                    />
                  </div>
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
                    verifiedPhone={formData.parentPhone}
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
                marginBlockStart: '16px',
                padding: '12px 0',
                position: 'sticky',
                insetBlockEnd: 0,
                backgroundColor: 'white',
                zIndex: 100,
                flexWrap: 'wrap',
                gap: '8px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '6px' }}>
                  <Button
                    onClick={handleContinueLater}
                    variant="outlined"
                    color="primary"
                    size="small"
                    style={{ fontSize: '0.75rem', padding: '4px 8px' }}
                  >
                    Continue Later
                  </Button>
                  {draftSaved && (
                    <Chip 
                      label="Draft saved" 
                      size="small" 
                      style={{ 
                        backgroundColor: '#9BE7C4', 
                        color: '#0F172A',
                        blockSize: '20px',
                        fontSize: '0.7rem'
                      }} 
                    />
                  )}
                </div>

                <div style={{ display: 'flex', gap: '6px' }}>
                  <Button
                    disabled={activeStep === 0}
                    onClick={handleBack}
                    variant="outlined"
                    color="primary"
                    size="small"
                    style={{ fontSize: '0.75rem', padding: '4px 8px' }}
                  >
                    Back
                  </Button>

                  <Button
                    variant="contained"
                    color="primary"
                    onClick={handleNext}
                    disabled={loading}
                    size="small"
                    style={{ 
                      minInlineSize: '80px',
                      fontSize: '0.75rem',
                      padding: '4px 8px'
                    }}
                  >
                    {loading ? <CircularProgress size={16} style={{ color: 'white' }} /> : (activeStep === steps.length - 1 ? 'Submit' : 'Continue')}
                  </Button>
                </div>
              </div>
            </Grid>

            {/* Summary Section */}
            <Grid size={{ xs: 12, md: 4 }}>
              <SummaryCard 
                studentName={getStudentName()}
                classApplying={formData.classApplying}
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
            onClose={handleCloseSuccessDialog}
            maxWidth="sm"
            fullWidth
          >
            <DialogTitle style={{ textAlign: 'center', padding: '20px 16px 12px' }}>
              <CheckCircleOutlineIcon style={{ fontSize: '40px', color: '#4caf50', marginBlockEnd: '12px' }} />
              <Typography variant="h5" component="div" style={{ fontSize: '1.5rem' }}>
                Thank You!
              </Typography>
            </DialogTitle>
            <DialogContent style={{ textAlign: 'center', padding: '12px 16px' }}>
              <Typography variant="h6" gutterBottom style={{ fontSize: '1.1rem' }}>
                Your enquiry was received successfully
              </Typography>
              <Typography variant="body2" color="textSecondary" gutterBottom style={{ fontSize: '0.875rem' }}>
                Enquiry Reference: <strong>{enquiryReference}</strong>
              </Typography>
              <Typography variant="body2" style={{ marginBlockStart: '12px', fontSize: '0.875rem' }}>
                Thank you for applying, {getStudentName()}. We will get back to you shortly.
              </Typography>
            </DialogContent>
            <DialogActions style={{ justifyContent: 'center', padding: '12px' }}>
              <Button
                onClick={handleCloseSuccessDialog}
                variant="contained"
                color="primary"
                size="small"
                style={{ fontSize: '0.875rem', padding: '6px 16px' }}
              >
                Close
              </Button>
            </DialogActions>
          </Dialog>
        </>
      )}
    </Container>
  );
};

export default EnquiryPage;