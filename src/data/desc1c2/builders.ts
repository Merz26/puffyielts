import { ChapterId, ChapterMeta, Question } from '../../types';

export type DesDataset = 'grammar' | 'vocabulary' | 'review';

export const DESC1C2_CHAPTERS: ChapterMeta[] = [
  {
    id: 'u1',
    title: 'Unit 1: Present Time (Grammar)',
    shortName: 'Unit 1',
    description: 'Present simple, present continuous, stative verbs, present perfect simple & continuous.',
    subtopics: ['Present simple & continuous', 'Stative verbs', 'Present perfect simple & continuous'],
    articleRange: 'Exercises A–J',
  },
  {
    id: 'u2',
    title: 'Unit 2: Thinking and Learning (Vocabulary)',
    shortName: 'Unit 2',
    description: 'Topic vocabulary (thinking & learning), phrasal verbs, collocations, idioms & word formation.',
    subtopics: ['Thinking & Learning', 'Phrasal verbs', 'Collocations', 'Idioms', 'Word formation'],
    articleRange: 'Exercises A–O',
  },
  {
    id: 'r1',
    title: 'Review 1: Units 1 and 2',
    shortName: 'Review 1',
    description: 'Consolidation test covering Present Time and Thinking & Learning.',
    subtopics: ['Word formation', 'Key-word transformations', 'Idioms', 'Phrasal verbs', 'MCQ'],
    articleRange: 'Exercises A–E',
  },
  {
    id: 'u3',
    title: 'Unit 3: Past Time (Grammar)',
    shortName: 'Unit 3',
    description: 'Past simple, past continuous, past perfect simple & continuous, used to, would & be/get used to.',
    subtopics: ['Past simple & continuous', 'Past perfect', 'Used to / Would'],
    articleRange: 'Exercises A–J',
  },
  {
    id: 'u4',
    title: 'Unit 4: Change and Technology (Vocabulary)',
    shortName: 'Unit 4',
    description: 'Topic vocabulary (change & technology), phrasal verbs, collocations, idioms & word formation.',
    subtopics: ['Change & Technology', 'Phrasal verbs', 'Collocations', 'Idioms', 'Word formation'],
    articleRange: 'Exercises A–N',
  },
  {
    id: 'r2',
    title: 'Review 2: Units 3 and 4',
    shortName: 'Review 2',
    description: 'Consolidation test covering Past Time and Change & Technology.',
    subtopics: ['Word formation', 'Past tenses', 'Key-word transformations', 'Collocations', 'MCQ'],
    articleRange: 'Exercises A–E',
  },
  {
    id: 'u5',
    title: 'Unit 5: Future Time (Grammar)',
    shortName: 'Unit 5',
    description: 'Will, be going to, present forms for future, future continuous, future perfect & future in the past.',
    subtopics: ['Will & be going to', 'Future continuous & perfect', 'Time clauses', 'Future in the past'],
    articleRange: 'Exercises A–K',
  },
  {
    id: 'u6',
    title: 'Unit 6: Time and Work (Vocabulary)',
    shortName: 'Unit 6',
    description: 'Topic vocabulary (time & work), phrasal verbs, collocations, idioms, counter- prefix & word formation.',
    subtopics: ['Time & Work', 'Phrasal verbs', 'Collocations', 'Idioms', 'Word formation'],
    articleRange: 'Exercises A–O',
  },
  {
    id: 'r3',
    title: 'Review 3: Units 5 and 6',
    shortName: 'Review 3',
    description: 'Consolidation test covering Future Time and Time & Work.',
    subtopics: ['Word formation', 'Key-word transformations', 'Phrasal verbs', 'Error correction', 'MCQ'],
    articleRange: 'Exercises A–E',
  },
  {
    id: 'u7',
    title: 'Unit 7: Passives and Causatives (Grammar)',
    shortName: 'Unit 7',
    description: 'Passive forms, impersonal passives, prepositional passive phrases & causative have/get.',
    subtopics: ['Passive voice', 'Impersonal passives', 'Prepositional phrases', 'Causatives'],
    articleRange: 'Exercises A–J',
  },
  {
    id: 'u8',
    title: 'Unit 8: Movement and Transport (Vocabulary)',
    shortName: 'Unit 8',
    description: 'Topic vocabulary (movement & transport), phrasal verbs, collocations, idioms, de- prefix & word formation.',
    subtopics: ['Movement & Transport', 'Phrasal verbs', 'Collocations', 'Idioms', 'Word formation'],
    articleRange: 'Exercises A–O',
  },
  {
    id: 'r4',
    title: 'Review 4: Units 7 and 8',
    shortName: 'Review 4',
    description: 'Consolidation test covering Passives & Causatives and Movement & Transport.',
    subtopics: ['Open cloze', 'Word formation', 'Collocations', 'Key-word transformations', 'MCQ'],
    articleRange: 'Exercises A–E',
  },
  {
    id: 'u9',
    title: 'Unit 9: Modals and Semi-Modals (Grammar)',
    shortName: 'Unit 9',
    description: 'Ability, permission, advice, criticism, obligation, necessity & degrees of certainty.',
    subtopics: ['Ability & permission', 'Advice & criticism', 'Obligation & necessity', 'Deduction & certainty'],
    articleRange: 'Exercises A–J',
  },
  {
    id: 'u10',
    title: 'Unit 10: Communication and the Media (Vocabulary)',
    shortName: 'Unit 10',
    description: 'Topic vocabulary (communication & media), phrasal verbs, collocations, idioms, over- prefix & word formation.',
    subtopics: ['Communication & Media', 'Phrasal verbs', 'Collocations', 'Idioms', 'Word formation'],
    articleRange: 'Exercises A–O',
  },
  {
    id: 'r5',
    title: 'Review 5: Units 9 and 10',
    shortName: 'Review 5',
    description: 'Consolidation test covering Modals & Semi-Modals and Communication & the Media.',
    subtopics: ['Multiple-choice cloze', 'Key-word transformations', 'Word formation', 'Phrasal verbs', 'MCQ'],
    articleRange: 'Exercises A–E',
  },
];

