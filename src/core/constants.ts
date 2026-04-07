import type { Prize, QuizQuestion, StepItem, FeatureItem, RubricItem } from './types';

export const APP_NAME = 'The Big Skill Challenge™';
export const TAGLINE = 'Answer the prompt · Win the prize · Pure skill';
export const FOOTER_TEXT = 'Pure skill. One prize. One winner.';
export const POWERED_BY = 'Powered by Lucid Engine AI™';

export const ENTRY_REF = 'TBSC-2026-004521';
export const ENTRY_FEE = 'A$2.99';
export const MAX_ENTRIES = 10;
export const QUIZ_QUESTIONS_TOTAL = 15;
export const QUIZ_TIME_LIMIT = 30;
export const CREATIVE_TIME_LIMIT = 120;
export const REQUIRED_WORD_COUNT = 25;
export const CREATIVE_PROMPT = 'In exactly 25 words, tell us why you should win this prize.';

export const PRIZES: Prize[] = [
  {
    id: '1',
    name: 'BMW X5 SUV',
    value: 'Value ~A$65,000',
    tag: 'This Competition',
    status: 'current',
  },
  {
    id: '2',
    name: 'Luxury Caravan',
    value: 'Value ~A$120,000',
    tag: 'Next Competition',
    status: 'coming-soon',
  },
  {
    id: '3',
    name: '48ft Superyacht',
    value: 'Value ~A$2,400,000',
    tag: 'Future Competition',
    status: 'coming-soon',
  },
];

export const QUIZ_SAMPLE: QuizQuestion = {
  id: 3,
  text: 'A business doubles its revenue each year. If it earns A$12,500 in Year 1, in which year does it first exceed A$100,000?',
  type: 'Multiple Choice',
  options: [
    { letter: 'A', text: 'Year 3' },
    { letter: 'B', text: 'Year 4' },
    { letter: 'C', text: 'Year 5' },
    { letter: 'D', text: 'Year 6' },
  ],
  correct: 'B',
};

export const HOW_IT_WORKS: StepItem[] = [
  { num: 1, title: 'Register & Pay', desc: 'Create your account and pay the small entry fee of A$2.99.' },
  { num: 2, title: 'Pass the Quiz', desc: 'Answer 15 skill questions — all correct, within the time limit.' },
  { num: 3, title: 'Creative Submission', desc: 'Submit your 25-word answer in exactly 120 seconds.' },
  { num: 4, title: 'AI Evaluation', desc: 'Lucid Engine AI™ scores entries against a fixed rubric.' },
  { num: 5, title: 'Winner Selected', desc: '3 independent human judges confirm the final winner.' },
];

export const AI_FEATURES: FeatureItem[] = [
  { icon: '🧠', label: 'Structured AI', desc: 'Deterministic evaluation engine' },
  { icon: '📊', label: 'Fixed Rubric', desc: 'Consistent scoring criteria' },
  { icon: '👥', label: 'Human Judges', desc: 'Final verification by 3 judges' },
  { icon: '🔒', label: 'Anti-Cheat', desc: 'Session monitoring active' },
];

export const RUBRIC: RubricItem[] = [
  { label: 'Relevance', score: 24, maxScore: 25, color: '#a904ac' },
  { label: 'Originality', score: 22, maxScore: 25, color: '#7C3AED' },
  { label: 'Clarity', score: 25, maxScore: 25, color: '#007185' },
  { label: 'Word Count', score: 25, maxScore: 25, color: '#4ADE80' },
];

export const AUDIT_TRAIL = [
  { event: 'Entry submitted', time: '18 Mar 2026, 14:32:07 UTC' },
  { event: 'AI evaluation started', time: '18 Mar 2026, 14:32:09 UTC' },
  { event: 'Rubric scoring complete — Score: 94/100', time: '18 Mar 2026, 14:32:11 UTC' },
  { event: 'Shortlist threshold met — Top 0.01%', time: '18 Mar 2026, 14:32:11 UTC' },
];

export const BRANDS = ['Nike', 'Apple', 'Tesla', 'Google', 'Amazon', 'Samsung'];
