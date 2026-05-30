export type Role = 'student' | 'teacher' | 'admin';
export type EducationLevel = 'school' | 'high_school' | 'university' | 'advanced';
export type SubscriptionStatus = 'free' | 'premium';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: Role;
  educationLevel: EducationLevel;
  subscriptionStatus: SubscriptionStatus;
  summaryCount: number;
  createdAt: string;
  lastLogin: string;
}

export interface ExamQuestion {
  question: string;
  answer: string;
  explanation?: string;
}

export interface Flashcard {
  front: string;
  back: string;
}

export interface StudyMaterial {
  id: string;
  userId: string;
  title: string;
  category: string;
  educationLevel: EducationLevel;
  fileName?: string;
  summary: string;
  explanation: string;
  keyPoints: string[];
  examQuestions: ExamQuestion[];
  flashcards: Flashcard[];
  keywords: string[];
  studyNotes: string;
  revisionSheets: string;
  createdAt: string;
}

export interface ActivityLog {
  id: string;
  userId: string;
  email: string;
  action: string;
  details: string;
  timestamp: string;
}

export interface AppTranslation {
  [key: string]: {
    en: string;
    ar: string;
  };
}
