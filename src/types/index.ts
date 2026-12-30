export type ProgrammingLanguage = 'Python' | 'C' | 'Java';

export type ExperienceLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type ConceptName =
  | 'Variables'
  | 'Data Types'
  | 'Conditionals'
  | 'Loops'
  | 'Nested Loops'
  | 'Functions'
  | 'Arrays'
  | 'Recursion'
  | 'Searching'
  | 'Sorting';

export const ALL_CONCEPTS: ConceptName[] = [
  'Variables',
  'Data Types',
  'Conditionals',
  'Loops',
  'Nested Loops',
  'Functions',
  'Arrays',
  'Recursion',
  'Searching',
  'Sorting',
];

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  experienceLevel: ExperienceLevel;
  preferredLanguage: ProgrammingLanguage;
  learningGoal: string;
  streakDays: number;
  createdAt: string;
}

export interface ExecutionStep {
  step: number;
  line: number;
  state: string;
  output?: string;
}

export interface InvestigationStage {
  stage: number;
  title: string;
  status: 'passed' | 'flagged' | 'info';
  summary: string;
}

export interface CodeInvestigation {
  id: string;
  title: string;
  language: ProgrammingLanguage;
  code: string;
  executionMode: 'real_interpreter' | 'static_simulated';
  issueDetected: boolean;
  concept: ConceptName;
  misconceptionTitle: string;
  misconceptionDetail: string;
  confidence: number;
  flaggedLine?: number;
  explanation: string;
  correctedCode: string;
  trace: ExecutionStep[];
  stages: InvestigationStage[];
  createdAt: string;
}

export interface ConceptMastery {
  concept: ConceptName;
  masteryPercent: number;
  status: 'not_explored' | 'needs_work' | 'mastered';
  attemptsCount: number;
}

export interface QuizQuestion {
  id: string;
  conceptTag: string;
  prompt: string;
  code?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface AcademyChapter {
  id: string;
  moduleNumber: number;
  moduleTitle: string;
  title: string;
  durationMin: number;
  conceptTag: string;
  concept: ConceptName;
  ideaParagraph: string;
  ideaBullets: string[];
  workedExamples: Record<ProgrammingLanguage, string>;
  expectedOutput: string;
  exercisePrompt: string;
  exerciseAnswer: string;
  quizQuestions: QuizQuestion[];
}

export interface AcademyModule {
  moduleNumber: number;
  title: string;
  description: string;
  chapters: AcademyChapter[];
}

export interface ChapterProgress {
  chapterId: string;
  exerciseAttempted: boolean;
  quizScore: number | null;
  completed: boolean;
}

export interface WeeklyChallenge {
  id: string;
  weekNumber: number;
  title: string;
  difficulty: ExperienceLevel;
  timeLimitMin: number;
  dueDateLabel: string;
  questions: QuizQuestion[];
}

export interface ChallengeSubmission {
  id: string;
  challengeId: string;
  title: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  answers: Record<string, number>;
  submittedAt: string;
}

export interface StudyMaterial {
  id: string;
  filename: string;
  sizeKB: number;
  uploadedAt: string;
}

export type LabMode = 'predict' | 'find_mistake' | 'change_line';

export interface LabExercise {
  id: string;
  mode: LabMode;
  title: string;
  conceptTag: string;
  language: ProgrammingLanguage;
  prompt: string;
  code: string;
  // predict mode
  expectedOutput?: string;
  // find_mistake mode
  options?: string[];
  correctOptionIndex?: number;
  // change_line mode
  targetLineNumber?: number;
  replacementOptions?: string[];
  correctReplacementIndex?: number;
  explanation: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  points: number;
  unlocked: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  dateLabel: string;
  read: boolean;
  targetUrl: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: 'default' | 'success' | 'error';
}
