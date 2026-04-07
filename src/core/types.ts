export type ScreenName =
  | 'Landing'
  | 'Register'
  | 'EmailVerify'
  | 'Eligibility'
  | 'Payment'
  | 'PaymentSuccess'
  | 'Creative'
  | 'Quiz'
  | 'QuizCorrect'
  | 'QuizIncorrect'
  | 'QuizTimeout'
  | 'EntryAccepted'
  | 'Results'
  | 'Dashboard';

export interface NavProps {
  onNavigate: (screen: ScreenName) => void;
}

export interface Prize {
  id: string;
  name: string;
  value: string;
  tag: string;
  status: 'current' | 'coming-soon';
}

export interface QuizOption {
  letter: string;
  text: string;
}

export interface QuizQuestion {
  id: number;
  text: string;
  type: string;
  options: QuizOption[];
  correct: string;
}

export interface Entry {
  ref: string;
  date: string;
  status: 'pending' | 'submitted' | 'shortlisted' | 'incomplete';
  wordCount?: number;
}

export interface RubricItem {
  label: string;
  score: number;
  maxScore: number;
  color: string;
}

export interface StepItem {
  num: number;
  title: string;
  desc: string;
}

export interface FeatureItem {
  icon: string;
  label: string;
  desc: string;
}

export interface BrandItem {
  name: string;
  logo: string;
}
