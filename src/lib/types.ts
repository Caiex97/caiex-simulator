// Tipos principais do sistema de simulados

export type ExamType = 'ENEM' | 'SARESP' | 'DETRAN';

export type StudyMode = 'complete' | 'subject' | 'review' | 'quick';

export type QuestionType = 'multiple_choice' | 'assertion' | 'graph_interpretation' | 'essay';

export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  plan: 'free' | 'premium' | 'pro';
  createdAt: Date;
  studyGoals: StudyGoal[];
}

export interface StudyGoal {
  id: string;
  examType: ExamType;
  targetDate: Date;
  targetScore: number;
  currentLevel: number;
}

export interface Question {
  id: string;
  examType: ExamType;
  subject: string;
  topic: string;
  year?: number;
  difficulty: DifficultyLevel;
  type: QuestionType;
  statement: string;
  image?: string;
  alternatives?: Alternative[];
  correctAnswer: string;
  explanation: string;
  reference?: string;
  competency?: string;
}

export interface Alternative {
  id: string;
  letter: 'A' | 'B' | 'C' | 'D' | 'E';
  text: string;
}

export interface Simulation {
  id: string;
  userId: string;
  examType: ExamType;
  mode: StudyMode;
  questions: Question[];
  answers: Answer[];
  startedAt: Date;
  completedAt?: Date;
  duration: number; // em minutos
  score?: number;
  report?: SimulationReport;
}

export interface Answer {
  questionId: string;
  selectedAnswer: string;
  isCorrect: boolean;
  timeSpent: number; // em segundos
  markedForReview: boolean;
}

export interface SimulationReport {
  totalQuestions: number;
  correctAnswers: number;
  score: number;
  timeSpent: number;
  subjectPerformance: SubjectPerformance[];
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
}

export interface SubjectPerformance {
  subject: string;
  total: number;
  correct: number;
  percentage: number;
  averageTime: number;
}

export interface StudyPlan {
  id: string;
  userId: string;
  examType: ExamType;
  weeklyGoal: number; // horas por semana
  subjects: SubjectPlan[];
  adaptiveSettings: AdaptiveSettings;
}

export interface SubjectPlan {
  subject: string;
  priority: 'high' | 'medium' | 'low';
  hoursPerWeek: number;
  currentLevel: number;
  targetLevel: number;
}

export interface AdaptiveSettings {
  repetitionInterval: number;
  difficultyAdjustment: boolean;
  focusOnWeaknesses: boolean;
  spacedRepetition: boolean;
}

export interface UserStats {
  totalStudyTime: number;
  simulationsCompleted: number;
  averageScore: number;
  streak: number;
  badges: Badge[];
  ranking: UserRanking;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt: Date;
}

export interface UserRanking {
  position: number;
  city?: string;
  state?: string;
  national: number;
  points: number;
}

// Constantes do sistema
export const EXAM_CONFIGS = {
  ENEM: {
    name: 'ENEM',
    totalQuestions: 180,
    duration: 330, // 5h30min por dia
    subjects: ['Linguagens', 'Matemática', 'Ciências Humanas', 'Ciências da Natureza'],
    hasEssay: true,
    passingScore: 450,
  },
  SARESP: {
    name: 'SARESP',
    totalQuestions: 60,
    duration: 180, // 3h
    subjects: ['Língua Portuguesa', 'Matemática', 'Ciências Humanas', 'Ciências da Natureza'],
    hasEssay: true,
    passingScore: 250,
  },
  DETRAN: {
    name: 'CNH/DETRAN',
    totalQuestions: 30,
    duration: 40, // 40min
    subjects: ['Legislação', 'Direção Defensiva', 'Primeiros Socorros', 'Meio Ambiente', 'Mecânica'],
    hasEssay: false,
    passingScore: 70, // 70% de acerto
  },
} as const;

export const STUDY_MODES = {
  complete: 'Simulado Completo',
  subject: 'Por Disciplina',
  review: 'Revisão Espaçada',
  quick: 'Treino Rápido',
} as const;