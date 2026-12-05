import React from 'react';
import { Bookmark, CheckCircle2, XCircle } from 'lucide-react';
import { Question } from '../../types';
import { isClozeBlankMatch } from '../../utils/questionUtils';

/**
 * Renders inline markdown **bold** and *italic* cleanly without raw asterisks.
 */
export function renderFormattedText(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong
          key={idx}
          className="font-semibold text-[var(--ink-primary)] underline decoration-[var(--accent-primary)]/40 underline-offset-2"
        >
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

interface ExerciseBodyProps {
  question: Question;
  clozeInputs: Record<number, string>;
  onChangeCloze: (blankId: number, value: string) => void;
  subOptionAnswers: Record<number, number>;
  onSelectSubOption: (itemId: number, optIdx: number) => void;
  subBoolAnswers: Record<number, boolean>;
  onSelectSubBool: (itemId: number, value: boolean) => void;
  showResult?: boolean;
  disabled?: boolean;
  largeFont?: boolean;
  onToggleBlankBookmark?: (blankKey: string) => void;
  bookmarkedKeys?: string[];
  compact?: boolean;
}

export const ExerciseBody: React.FC<ExerciseBodyProps> = ({
  question,
  clozeInputs,
  onChangeCloze,
  subOptionAnswers,
  onSelectSubOption,
  subBoolAnswers,
  onSelectSubBool,
  showResult = false,
  disabled = false,
  largeFont = false,
  onToggleBlankBookmark,
  bookmarkedKeys = [],
  compact = false,
}) => {
  const textSizeClass = largeFont ? 'text-[1.0625rem] leading-relaxed' : 'type-body';
  const isLocked = disabled || showResult;

  return (
    <div className="space-y-5">
      {/* Optional Word Box */}
      {question.wordBox && (
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-4 py-3.5 space-y-1.5">
          {question.wordBox.split('\n').map((line, i) => {
            const colonIdx = line.indexOf(':');
            if (colonIdx > 0 && colonIdx < 24) {
              const label = line.slice(0, colonIdx + 1);
              const words = line.slice(colonIdx + 1).trim();
              return (
                <div key={i} className="type-sm text-[var(--ink-secondary)] leading-relaxed">
                  <span className="font-semibold text-[var(--ink-primary)] mr-1.5">{label}</span>
                  <span>{words}</span>
                </div>
              );
            }
            return (
              <div key={i} className="type-sm text-[var(--ink-secondary)] leading-relaxed">
                {line}
              </div>
            );
          })}
        </div>
      )}

      {/* Optional Reading Passage (for passage-based MCQ tables) */}
      {question.passage && (
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)]/65 px-5 py-4 space-y-3">
          {question.passage.split('\n\n').map((para, idx) => (
            <p
              key={idx}
              className={`${textSizeClass} ${
                idx === 0 && para.length < 70
                  ? 'font-semibold text-[var(--ink-primary)]'
                  : 'text-[var(--ink-secondary)] leading-relaxed'
              }`}
            >
              {renderFormattedText(para)}
            </p>
          ))}
        </div>
      )}

      {/* TYPE 1: CLOZE (grouped numbered lines or continuous passage) */}
      {question.type === 'cloze' && question.clozeTemplate && (
        <div className={`space-y-3 text-[var(--ink-primary)] ${textSizeClass}`}>
          {question.clozeTemplate.split('\n').map((line, lineIdx) => {
            if (!line.trim()) return null;
            return (
              <div
                key={lineIdx}
                className={`${compact ? 'leading-[2.15]' : 'leading-[2.3]'} whitespace-pre-wrap`}
              >
                {line.split(/(\{\{\d+\}\})/g).map((part, partIdx) => {
                  const match = part.match(/\{\{(\d+)\}\}/);
                  if (match) {
                    const blankId = parseInt(match[1], 10);
                    const blankConfig = question.clozeBlanks?.find((b) => b.id === blankId);
                    const userVal = clozeInputs[blankId] || '';
                    const isCorrectBlank = showResult && isClozeBlankMatch(userVal, blankConfig);
                    const blankKey = `${question.id}_b${blankId}`;
                    const isBlankSaved = bookmarkedKeys.includes(blankKey);
                    const displayLabel = blankConfig?.itemLabel || String(blankId);

                    return (
                      <span key={partIdx} className="inline-flex flex-col align-middle mx-1 my-0.5">
                        <span
                          className={`inline-flex items-center rounded-lg border px-2 py-0.5 transition-colors duration-150 ease-out ${
                            showResult
                              ? isCorrectBlank
                                ? 'bg-[var(--semantic-success-bg)] border-[var(--semantic-success-border)] text-[var(--semantic-success)] font-semibold'
                                : 'bg-[var(--semantic-danger-bg)] border-[var(--semantic-danger-border)] text-[var(--semantic-danger)] font-semibold'
                              : 'bg-[var(--surface-subtle)] border-[var(--border-strong)] focus-within:bg-[var(--surface-primary)] focus-within:border-[var(--accent-primary)]'
                          }`}
                        >
                          <span className="text-xs font-semibold text-[var(--ink-muted)] mr-1.5 select-none tabular-nums">
                            {displayLabel}
                          </span>
                          <input
                            type="text"
                            value={userVal}
                            onChange={(e) => onChangeCloze(blankId, e.target.value)}
                            placeholder="..."
                            disabled={isLocked}
                            className="bg-transparent type-sm sm:type-body text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-hidden w-[115px] sm:w-[155px]"
                          />
                          {onToggleBlankBookmark && (
                            <button
                              type="button"
                              onClick={() => onToggleBlankBookmark(blankKey)}
                              className={`ml-1 transition-colors ${
                                isBlankSaved
                                  ? 'text-[var(--semantic-warn)]'
                                  : 'text-[var(--ink-muted)] hover:text-[var(--semantic-warn)]'
                              }`}
                              title={`Lưu ô trống ${displayLabel}`}
                              aria-label={`Lưu ô trống ${displayLabel}`}
                            >
                              <Bookmark className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </span>
                        {showResult && !isCorrectBlank && blankConfig && (
                          <span className="text-xs text-[var(--semantic-success)] font-semibold mt-0.5 px-1">
                            ✓ {blankConfig.answer}
                          </span>
                        )}
                      </span>
                    );
                  }
                  return <React.Fragment key={partIdx}>{renderFormattedText(part)}</React.Fragment>;
                })}
              </div>
            );
          })}
        </div>
      )}

      {/* TYPE 2: GROUPED MULTIPLE CHOICE */}
      {question.type === 'multiple_choice' && question.mcqItems && question.mcqItems.length > 0 && (
        <div className="divide-y divide-[var(--border-hairline)]">
          {question.mcqItems.map((item) => {
            const chosenIdx = subOptionAnswers[item.id];
            const validIndices = [item.correctOptionIndex, ...(item.acceptableOptionIndices || [])];
            const isItemCorrect = chosenIdx !== undefined && validIndices.includes(chosenIdx);
            const isCompactBinary = item.options.length <= 2;

            return (
              <div key={item.id} className="py-4 first:pt-0 last:pb-0 space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <p className={`${textSizeClass} text-[var(--ink-primary)] font-medium leading-snug`}>
                    <span className="text-[var(--ink-muted)] font-semibold tabular-nums mr-2">
                      {item.id}.
                    </span>
                    {renderFormattedText(item.prompt)}
                  </p>
                  {showResult && (
                    <span className="shrink-0 mt-0.5">
                      {isItemCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-[var(--semantic-success)]" aria-label="Đúng" />
                      ) : (
                        <XCircle className="w-4 h-4 text-[var(--semantic-danger)]" aria-label="Sai" />
                      )}
                    </span>
                  )}
                </div>

                <div
                  className={
                    isCompactBinary
                      ? 'flex flex-wrap gap-2 pl-5'
                      : 'grid grid-cols-1 sm:grid-cols-2 gap-2 pl-5'
                  }
                >
                  {item.options.map((opt, optIdx) => {
                    const isSelected = chosenIdx === optIdx;
                    const isCorrectOpt = validIndices.includes(optIdx);
                    const letter = ['A', 'B', 'C', 'D'][optIdx] || `${optIdx + 1}`;

                    let optStyle =
                      'border-[var(--border-hairline)] bg-[var(--surface-primary)] hover:bg-[var(--surface-subtle)]/70 text-[var(--ink-secondary)]';
                    if (showResult) {
                      if (isCorrectOpt) {
                        optStyle =
                          'border-[var(--semantic-success-border)] bg-[var(--semantic-success-bg)] text-[var(--ink-primary)] font-semibold';
                      } else if (isSelected && !isCorrectOpt) {
                        optStyle =
                          'border-[var(--semantic-danger-border)] bg-[var(--semantic-danger-bg)] text-[var(--semantic-danger)]';
                      }
                    } else if (isSelected) {
                      optStyle =
                        'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={isLocked}
                        onClick={() => onSelectSubOption(item.id, optIdx)}
                        className={`flex items-center gap-2.5 px-3.5 py-2 rounded-xl border text-left type-sm transition-colors duration-150 ease-out ${optStyle}`}
                      >
                        {!isCompactBinary && (
                          <span
                            className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-semibold shrink-0 border ${
                              showResult && isCorrectOpt
                                ? 'bg-[var(--semantic-success)] text-white border-[var(--semantic-success)]'
                                : showResult && isSelected && !isCorrectOpt
                                ? 'bg-[var(--semantic-danger)] text-white border-[var(--semantic-danger)]'
                                : isSelected
                                ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                                : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)] border-[var(--border-hairline)]'
                            }`}
                          >
                            {letter}
                          </span>
                        )}
                        <span className="flex-1">{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TYPE 3: GROUPED TRUE / FALSE (Tick ✓ / ✗) */}
      {question.type === 'true_false' && question.tfItems && question.tfItems.length > 0 && (
        <div className="divide-y divide-[var(--border-hairline)]">
          {question.tfItems.map((item) => {
            const chosenBool = subBoolAnswers[item.id];
            const isItemCorrect = chosenBool === item.correctBool;

            return (
              <div
                key={item.id}
                className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0 space-y-0.5">
                  <p className={`${textSizeClass} text-[var(--ink-primary)] leading-snug`}>
                    <span className="text-[var(--ink-muted)] font-semibold tabular-nums mr-2">
                      {item.id}.
                    </span>
                    {renderFormattedText(item.prompt)}
                  </p>
                  {showResult && !isItemCorrect && item.explanation && (
                    <p className="text-xs text-[var(--semantic-success)] font-medium pl-5">
                      {item.explanation}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0 pl-5 sm:pl-0">
                  {[
                    { val: true, label: 'Đúng (✓)' },
                    { val: false, label: 'Sai (✗)' },
                  ].map((opt) => {
                    const isSelected = chosenBool === opt.val;
                    const isCorrectOpt = item.correctBool === opt.val;

                    let btnStyle =
                      'border-[var(--border-hairline)] bg-[var(--surface-primary)] text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)]';
                    if (showResult) {
                      if (isCorrectOpt) {
                        btnStyle =
                          'border-[var(--semantic-success-border)] bg-[var(--semantic-success-bg)] text-[var(--semantic-success)] font-semibold';
                      } else if (isSelected && !isCorrectOpt) {
                        btnStyle =
                          'border-[var(--semantic-danger-border)] bg-[var(--semantic-danger-bg)] text-[var(--semantic-danger)] font-semibold';
                      }
                    } else if (isSelected) {
                      btnStyle =
                        'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold';
                    }

                    return (
                      <button
                        key={String(opt.val)}
                        type="button"
                        disabled={isLocked}
                        onClick={() => onSelectSubBool(item.id, opt.val)}
                        className={`px-3 py-1.5 rounded-lg border type-sm whitespace-nowrap transition-colors duration-150 ease-out ${btnStyle}`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
