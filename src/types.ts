export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type SignCategory = 'Regulatory' | 'Warning' | 'Informatory';

export interface TrafficSign {
  id: string;
  name: string;
  category: SignCategory;
  shape: string;
  meaning: string;
  explanation: string;
  legalRef: string;
  example: string;
}

export interface TrafficRuleTopic {
  id: string;
  title: string;
  category: 'Road Discipline' | 'Lane Discipline' | 'Speed Limits' | 'Pedestrian Safety' | 'Traffic Signals' | 'Overtaking & Parking';
  summary: string;
  explanation: string[];
  examples: string[];
  legalRef: string;
  penalty?: string;
}

export interface SafetyTopic {
  id: string;
  title: string;
  badge: string;
  summary: string;
  keyPoints: string[];
  dos: string[];
  donts: string[];
  legalRef: string;
}

export interface PenaltyItem {
  id: string;
  offence: string;
  category: 'Documents' | 'Safety Gear' | 'Driving Offences' | 'Serious & Juvenile' | 'Overloading';
  section: string;
  firstOffence: string;
  repeatOffence: string;
  additionalAction: string;
  notes: string;
}

export interface LegalProvision {
  id: string;
  title: string;
  section: string;
  act: string;
  category: 'Licences' | 'Safety' | 'Driving Rules' | 'Penalties' | 'Documents' | 'Emergency';
  summary: string;
  plainEnglish: string;
  penalty?: string;
  sourceName: string;
  sourceUrl: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Licences' | 'Documents' | 'Penalties & Challans' | 'Road Safety' | 'Driving Rules' | 'Emergencies';
  legalRef: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  legalRef: string;
  difficulty: Difficulty;
  topic: string;
  signId?: string;
}

export interface QuizAttempt {
  id: string;
  quizType: 'Traffic Rules Quiz' | 'Traffic Signs Quiz' | 'Beginner Knowledge Test' | 'Intermediate Knowledge Test' | 'Advanced Knowledge Test';
  date: string;
  totalQuestions: number;
  correctAnswers: number;
  percentage: number;
  answers: {
    questionId: string;
    selectedIndex: number;
    correctIndex: number;
    question: string;
    options: [string, string, string, string];
    explanation: string;
    legalRef: string;
    signId?: string;
  }[];
}

export interface RecentItem {
  id: string;
  title: string;
  type: string;
  route: string;
  viewedAt: string;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  salt: string;
  state: string;
  vehicleType: string;
  bio: string;
  joinedAt: string;
}

export interface LearningState {
  completedModules: string[];
  savedRuleIds: string[];
  recentItems: RecentItem[];
  quizHistory: QuizAttempt[];
}

export const LEARNING_MODULES = [
  { id: 'traffic-rules', title: 'Basic Traffic Rules', route: '/traffic-rules' },
  { id: 'traffic-signals', title: 'Traffic Signals', route: '/signals' },
  { id: 'traffic-signs', title: 'Traffic Signs', route: '/signs' },
  { id: 'road-safety', title: 'Road Safety Awareness', route: '/road-safety' },
  { id: 'driving-licence', title: 'Driving Licence Guide', route: '/driving-licence' },
  { id: 'vehicle-documents', title: 'Vehicle Documents', route: '/documents' },
  { id: 'speed-parking', title: 'Speed, Overtaking & Parking', route: '/speed-parking' },
  { id: 'penalties', title: 'Violations & Penalties', route: '/penalties' },
  { id: 'accident-awareness', title: 'Accident & Emergency Response', route: '/accidents' },
  { id: 'mv-act', title: 'Motor Vehicles Act, 1988', route: '/mv-act' },
] as const;

export const OFFICIAL_SOURCES = {
  parivahan: 'https://parivahan.gov.in/',
  sarathi: 'https://sarathi.parivahan.gov.in/',
  echallan: 'https://echallan.parivahan.gov.in/',
  morth: 'https://morth.nic.in/',
  indiaCodeMVAct: 'https://www.indiacode.nic.in/handle/123456789/1798',
  digilocker: 'https://www.digilocker.gov.in/',
  pibSpeed: 'https://pib.gov.in/',
};

