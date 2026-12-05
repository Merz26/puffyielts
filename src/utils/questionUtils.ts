import { Question } from '../types';

/**
 * Detect options that must stay anchored at the bottom of the MCQ options list
 * (such as "Tất cả các đáp án trên đều đúng", "Cả A, B, C", "Không có đáp án nào đúng", etc.)
 */
export function isAnchoredBottomOption(text: string): boolean {
  if (!text) return false;
  // Clean text and remove leading prefixes like "A. ", "a) ", "1. ", etc.
  const clean = text
    .toLowerCase()
    .trim()
    .replace(/^([a-d0-9][\.\)\:\-]\s*)/i, '');

  const anchoredPatterns = [
    /tất cả.*đều đúng/i,
    /tất cả.*đều sai/i,
    /tất cả.*(trên|nêu trên)/i,
    /tất cả\s+(đúng|sai)/i,
    /tất cả\s+[a-d]/i,
    /cả\s+[a-d].*đều đúng/i,
    /cả\s+[a-d].*đều sai/i,
    /cả\s+[a-d].*(và|&|,)\s*[a-d]/i,
    /cả\s+(ba|3|hai|2|bốn|4)\s+(đáp án|phương án|lựa chọn|câu|ý)/i,
    /cả\s+hai/i,
    /không\s+(có\s+)?(đáp án|phương án|lựa chọn|câu|ý)\s+nào\s+đúng/i,
    /không\s+(có\s+)?(đáp án|phương án|lựa chọn|câu|ý)\s+nào\s+sai/i,
    /chưa\s+có\s+đáp án/i,
    /đáp án khác/i,
    /không\s+phương án\s+nào/i,
    /không\s+đáp án\s+nào/i,
    /tất cả các trường hợp trên/i,
    /tất cả các nhận định trên/i,
    /tất cả các ý kiến trên/i,
    /all of the above/i,
    /none of the above/i,
    /all are (correct|true|false)/i,
    /both\s+[a-d]\s*(and|&)\s*[a-d]/i,
    /^[a-d]\s*(and|&)\s*[a-d]/i,
    /neither\s+[a-d]\s+nor\s+[a-d]/i,
  ];

  return anchoredPatterns.some((pattern) => pattern.test(clean));
}

/**
 * Randomize / shuffle multiple choice options for a question while:
 * 1. Preserving the correct option index pointing to the right answer.
 * 2. Keeping "Tất cả A, B, C", "Cả A và B đều đúng", "Không có đáp án nào đúng" anchored at the bottom.
 * If the question is not multiple_choice or has <= 1 options, returns it unchanged.
 */
export function randomizeMCQQuestion(q: Question): Question {
  if (
    q.type !== 'multiple_choice' ||
    !q.options ||
    q.options.length <= 1 ||
    q.correctOptionIndex === undefined
  ) {
    return q;
  }

  const originalOptions = [...q.options];
  const correctOptionText = originalOptions[q.correctOptionIndex];

  // Separate normal options and anchored bottom options
  const normalOptions: string[] = [];
  const anchoredOptions: string[] = [];

  for (const opt of originalOptions) {
    if (isAnchoredBottomOption(opt)) {
      anchoredOptions.push(opt);
    } else {
      normalOptions.push(opt);
    }
  }

  // Shuffle normal options using Fisher-Yates
  const shuffledNormal = [...normalOptions];
  for (let i = shuffledNormal.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = shuffledNormal[i];
    shuffledNormal[i] = shuffledNormal[j];
    shuffledNormal[j] = temp;
  }

  // Anchored options remain at the bottom in their relative order
  const shuffledOptions = [...shuffledNormal, ...anchoredOptions];

  const newCorrectIndex = shuffledOptions.indexOf(correctOptionText);

  return {
    ...q,
    options: shuffledOptions,
    correctOptionIndex: newCorrectIndex >= 0 ? newCorrectIndex : q.correctOptionIndex,
  };
}

/**
 * Randomize all multiple choice questions in a list.
 */
export function randomizeQuestions(questions: Question[]): Question[] {
  return questions.map((q) => randomizeMCQQuestion(q));
}

/**
 * Strip leading question numbering prefixes from a question title
 * (e.g., "Câu 1:", "Phần 1 - Câu 1:", "Tình huống 1:", "Tự luận Chuyên đề 1:", "1.").
 */
