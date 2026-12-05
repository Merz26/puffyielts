export type QuestionType = 'cloze' | 'multiple_choice' | 'true_false' | 'essay';

export type ChapterId =
  | 'u1'
  | 'u2'
  | 'r1'
  | 'u3'
  | 'u4'
  | 'r2'
  | 'u5'
  | 'u6'
  | 'r3'
  | 'u7'
  | 'u8'
  | 'r4'
  | 'u9'
  | 'u10'
  | 'r5';

export type SubjectId = 'desc1c2' | 'quickspeak';

export interface McqSubItem {
  id: number;
  prompt: string;
  options: string[];
  correctOptionIndex: number;
  acceptableOptionIndices?: number[];
  explanation?: string;
}

export interface TfSubItem {
  id: number;
  prompt: string;
  correctBool: boolean;
  explanation?: string;
}

export interface Question {
  id: string;
  chapterId: ChapterId;
  chapterTitle: string;
  topic: string;
  type: QuestionType;
  lawReference: string; // e.g. "Unit 1 · Exercise A"
  title: string;
  content: string; // exercise instruction or prompt
  wordBox?: string; // optional word box / boxes shown above items
  passage?: string; // optional reading passage for passage-based MCQ exercises
  // For Cloze (single passage or grouped numbered sentences)
  clozeTemplate?: string; // Text with placeholders like {{1}}, {{2}}
  clozeBlanks?: {
    id: number;
    answer: string;
    acceptableAnswers?: string[];
    hint?: string;
    itemLabel?: string;
  }[];
  // For Multiple Choice (single or grouped exercise section)
  options?: string[];
  correctOptionIndex?: number;
  correctOptionText?: string;
  mcqItems?: McqSubItem[];
  // For True / False (single or grouped exercise section)
  correctBool?: boolean;
  tfItems?: TfSubItem[];
  // Explanations and Reference
  legalGround: string;
  explanation: string;
  // For Essay / Case Study
  modelAnswer?: string;
  evaluationCriteria?: {
    legalBasis: string;
    reasoning: string;
    conclusion: string;
  };
  ref?: string;
  ground?: string;
  tags?: string[];
  difficulty?: 'easy' | 'medium' | 'hard' | string;
  sourceDataset?: string;
}

export interface ChapterMeta {
  id: ChapterId;
  title: string;
  shortName: string;
  description: string;
  subtopics: string[];
  articleRange: string;
}

export interface GeminiEvaluation {
  score: number; // 0 to 10
  legal_basis_evaluation: string;
  argument_evaluation: string;
  feedback: string;
  suggested_answer: string;
}

export interface PlayerAnswer {
  questionId: string;
  type: QuestionType;
  selectedOption?: number;
  selectedOptionText?: string;
  selectedBool?: boolean;
  clozeAnswers?: Record<number, string>;
  subOptionAnswers?: Record<number, number>;
  subBoolAnswers?: Record<number, boolean>;
  essayText?: string;
  legalReasoningText?: string;
  isCorrect?: boolean;
  score?: number;
  geminiReview?: GeminiEvaluation;
}

export interface Player {
  id: string;
  name: string;
  avatar: string;
  isHost: boolean;
  isReady: boolean;
  progress: number; // e.g. 5 out of 10
  totalQuestions: number;
  submitted: boolean;
  submittedAt?: number;
  totalScore: number;
  answers: Record<string, PlayerAnswer>;
}

export interface RoomConfig {
  roomName: string;
  isPrivate: boolean;
  pinCode?: string;
  maxPlayers: number;
  timeLimitMinutes: number; // 0 = unlimited
  questionCount: number;
  questionTypes: QuestionType[];
  chapters: ChapterId[];
  specificTopics?: string[];
  perTypeCounts?: Record<QuestionType, number>;
  questionSource?: 'all' | 'grammar' | 'vocabulary' | 'review' | 'unattempted' | 'wrong' | 'bookmarked';
  subject?: SubjectId;
}

export type RoomStatus = 'waiting' | 'in_exam' | 'grading' | 'review';

export interface GameRoom {
  id: string;
  code: string;
  config: RoomConfig;
  status: RoomStatus;
  hostId: string;
  players: Record<string, Player>;
  questions: Question[];
  startedAt?: number;
  endsAt?: number;
  roundNumber: number;
}

export interface DurationEntry {
  id: string;
  subject: string;
  category: string;
  duration: string;
  renewal: string;
  legalBasis: string;
  note: string;
}

export interface DisputeCase {
  id: string;
  title: string;
  parties: string;
  category: string;
  summary: string;
  conflictPoint: string;
  resolution: string;
  legalLesson: string;
  keyArticles: string;
}

export interface Flashcard {
  id: string;
  chapterId: ChapterId;
  term: string;
  definition: string;
  legalBasis: string;
  practicalExample: string;
}
