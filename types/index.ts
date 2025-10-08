export type UserRole = 'farmer' | 'parent' | 'sarpanch' | 'admin';
export type Language = 'hi' | 'en' | 'ta' | 'te' | 'bn' | 'mr' | 'gu';
export type AgentType = 'farm' | 'education' | 'welfare' | 'market' | 'power' | 'water';
export type Priority = 'low' | 'medium' | 'high' | 'urgent';
export type RiskLevel = 'low' | 'medium' | 'high';
export type ApplicationStatus = 'draft' | 'submitted' | 'approved' | 'rejected';

export interface Village {
  id: string;
  name: string;
  district: string;
  state: string;
  population: number;
  coordinates?: {
    lat: number;
    lng: number;
  };
  createdAt: Date;
}

export interface User {
  id: string;
  villageId: string;
  phone: string;
  name: string;
  role: UserRole;
  language: Language;
  createdAt: Date;
}

export interface Farmer {
  id: string;
  userId: string;
  landSize: number;
  crops: string[];
  soilType: string;
  irrigationType: 'drip' | 'flood' | 'rain-fed';
  hasIotSensors: boolean;
  createdAt: Date;
}

export interface Student {
  id: string;
  parentUserId: string;
  name: string;
  age: number;
  grade: string;
  schoolName: string;
  attendanceRate: number;
  riskLevel: RiskLevel;
  createdAt: Date;
}

export interface Alert {
  id: string;
  userId: string;
  agentType: AgentType;
  priority: Priority;
  title: string;
  message: string;
  actionRequired: boolean;
  isRead: boolean;
  delivered: boolean;
  deliveryMethod: 'sms' | 'voice' | 'app' | 'whatsapp';
  metadata: Record<string, any>;
  createdAt: Date;
}

export interface AgentActivity {
  id: string;
  agentType: AgentType;
  villageId: string;
  actionType: 'prediction' | 'alert' | 'recommendation' | 'auto_draft';
  description: string;
  reasoning: string;
  confidenceScore: number;
  requiresApproval: boolean;
  approved?: boolean;
  approvedBy?: string;
  metadata: Record<string, any>;
  createdAt: Date;
}

export interface WeatherData {
  id: string;
  villageId: string;
  date: Date;
  temperatureMin: number;
  temperatureMax: number;
  rainfall: number;
  humidity: number;
  windSpeed: number;
  forecastDays: number;
  createdAt: Date;
}

export interface MarketPrice {
  id: string;
  mandiName: string;
  district: string;
  state: string;
  commodity: string;
  priceMin: number;
  priceMax: number;
  priceModal: number;
  unit: string;
  date: Date;
  createdAt: Date;
}

export interface WelfareScheme {
  id: string;
  name: string;
  description: string;
  category: 'agriculture' | 'education' | 'health' | 'housing';
  eligibilityCriteria: Record<string, any>;
  benefits: string;
  applicationUrl: string;
  isActive: boolean;
  createdAt: Date;
}

export interface ScholarshipApplication {
  id: string;
  studentId: string;
  schemeId: string;
  status: ApplicationStatus;
  autoDrafted: boolean;
  draftData: Record<string, any>;
  submittedAt?: Date;
  createdAt: Date;
}

export interface OfflineQueueItem {
  id: string;
  userId: string;
  actionType: string;
  payload: Record<string, any>;
  synced: boolean;
  createdAt: Date;
}