export function stripQuestionNumberPrefix(title?: string): string {
  return (title || '')
    .replace(
      /^(?:(?:Phần|Part)\s+\d+\s*[-–—:]\s*)?(?:Câu(?:\s+hỏi)?\s*\d+|Bài(?:\s+tập)?\s*\d+|Tình huống\s*\d+|Tự luận(?:\s+Chuyên đề)?\s*\d+|Question\s*\d+|Q\d+|#\d+|\d{1,3})\s*[:.)]\s*/i,
      ''
    )
    .trim();
}

/**
 * Check whether `content` is already completely represented inside `title`
 * (ignoring leading "Câu X:", markdown bold/italic markers, and whitespace).
 * Truncated titles ending with "..." return false unless exact-matching content.
 */
export function isContentDuplicatedInTitle(title?: string, content?: string): boolean {
  if (!title || !content) return false;
  const norm = (s: string) =>
    s
      .replace(/\*\*/g, '')
      .replace(/\*/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();

  const strippedTitle = norm(stripQuestionNumberPrefix(title));
  const normContent = norm(content);
  if (!strippedTitle || !normContent) return false;
  if (strippedTitle.endsWith('...') && strippedTitle !== normContent) {
    return false;
  }
  return strippedTitle === normContent;
}

/**
 * Normalize English student input for cloze grading:
 * trims whitespace, collapses spaces, lowercases, and normalizes typographic apostrophes.
 */
export function normalizeAnswerText(raw?: string): string {
  return (raw || '')
    .replace(/[’‘`]/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

export function isClozeBlankMatch(
  userValue: string | undefined,
  blank: { answer: string; acceptableAnswers?: string[] } | undefined
): boolean {
  if (!blank) return false;
  const val = normalizeAnswerText(userValue);
  if (!val) return false;
  const valid = [blank.answer, ...(blank.acceptableAnswers || [])].map((s) =>
    normalizeAnswerText(s)
  );
  return valid.includes(val);
}

/**
 * Evaluate a single or grouped Question against user answers.
 * Returns { correctCount, totalItems, ratio, isCorrect } where ratio is in [0, 1].
 */
export function evaluateExerciseAnswer(
  q: Question,
  input: {
    selectedOption?: number | null;
    selectedOptionText?: string | null;
    selectedBool?: boolean | null;
    clozeInputs?: Record<number, string>;
    subOptionAnswers?: Record<number, number>;
    subBoolAnswers?: Record<number, boolean>;
  }
): { correctCount: number; totalItems: number; ratio: number; isCorrect: boolean } {
  if (q.type === 'multiple_choice') {
    if (q.mcqItems && q.mcqItems.length > 0) {
      let correctCount = 0;
      q.mcqItems.forEach((item) => {
        const chosen = input.subOptionAnswers?.[item.id];
        if (chosen === undefined) return;
        const valid = [item.correctOptionIndex, ...(item.acceptableOptionIndices || [])];
        if (valid.includes(chosen)) correctCount++;
      });
      const totalItems = q.mcqItems.length;
      const ratio = totalItems > 0 ? correctCount / totalItems : 0;
      return { correctCount, totalItems, ratio, isCorrect: ratio >= 0.8 };
    }
    const chosenText =
      input.selectedOption !== null && input.selectedOption !== undefined && q.options
        ? q.options[input.selectedOption]
        : input.selectedOptionText || null;
    const correctText =
      q.correctOptionIndex !== undefined && q.options
        ? q.options[q.correctOptionIndex]
        : undefined;
    const ok = chosenText !== null && chosenText !== undefined && chosenText === correctText;
    return { correctCount: ok ? 1 : 0, totalItems: 1, ratio: ok ? 1 : 0, isCorrect: ok };
  }

  if (q.type === 'true_false') {
    if (q.tfItems && q.tfItems.length > 0) {
      let correctCount = 0;
      q.tfItems.forEach((item) => {
        if (input.subBoolAnswers?.[item.id] === item.correctBool) {
          correctCount++;
        }
      });
      const totalItems = q.tfItems.length;
      const ratio = totalItems > 0 ? correctCount / totalItems : 0;
      return { correctCount, totalItems, ratio, isCorrect: ratio >= 0.8 };
    }
    const ok = input.selectedBool === q.correctBool;
    return { correctCount: ok ? 1 : 0, totalItems: 1, ratio: ok ? 1 : 0, isCorrect: ok };
  }

  if (q.type === 'cloze') {
    const blanks = q.clozeBlanks || [];
    let correctCount = 0;
    blanks.forEach((b) => {
      if (isClozeBlankMatch(input.clozeInputs?.[b.id], b)) {
        correctCount++;
      }
    });
    const totalItems = blanks.length;
    const ratio = totalItems > 0 ? correctCount / totalItems : 0;
    return { correctCount, totalItems, ratio, isCorrect: ratio >= 0.8 };
  }

  return { correctCount: 0, totalItems: 1, ratio: 0, isCorrect: false };
}

export function getExerciseTotalItems(q: Question): number {
  if (q.type === 'cloze') return q.clozeBlanks?.length || 1;
  if (q.type === 'multiple_choice') return q.mcqItems?.length || 1;
  if (q.type === 'true_false') return q.tfItems?.length || 1;
  return 1;
}

export function getExerciseAnsweredCount(
  q: Question,
  input: {
    selectedOption?: number | null;
    selectedBool?: boolean | null;
    clozeInputs?: Record<number, string>;
    subOptionAnswers?: Record<number, number>;
    subBoolAnswers?: Record<number, boolean>;
    essayText?: string;
  }
): number {
  if (q.type === 'cloze') {
    const blanks = q.clozeBlanks || [];
    return blanks.filter((b) => (input.clozeInputs?.[b.id] || '').trim().length > 0).length;
  }
  if (q.type === 'multiple_choice') {
    if (q.mcqItems && q.mcqItems.length > 0) {
      return q.mcqItems.filter((item) => input.subOptionAnswers?.[item.id] !== undefined).length;
    }
    return input.selectedOption !== null && input.selectedOption !== undefined ? 1 : 0;
  }
  if (q.type === 'true_false') {
    if (q.tfItems && q.tfItems.length > 0) {
      return q.tfItems.filter((item) => input.subBoolAnswers?.[item.id] !== undefined).length;
    }
    return input.selectedBool !== null && input.selectedBool !== undefined ? 1 : 0;
  }
  return input.essayText?.trim() ? 1 : 0;
}

