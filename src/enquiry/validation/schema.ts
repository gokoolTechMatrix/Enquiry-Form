import * as yup from 'yup';

// Define class to age mapping for validation
export const classAgeMap: Record<string, { min: number; max: number }> = {
  'Nursery': { min: 3, max: 4 },
  'LKG': { min: 4, max: 5 },
  'UKG': { min: 5, max: 6 },
  '1': { min: 5, max: 7 },
  '2': { min: 6, max: 8 },
  '3': { min: 7, max: 9 },
  '4': { min: 8, max: 10 },
  '5': { min: 9, max: 11 },
  '6': { min: 10, max: 12 },
  '7': { min: 11, max: 13 },
  '8': { min: 12, max: 14 },
  '9': { min: 13, max: 15 },
  '10': { min: 14, max: 16 },
  '11': { min: 15, max: 17 },
  '12': { min: 16, max: 18 },
};

// Validation schema for Step 1 - Phone Verification
export const phoneVerificationSchema = yup.object().shape({
  phone: yup
    .string()
    .required('Phone number is required')
    .matches(/^\+[1-9]\d{8,14}$/, 'Please enter a valid phone number (E.164 format)')
});

// Validation schema for Step 2 - Student & Parent Details
export const studentParentSchema = yup.object().shape({
  // Student details
  firstName: yup
    .string()
    .required('First name is required')
    .min(2, 'First name must be at least 2 characters')
    .max(60, 'First name must be at most 60 characters')
    .matches(/^[a-zA-Z\s\-']+$/, 'First name can only contain letters, spaces, hyphens, and apostrophes'),
  
  middleName: yup
    .string()
    .nullable()
    .max(60, 'Middle name must be at most 60 characters')
    .matches(/^[a-zA-Z\s\-']*$/, 'Middle name can only contain letters, spaces, hyphens, and apostrophes'),
  
  lastName: yup
    .string()
    .required('Last name is required')
    .min(1, 'Last name must be at least 1 character')
    .max(60, 'Last name must be at most 60 characters')
    .matches(/^[a-zA-Z\s\-']+$/, 'Last name can only contain letters, spaces, hyphens, and apostrophes'),
  
  dateOfBirth: yup
    .date()
    .required('Date of birth is required')
    .max(new Date(), 'Date of birth cannot be in the future')
    .test('age-check', 'Please check the age requirements for the selected class', function(value: Date | undefined) {
      const { classApplying } = this.parent;
      if (!value || !classApplying) return true;
      
      const age = Math.floor((new Date().getTime() - new Date(value).getTime()) / (365.25 * 24 * 60 * 60 * 1000));
      const ageRange = classAgeMap[classApplying];
      
      if (!ageRange) return true;
      
      return age >= ageRange.min && age <= ageRange.max;
    }),
  
  gender: yup
    .string()
    .oneOf(['Male', 'Female', 'Other', 'Prefer not to say'], 'Please select a valid gender'),
  
  classApplying: yup
    .string()
    .required('Class applying for is required')
    .oneOf([
      'Nursery', 'LKG', 'UKG', 
      '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'
    ], 'Please select a valid class'),
  
  currentSchool: yup
    .string()
    .nullable()
    .max(100, 'School name must be at most 100 characters'),
  
  specialNeeds: yup
    .string()
    .nullable()
    .max(500, 'Special needs description must be at most 500 characters'),
  
  // Parent details
  parentName: yup
    .string()
    .required('Parent/Guardian name is required')
    .min(2, 'Parent/Guardian name must be at least 2 characters')
    .max(60, 'Parent/Guardian name must be at most 60 characters')
    .matches(/^[a-zA-Z\s\-']+$/, 'Parent/Guardian name can only contain letters, spaces, hyphens, and apostrophes'),
  
  relationship: yup
    .string()
    .required('Relationship is required')
    .oneOf(['Father', 'Mother', 'Guardian', 'Other'], 'Please select a valid relationship'),
  
  parentPhone: yup
    .string()
    .nullable()
    .test('phone-validation', 'Please enter a valid phone number (Ex. +91XXXXXXXXXX)', function(value) {
      // If value is null/undefined/empty, pass validation
      if (!value || value.trim() === '') {
        return true;
      }
      // Otherwise, validate the E.164 format
      return /^\+[1-9]\d{8,14}$/.test(value);
    }),
  
  parentEmail: yup
    .string()
    .nullable()
    .email('Please enter a valid email address')
    .max(100, 'Email must be at most 100 characters'),
  
  alternateContact: yup
    .string()
    .nullable()
    .max(100, 'Alternate contact must be at most 100 characters'),
  
  occupation: yup
    .string()
    .nullable()
    .max(100, 'Occupation must be at most 100 characters'),
  
  annualIncome: yup
    .string()
    .nullable()
    .test('income-validation', 'Please select a valid income range', function(value) {
      // If value is null, undefined, or empty string, pass validation
      if (value === null || value === undefined || value === '') {
        return true;
      }
      // Otherwise, validate against the allowed values
      const validValues = [
        'Below ₹2 Lakhs', 
        '₹2 Lakhs - ₹5 Lakhs', 
        '₹5 Lakhs - ₹10 Lakhs', 
        '₹10 Lakhs - ₹20 Lakhs', 
        'Above ₹20 Lakhs'
      ];
      return validValues.includes(value);
    }),
});

// Validation schema for Step 3 - Address & Preferences
export const addressPreferencesSchema = yup.object().shape({
  addressLine: yup
    .string()
    .required('Address line is required')
    .min(5, 'Address must be at least 5 characters')
    .max(200, 'Address must be at most 200 characters'),
  
  city: yup
    .string()
    .required('City is required')
    .min(2, 'City must be at least 2 characters')
    .max(50, 'City must be at most 50 characters')
    .matches(/^[a-zA-Z\s\-']+$/, 'City can only contain letters, spaces, hyphens, and apostrophes'),
  
  state: yup
    .string()
    .required('State is required')
    .min(2, 'State must be at least 2 characters')
    .max(50, 'State must be at most 50 characters')
    .matches(/^[a-zA-Z\s\-']+$/, 'State can only contain letters, spaces, hyphens, and apostrophes'),
  
  pincode: yup
    .string()
    .required('Pincode is required')
    .matches(/^\d{6}$/, 'Pincode must be exactly 6 digits'),
  
  country: yup
    .string()
    .required('Country is required')
    .default('India'),
  
  academicSession: yup
    .string()
    .required('Academic session is required')
    .oneOf(['2024-25', '2025-26'], 'Please select a valid academic session'),
  
  branch: yup
    .string()
    .required('Branch is required')
    .oneOf(['Main', 'East Wing', 'City Campus'], 'Please select a valid branch'),
  
  transportRequired: yup
    .boolean(),
  
  hostelRequired: yup
    .boolean(),
  
  referralSource: yup
    .string()
    .required('Please tell us how you heard about us')
    .oneOf([
      'Website', 'Walk-in', 'Referral', 'Social', 'Campaign', 'Other'
    ], 'Please select a valid source'),
  
  referralDetails: yup
    .string()
    .when('referralSource', {
      is: 'Other',
      then: (schema) => schema
        .required('Please provide details when selecting "Other"')
        .min(3, 'Details must be at least 3 characters')
        .max(100, 'Details must be at most 100 characters'),
      otherwise: (schema) => schema.nullable()
    }),
  
  consent: yup
    .boolean()
    .required('You must consent to proceed')
    .oneOf([true], 'You must agree to the terms and conditions'),
  
  whatsappUpdates: yup
    .boolean(),
});

// Combined schema for the entire form
export const admissionEnquirySchema = yup.object().shape({
  // Step 1 fields (purpose of enquiry)
  purposeOfEnquiry: yup
    .string()
    .required('Purpose of enquiry is required')
    .min(10, 'Purpose of enquiry must be at least 10 characters')
    .max(500, 'Purpose of enquiry must be at most 500 characters'),

  // Step 2 fields
  firstName: yup
    .string()
    .required('First name is required')
    .min(2, 'First name must be at least 2 characters')
    .max(60, 'First name must be at most 60 characters')
    .matches(/^[a-zA-Z\s\-']+$/, 'First name can only contain letters, spaces, hyphens, and apostrophes'),
  
  middleName: yup
    .string()
    .nullable()
    .max(60, 'Middle name must be at most 60 characters')
    .matches(/^[a-zA-Z\s\-']*$/, 'Middle name can only contain letters, spaces, hyphens, and apostrophes'),
  
  lastName: yup
    .string()
    .required('Last name is required')
    .min(1, 'Last name must be at least 1 character')
    .max(60, 'Last name must be at most 60 characters')
    .matches(/^[a-zA-Z\s\-']+$/, 'Last name can only contain letters, spaces, hyphens, and apostrophes'),
  
  dateOfBirth: yup
    .date()
    .required('Date of birth is required')
    .max(new Date(), 'Date of birth cannot be in the future')
    .test('age-check', 'Please check the age requirements for the selected class', function(value: Date | undefined) {
      const { classApplying } = this.parent;
      if (!value || !classApplying) return true;
      
      const age = Math.floor((new Date().getTime() - new Date(value).getTime()) / (365.25 * 24 * 60 * 60 * 1000));
      const ageRange = classAgeMap[classApplying];
      
      if (!ageRange) return true;
      
      return age >= ageRange.min && age <= ageRange.max;
    }),
  
  gender: yup
    .string()
    .oneOf(['Male', 'Female', 'Other', 'Prefer not to say'], 'Please select a valid gender'),
  
  classApplying: yup
    .string()
    .required('Class applying for is required')
    .oneOf([
      'Nursery', 'LKG', 'UKG', 
      '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'
    ], 'Please select a valid class'),
  
  currentSchool: yup
    .string()
    .nullable()
    .max(100, 'School name must be at most 100 characters'),
  
  specialNeeds: yup
    .string()
    .nullable()
    .max(500, 'Special needs description must be at most 500 characters'),
  
  parentName: yup
    .string()
    .required('Parent/Guardian name is required')
    .min(2, 'Parent/Guardian name must be at least 2 characters')
    .max(60, 'Parent/Guardian name must be at most 60 characters')
    .matches(/^[a-zA-Z\s\-']+$/, 'Parent/Guardian name can only contain letters, spaces, hyphens, and apostrophes'),
  
  relationship: yup
    .string()
    .required('Relationship is required')
    .oneOf(['Father', 'Mother', 'Guardian', 'Other'], 'Please select a valid relationship'),
  
  parentPhone: yup
    .string()
    .nullable()
    .test('phone-validation', 'Please enter a valid phone number (Ex. +91XXXXXXXXXX)', function(value) {
      // If value is null/undefined/empty, pass validation
      if (!value || value.trim() === '') {
        return true;
      }
      // Otherwise, validate the E.164 format
      return /^\+[1-9]\d{8,14}$/.test(value);
    }),
  
  parentEmail: yup
    .string()
    .nullable()
    .email('Please enter a valid email address')
    .max(100, 'Email must be at most 100 characters'),
  
  alternateContact: yup
    .string()
    .nullable()
    .max(100, 'Alternate contact must be at most 100 characters'),
  
  occupation: yup
    .string()
    .nullable()
    .max(100, 'Occupation must be at most 100 characters'),
  
  annualIncome: yup
    .string()
    .nullable()
    .test('income-validation', 'Please select a valid income range', function(value) {
      // If value is null, undefined, or empty string, pass validation
      if (value === null || value === undefined || value === '') {
        return true;
      }
      // Otherwise, validate against the allowed values
      const validValues = [
        'Below ₹2 Lakhs', 
        '₹2 Lakhs - ₹5 Lakhs', 
        '₹5 Lakhs - ₹10 Lakhs', 
        '₹10 Lakhs - ₹20 Lakhs', 
        'Above ₹20 Lakhs'
      ];
      return validValues.includes(value);
    }),
  
  // Step 3 fields
  addressLine: yup
    .string()
    .required('Address line is required')
    .min(5, 'Address must be at least 5 characters')
    .max(200, 'Address must be at most 200 characters'),
  
  city: yup
    .string()
    .required('City is required')
    .min(2, 'City must be at least 2 characters')
    .max(50, 'City must be at most 50 characters')
    .matches(/^[a-zA-Z\s\-']+$/, 'City can only contain letters, spaces, hyphens, and apostrophes'),
  
  state: yup
    .string()
    .required('State is required')
    .min(2, 'State must be at least 2 characters')
    .max(50, 'State must be at most 50 characters')
    .matches(/^[a-zA-Z\s\-']+$/, 'State can only contain letters, spaces, hyphens, and apostrophes'),
  
  pincode: yup
    .string()
    .required('Pincode is required')
    .matches(/^\d{6}$/, 'Pincode must be exactly 6 digits'),
  
  country: yup
    .string()
    .required('Country is required')
    .default('India'),
  
  academicSession: yup
    .string()
    .required('Academic session is required')
    .oneOf(['2024-25', '2025-26'], 'Please select a valid academic session'),
  
  branch: yup
    .string()
    .required('Branch is required')
    .oneOf(['Main', 'East Wing', 'City Campus'], 'Please select a valid branch'),
  
  transportRequired: yup
    .boolean(),
  
  hostelRequired: yup
    .boolean(),
  
  referralSource: yup
    .string()
    .required('Please tell us how you heard about us')
    .oneOf([
      'Website', 'Walk-in', 'Referral', 'Social', 'Campaign', 'Other'
    ], 'Please select a valid source'),
  
  referralDetails: yup
    .string()
    .when('referralSource', {
      is: 'Other',
      then: (schema) => schema
        .required('Please provide details when selecting "Other"')
        .min(3, 'Details must be at least 3 characters')
        .max(100, 'Details must be at most 100 characters'),
      otherwise: (schema) => schema.nullable()
    }),
  
  consent: yup
    .boolean()
    .required('You must consent to proceed')
    .oneOf([true], 'You must agree to the terms and conditions'),
  
  whatsappUpdates: yup
    .boolean(),
});

export type AdmissionEnquiryFormData = yup.InferType<typeof admissionEnquirySchema>;
