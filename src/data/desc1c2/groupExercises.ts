import { McqSubItem, Question, TfSubItem } from '../../types';
import { EXERCISE_META } from './exerciseMeta';

/**
 * Groups raw per-item DesC1&C2 questions into unified Exercise sections (A, B, C, ...)
 * matching the exact markdown structure of Destination C1 & C2 (Unit 1 – Review 5).
 */
export function groupQuestionsByExercise(rawQuestions: Question[]): Question[] {
  const order: string[] = [];
  const buckets = new Map<string, Question[]>();

  for (const q of rawQuestions) {
    const match = q.id.match(/^([ur]\d+-[a-z]+)/);
    const key = match ? match[1] : q.id;
    if (!buckets.has(key)) {
      order.push(key);
      buckets.set(key, []);
    }
    buckets.get(key)!.push(q);
  }

  return order.map((exKey) => {
    const items = buckets.get(exKey)!;
    const first = items[0];
    const meta = EXERCISE_META[exKey];
    const heading = meta?.heading || `Exercise ${exKey.split('-')[1]?.toUpperCase() || ''}`;
    const instruction = meta?.instruction || first.content;
    const answerKeyText = meta?.answerKey
      ? `Official Answer Key: ${meta.answerKey}`
      : items.map((it, idx) => `${idx + 1}. ${it.explanation.replace(/^Official Answer Key:\s*/i, '')}`).join(' | ');
    const chapShort = first.lawReference.split('·')[0]?.trim() || first.chapterId.toUpperCase();
    const cleanHeadingShort = heading.replace(/\s*\([^)]*\)\s*/g, '').trim();
    const sectionTitle = heading.includes('(') ? heading : `${heading} — ${first.topic}`;

    if (first.type === 'cloze') {
      // Already a single multi-gap passage/dialogue exercise (e.g. Unit 1 Ex C, Unit 1 Ex J, Review 1 Ex A)
      if (items.length === 1) {
        return {
          ...first,
          id: exKey,
          title: sectionTitle,
          content: instruction,
          wordBox: meta?.wordBox,
          lawReference: `${chapShort} · ${cleanHeadingShort} (${first.clozeBlanks?.length || 1} gaps)`,
          legalGround: `${first.chapterTitle} — ${heading}`,
          explanation: answerKeyText,
        };
      }

      // Merge multiple numbered cloze items into ONE exercise section with sequentially renumbered blanks
      let globalBlankId = 0;
      const mergedBlanks: NonNullable<Question['clozeBlanks']> = [];
      const templateLines: string[] = [];

      items.forEach((item, itemIdx) => {
        const itemNum = itemIdx + 1;
        const itemBlanks = item.clozeBlanks || [];
        const localToGlobal = new Map<number, number>();

        itemBlanks.forEach((b, bIdx) => {
          globalBlankId += 1;
          localToGlobal.set(b.id, globalBlankId);
          const itemLabel = itemBlanks.length > 1 ? `${itemNum}.${bIdx + 1}` : `${itemNum}`;
          mergedBlanks.push({
            id: globalBlankId,
            answer: b.answer,
            acceptableAnswers: b.acceptableAnswers,
            hint: b.hint,
            itemLabel,
          });
        });

        const renumbered = (item.clozeTemplate || '').replace(/\{\{(\d+)\}\}/g, (_m, numStr) => {
          const localId = parseInt(numStr, 10);
          const mapped = localToGlobal.get(localId) ?? localId;
          return `{{${mapped}}}`;
        });

        // Cleanly format numbered line (indent subsequent lines if multi-line like A:/B: pairs or 3-sentence prompts)
        const lines = renumbered.split('\n');
        if (lines.length === 1) {
          templateLines.push(`${itemNum}. ${lines[0]}`);
        } else {
          templateLines.push(`${itemNum}. ${lines[0]}\n${lines.slice(1).map((l) => `   ${l}`).join('\n')}`);
        }
      });

      return {
        ...first,
        id: exKey,
        title: sectionTitle,
        content: instruction,
        wordBox: meta?.wordBox,
        clozeTemplate: templateLines.join('\n'),
        clozeBlanks: mergedBlanks,
        lawReference: `${chapShort} · ${cleanHeadingShort} (${items.length} items)`,
        legalGround: `${first.chapterTitle} — ${heading}`,
        explanation: answerKeyText,
      };
    }

    if (first.type === 'multiple_choice') {
      const mcqItems: McqSubItem[] = items.map((item, idx) => ({
        id: idx + 1,
        prompt: item.title,
        options: item.options || [],
        correctOptionIndex: item.correctOptionIndex ?? 0,
        explanation: item.explanation,
      }));

      return {
        ...first,
        id: exKey,
        title: sectionTitle,
        content: instruction,
        wordBox: meta?.wordBox,
        passage: meta?.passage,
        options: undefined,
        correctOptionIndex: undefined,
        correctOptionText: undefined,
        mcqItems,
        lawReference: `${chapShort} · ${cleanHeadingShort} (${mcqItems.length} items)`,
        legalGround: `${first.chapterTitle} — ${heading}`,
        explanation: answerKeyText,
      };
    }

    if (first.type === 'true_false') {
      const tfItems: TfSubItem[] = items.map((item, idx) => ({
        id: idx + 1,
        prompt: item.content || item.title,
        correctBool: Boolean(item.correctBool),
        explanation: item.explanation,
      }));

      return {
        ...first,
        id: exKey,
        title: sectionTitle,
        content: instruction,
        wordBox: meta?.wordBox,
        correctBool: undefined,
        tfItems,
        lawReference: `${chapShort} · ${cleanHeadingShort} (${tfItems.length} items)`,
        legalGround: `${first.chapterTitle} — ${heading}`,
        explanation: answerKeyText,
      };
    }

    return first;
  });
}
