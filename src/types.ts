export type Language = 'en' | 'es' | 'zh' | 'tl';
export type TextSize = 'normal' | 'large' | 'xlarge';
export type ContrastMode = 'normal' | 'high-contrast';

export interface ServiceDetail {
  id: string;
  title: string;
  category: 'medical' | 'rehabilitation' | 'social' | 'nutrition' | 'support';
  iconName: string;
  regRef: string;
  summary: string;
  details: string[];
  staffing: string;
  benefitForSeniors: string;
}

export interface StateStandardSection {
  id: string;
  codeRef: string;
  title: string;
  summary: string;
  requirements: string[];
  complianceHighlight: string;
}

export interface IntakeStep {
  stepNumber: number;
  title: string;
  subtitle: string;
  description: string;
  responsibleParty: string;
  estimatedTimeframe: string;
  checklistItems: string[];
}

export interface EligibilityQuestion {
  id: string;
  question: string;
  helpText?: string;
  options: {
    label: string;
    points: number;
    explanation?: string;
  }[];
}

export interface ContactFormData {
  fullName: string;
  phone: string;
  email: string;
  role: 'senior' | 'family_caregiver' | 'physician' | 'case_manager' | 'other';
  preferredLanguage: string;
  mediCalStatus: string;
  participantName?: string;
  participantDob?: string;
  primaryMedicalConditions: string;
  requestedServices: string[];
  message: string;
  preferredContactTime: string;
}

export interface CenterInfo {
  name: string;
  subtitle: string;
  tagline: string;
  address: string;
  cityStateZip: string;
  neighborhood: string;
  phone: string;
  fax: string;
  email: string;
  licenseNumber: string;
  operatingHours: string;
  cbasCode: string;
}
