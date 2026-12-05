import { SubjectId } from '../types';

export interface SavedQuestionState {
  clozeInputs?: Record<number, string>;
  selectedOption?: number | null;
  selectedOptionText?: string | null;
  selectedBool?: boolean | null;
  subOptionAnswers?: Record<number, number>;
  subBoolAnswers?: Record<number, boolean>;
  legalReasoningText?: string;
  essayText?: string;
  showResult?: boolean;
  score?: number;
  isCorrect?: boolean;
  geminiResult?: any;
  updatedAt: number;
}

export interface UserStudyData {
  bookmarks: string[]; // Question IDs or blank keys
  completedQuestions: Record<string, {
    score: number;
    lastAttemptAt: number;
    isCorrect: boolean;
  }>;
  wrongQuestionIds: string[];
  questionStates?: Record<string, SavedQuestionState>;
  userProfile: {
    name: string;
    avatar: string;
  };
}

const DESC1C2_STORAGE_KEY = 'desc1c2_learning_platform_data_v2';
const ACTIVE_SUBJECT_KEY = 'desc1c2_active_subject';

export const AVATAR_OPTIONS = [
  '🐱', '🐰', '🦊', '🐼', '🐻', '🐸',
  '🐧', '🐨', '🐥', '🐶', '🦄', '🐭', '🐮',
  '🌐', '📈', '🎯', '🚀', '💼', '💡', '🚢', '🏛️'
];

function getSubjectKey(_subject: SubjectId): string {
  return DESC1C2_STORAGE_KEY;
}

export function getActiveSubject(): SubjectId {
  try {
    const saved = localStorage.getItem(ACTIVE_SUBJECT_KEY);
    if (saved === 'quickspeak' || saved === 'desc1c2') {
      return saved;
    }
  } catch (e) {
    console.error(e);
  }
  return 'desc1c2';
}

export function saveActiveSubject(subject: SubjectId): void {
  try {
    localStorage.setItem(ACTIVE_SUBJECT_KEY, subject);
  } catch (e) {
    console.error(e);
  }
}

export function getInitialStudyData(subject: SubjectId = 'desc1c2'): UserStudyData {
  const key = getSubjectKey(subject);
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (!parsed.questionStates) parsed.questionStates = {};
      return parsed;
    }
  } catch (e) {
    console.error(`Failed to load ${subject} study data from localStorage`, e);
  }

  return {
    bookmarks: [],
    completedQuestions: {},
    wrongQuestionIds: [],
    questionStates: {},
    userProfile: {
      name: 'Học viên DesC1&C2',
      avatar: '🦊',
    },
  };
}

export function saveStudyData(data: UserStudyData, subject: SubjectId = 'desc1c2'): void {
  const key = getSubjectKey(subject);
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error(`Failed to save ${subject} study data to localStorage`, e);
  }
}