const CHAPTER_MAP: Record<ChapterId, ChapterMeta> = DESC1C2_CHAPTERS.reduce(
  (acc, ch) => {
    acc[ch.id] = ch;
    return acc;
  },
  {} as Record<ChapterId, ChapterMeta>
);

export function getDatasetForChapter(chapterId: ChapterId): DesDataset {
  if (chapterId.startsWith('r')) return 'review';
  const unitNum = parseInt(chapterId.slice(1), 10);
  return unitNum % 2 === 1 ? 'grammar' : 'vocabulary';
}

export type BlankSpec = string | string[];

function normalizeBlank(spec: BlankSpec, index: number) {
  const list = Array.isArray(spec) ? spec : [spec];
  const primary = list[0];
  const extra: string[] = list.slice(1);
  if (primary === '✓') {
    extra.push('correct', 'ok', 'tick', 'v', 'yes');
  }
  return {
    id: index + 1,
    answer: primary,
    acceptableAnswers: extra.length > 0 ? extra : undefined,
  };
}

export function makeCloze(
  id: string,
  chapterId: ChapterId,
  exerciseRef: string,
  topic: string,
  instruction: string,
  template: string,
  blanks: BlankSpec[],
  explanation?: string,
  difficulty: 'easy' | 'medium' | 'hard' = 'medium'
): Question {
  const chap = CHAPTER_MAP[chapterId];
  const normalizedBlanks = blanks.map((b, i) => normalizeBlank(b, i));
  const answerSummary = normalizedBlanks
    .map((b, i) => {
      const alts = b.acceptableAnswers?.filter((a) => !['ok', 'tick', 'v', 'yes'].includes(a));
      const ansText = alts && alts.length > 0 ? `${b.answer} (or: ${alts.join(' / ')})` : b.answer;
      return normalizedBlanks.length > 1 ? `(${i + 1}) ${ansText}` : ansText;
    })
    .join(' | ');

  return {
    id,
    chapterId,
    chapterTitle: chap.title,
    topic,
    type: 'cloze',
    lawReference: `${chap.shortName} · ${exerciseRef}`,
    title: `${exerciseRef}: ${instruction}`,
    content: instruction,
    clozeTemplate: template,
    clozeBlanks: normalizedBlanks,
    legalGround: `${chap.title} — ${exerciseRef}`,
    explanation: explanation || `Official Answer Key: ${answerSummary}`,
    difficulty,
    sourceDataset: getDatasetForChapter(chapterId),
  };
}

export function makeMcq(
  id: string,
  chapterId: ChapterId,
  exerciseRef: string,
  topic: string,
  title: string,
  content: string,
  options: string[],
  correctOptionIndex: number,
  explanation?: string,
  difficulty: 'easy' | 'medium' | 'hard' = 'medium'
): Question {
  const chap = CHAPTER_MAP[chapterId];
  return {
    id,
    chapterId,
    chapterTitle: chap.title,
    topic,
    type: 'multiple_choice',
    lawReference: `${chap.shortName} · ${exerciseRef}`,
    title,
    content,
    options,
    correctOptionIndex,
    correctOptionText: options[correctOptionIndex],
    legalGround: `${chap.title} — ${exerciseRef}`,
    explanation: explanation || `Official Answer Key: ${options[correctOptionIndex]}`,
    difficulty,
    sourceDataset: getDatasetForChapter(chapterId),
  };
}

export function makeTf(
  id: string,
  chapterId: ChapterId,
  exerciseRef: string,
  topic: string,
  title: string,
  content: string,
  correctBool: boolean,
  explanation: string,
  difficulty: 'easy' | 'medium' | 'hard' = 'medium'
): Question {
  const chap = CHAPTER_MAP[chapterId];
  return {
    id,
    chapterId,
    chapterTitle: chap.title,
    topic,
    type: 'true_false',
    lawReference: `${chap.shortName} · ${exerciseRef}`,
    title,
    content,
    correctBool,
    legalGround: `${chap.title} — ${exerciseRef}`,
    explanation,
    difficulty,
    sourceDataset: getDatasetForChapter(chapterId),
  };
}
