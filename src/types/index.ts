export interface Certification {
  id: string;
  code: string;
  title: string;
  level: 'Foundational' | 'Associate' | 'Professional' | 'Specialty';
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  difficultyVal: number;
  color: string;
  glowColor: string;
  description: string;
  domains: Domain[];
  prerequisites: string[];
  examInfo: ExamInfo;
  salary: string;
  icon: string;
}

export interface Domain {
  name: string;
  percentage: number;
  topics: string[];
}

export interface ExamInfo {
  questions: number;
  duration: number; // minutes
  passingScore: number; // out of 1000
  format: string;
  cost: number; // USD
}

export interface Question {
  id: string;
  certId: string;
  domain: string;
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  service?: string;
  docUrl?: string;
}

export interface CourseModule {
  id: string;
  certId: string;
  order: number;
  title: string;
  description: string;
  duration: string; // "45 min"
  topics: string[];
  content: ContentBlock[];
}

export interface ContentBlock {
  type: 'text' | 'diagram' | 'keypoints' | 'comparison' | 'code' | 'video' | 'quiz';
  title?: string;
  body?: string;
  points?: string[];
  diagram?: DiagramData;
  rows?: ComparisonRow[];
  code?: string;
  language?: string;
  // video
  videoTitle?: string;
  videoDuration?: string;
  videoDescription?: string;
  videoChapters?: { time: string; label: string }[];
  youtubeId?: string;
  // quiz
  quizQuestion?: string;
  quizOptions?: string[];
  quizCorrectIndex?: number;
  quizExplanation?: string;
}

export interface DiagramData {
  type: 'vpc' | 'serverless' | 'ha' | 'pipeline' | 'iam' | 'storage' | 'ml' | 'security' | 'network';
  description: string;
}

export interface ComparisonRow {
  feature: string;
  values: string[];
}

export type Page =
  | { type: 'landing' }
  | { type: 'certifications' }
  | { type: 'exam'; certId: string }
  | { type: 'course'; certId: string; moduleId?: string }
  | { type: 'flashcards'; certId: string }
  | { type: 'cheatsheet'; certId: string };

export interface ExamSession {
  certId: string;
  questions: Question[];
  answers: (number | null)[];
  currentIndex: number;
  startTime: number;
  endTime?: number;
  mode: 'practice' | 'timed' | 'ai-adaptive';
  aiTargetDomains?: string[];
}

export interface PerformanceRecord {
  certId: string;
  domain: string;
  correct: number;
  total: number;
  lastPracticed: number;
}
