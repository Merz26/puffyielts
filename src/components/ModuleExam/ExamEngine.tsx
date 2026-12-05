import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  Clock,
  Play,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  ZoomIn,
  ZoomOut,
  CheckCircle2,
  XCircle,
  Loader2,
} from 'lucide-react';
import { DESC1C2_CHAPTERS, DESC1C2_QUESTIONS } from '../../data/desC1C2Data';
import { Question, QuestionType, ChapterId, PlayerAnswer, SubjectId } from '../../types';
import { UserStudyData } from '../../utils/storage';
import {
  evaluateExerciseAnswer,
  getExerciseAnsweredCount,
  isContentDuplicatedInTitle,
  randomizeQuestions,
  stripQuestionNumberPrefix,
} from '../../utils/questionUtils';
import { ExerciseBody } from '../common/ExerciseBody';
import { getApiUrl } from '../../utils/backendConfig';
import confetti from 'canvas-confetti';
import {
  DEFAULT_SHORTCUT_CONFIG,
  ExamPhase,
  ShortcutConfig,
  resolveActionForEvent,
} from '../../utils/shortcutManager';

interface ExamEngineProps {
  studyData: UserStudyData;
  onUpdateStudyData: (newData: UserStudyData) => void;
  activeSubject?: SubjectId;
  shortcutConfig?: ShortcutConfig;
  isModalOpen?: boolean;
  onExamStatusChange?: (status: ExamPhase) => void;
}

const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  multiple_choice: 'Trắc nghiệm / Chọn từ',
  essay: 'Tự luận',
  true_false: 'Đúng / Sai (✓)',
  cloze: 'Điền từ / Viết lại',
};

export const ExamEngine: React.FC<ExamEngineProps> = ({
  studyData,
  onUpdateStudyData,
  activeSubject = 'desc1c2',
  shortcutConfig = DEFAULT_SHORTCUT_CONFIG,
  isModalOpen = false,
  onExamStatusChange,
}) => {
  const currentChapters = DESC1C2_CHAPTERS;
  const currentQuestions = DESC1C2_QUESTIONS;

  const [examStatus, setExamStatus] = useState<ExamPhase>('config');

  useEffect(() => {
    onExamStatusChange?.(examStatus);
  }, [examStatus, onExamStatusChange]);

  // Exam Configuration (each unit = 1 full Exercise section A, B, C...)
  const [selectedTypes, setSelectedTypes] = useState<QuestionType[]>([
    'cloze',
    'multiple_choice',
    'true_false',
  ]);
  const [selectedChapters, setSelectedChapters] = useState<ChapterId[]>(() =>
    currentChapters.map((c) => c.id)
  );
  const [questionSource, setQuestionSource] = useState<
    'all' | 'grammar' | 'vocabulary' | 'review' | 'unattempted' | 'wrong' | 'bookmarked'
  >('all');
  const [perTypeCounts, setPerTypeCounts] = useState<Record<QuestionType, number>>({
    cloze: 3,
    multiple_choice: 2,
    true_false: 1,
    essay: 0,
  });
  const [timeLimitMinutes, setTimeLimitMinutes] = useState<number>(30);

  useEffect(() => {
    setSelectedChapters(currentChapters.map((c) => c.id));
    setQuestionSource('all');
  }, [activeSubject, currentChapters]);

  // Active Exam State
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, PlayerAnswer>>({});
  const [timeLeftSeconds, setTimeLeftSeconds] = useState<number>(15 * 60);
  const [showSubmitWarning, setShowSubmitWarning] = useState(false);
  const [isGradingEssays, setIsGradingEssays] = useState(false);
  const [examScore, setExamScore] = useState<number>(0);

  // UDL Accessibility states
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [largeFont, setLargeFont] = useState(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const handleToggleSpeak = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    const cleanText = text.replace(/<[^>]+>/g, '').replace(/_+/g, 'blank');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'en-GB';
    utterance.rate = 0.95;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (examStatus === 'taking') {
      if (timeLimitMinutes > 0) {
        timerRef.current = setInterval(() => {
          setTimeLeftSeconds((prev) => {
            if (prev <= 1) {
              clearInterval(timerRef.current!);
              handleForceSubmit();
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      } else {
        timerRef.current = setInterval(() => {
          setTimeLeftSeconds((prev) => prev + 1);
        }, 1000);
      }
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [examStatus, timeLimitMinutes]);

  useEffect(() => {
    if (!showSubmitWarning) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [showSubmitWarning]);

  // Apply remapped keyboard shortcuts during active exam taking; suppress on config/submitting/result
  useEffect(() => {
    if (examStatus !== 'taking') return;
    const handleExamKeyDown = (e: KeyboardEvent) => {
      const action = resolveActionForEvent(e, shortcutConfig, {
        page: 'exam',
        examStatus,
        url: window.location.href,
        isModalOpen: isModalOpen || showSubmitWarning,
      });
      if (!action) return;

      const currentQ = examQuestions[currentIdx];
      if (!currentQ) return;

      if (action === 'prev_question') {
        e.preventDefault();
        setCurrentIdx((prev) => Math.max(0, prev - 1));
        return;
      }

      if (action === 'next_question') {
        e.preventDefault();
        setCurrentIdx((prev) => Math.min(examQuestions.length - 1, prev + 1));
        return;
      }

      if (action === 'redo_question') {
        e.preventDefault();
        setAnswers((prev) => {
          const next = { ...prev };
          delete next[currentQ.id];
          return next;
        });
        return;
      }

      if (
        (action === 'option_a' ||
          action === 'option_b' ||
          action === 'option_c' ||
          action === 'option_d') &&
        currentQ.type === 'multiple_choice' &&
        currentQ.options
      ) {
        const optionIndexMap = {
          option_a: 0,
          option_b: 1,
          option_c: 2,
          option_d: 3,
        } as const;
        const optIdx = optionIndexMap[action];
        if (optIdx < currentQ.options.length) {
          e.preventDefault();
          setAnswers((prev) => ({
            ...prev,
            [currentQ.id]: {
              questionId: currentQ.id,
              type: 'multiple_choice',
              selectedOption: optIdx,
              selectedOptionText: currentQ.options![optIdx],
            },
          }));
        }
      }
    };

    window.addEventListener('keydown', handleExamKeyDown);
    return () => window.removeEventListener('keydown', handleExamKeyDown);
  }, [examStatus, shortcutConfig, isModalOpen, showSubmitWarning, examQuestions, currentIdx]);

  const toggleType = (t: QuestionType) => {
    if (selectedTypes.includes(t)) {
      if (selectedTypes.length > 1) {
        setSelectedTypes(selectedTypes.filter((item) => item !== t));
      }
    } else {
      setSelectedTypes([...selectedTypes, t]);
    }
  };

  const toggleChapter = (c: ChapterId) => {
    if (selectedChapters.includes(c)) {
      if (selectedChapters.length > 1) {
        setSelectedChapters(selectedChapters.filter((item) => item !== c));
      }
    } else {
      setSelectedChapters([...selectedChapters, c]);
    }
  };

  const handleStartExam = () => {
    let pool = currentQuestions.filter((q) => {
      const matchChapter = selectedChapters.includes(q.chapterId);
      const matchType = selectedTypes.includes(q.type);
      return matchChapter && matchType;
    });

    if (questionSource === 'grammar') {
      pool = pool.filter((q) => q.sourceDataset === 'grammar');
    } else if (questionSource === 'vocabulary') {
      pool = pool.filter((q) => q.sourceDataset === 'vocabulary');
    } else if (questionSource === 'review') {
      pool = pool.filter((q) => q.sourceDataset === 'review');
    } else if (questionSource === 'unattempted') {
      pool = pool.filter((q) => !studyData.completedQuestions[q.id]);
    } else if (questionSource === 'wrong') {
      pool = pool.filter((q) => studyData.wrongQuestionIds.includes(q.id));
    } else if (questionSource === 'bookmarked') {
      pool = pool.filter((q) => studyData.bookmarks.includes(q.id));
    }

    if (pool.length === 0) {
      pool = currentQuestions.filter((q) => selectedChapters.includes(q.chapterId) && selectedTypes.includes(q.type));
    }

    let selected: Question[] = [];

    selectedTypes.forEach((t) => {
      const desired = perTypeCounts[t] ?? 0;
      if (desired > 0) {
        const typePool = pool.filter((q) => q.type === t).sort(() => Math.random() - 0.5);
        selected.push(...typePool.slice(0, Math.min(desired, typePool.length)));
      }
    });

    if (selected.length === 0) {
      const fallback = pool.sort(() => Math.random() - 0.5);
      selected = fallback.slice(0, Math.min(10, fallback.length));
    } else {
      selected = selected.sort(() => Math.random() - 0.5);
    }

    const randomizedExamQuestions = randomizeQuestions(selected);

    setExamQuestions(randomizedExamQuestions);
    setCurrentIdx(0);
    setAnswers({});
    setTimeLeftSeconds(timeLimitMinutes > 0 ? timeLimitMinutes * 60 : 0);
    setExamStatus('taking');
  };

  const handleForceSubmit = async () => {
    if (examStatus !== 'taking') return;
    setExamStatus('submitting');
    setIsGradingEssays(true);

    let totalScore = 0;
    const gradedAnswers: Record<string, PlayerAnswer> = { ...answers };

    examQuestions.forEach((q) => {
      const a = gradedAnswers[q.id] || { questionId: q.id, type: q.type };
      if (q.type !== 'essay') {
        const res = evaluateExerciseAnswer(q, {
          selectedOption: a.selectedOption,
          selectedOptionText: a.selectedOptionText,
          selectedBool: a.selectedBool,
          clozeInputs: a.clozeAnswers,
          subOptionAnswers: a.subOptionAnswers,
          subBoolAnswers: a.subBoolAnswers,
        });
        a.score = Math.round(res.ratio * 10) / 10;
        a.isCorrect = res.isCorrect;
        totalScore += res.ratio;
      }
      gradedAnswers[q.id] = a;
    });

    const essayQuestions = examQuestions.filter((q) => q.type === 'essay');
    for (const eq of essayQuestions) {
      const a = gradedAnswers[eq.id] || { questionId: eq.id, type: 'essay' };
      const studentText = a.essayText || '';

      if (studentText.trim()) {
        try {
          const res = await fetch(getApiUrl('/api/grade-essay'), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              questionTitle: stripQuestionNumberPrefix(eq.title),
              questionPrompt: eq.content,
              modelAnswer: eq.modelAnswer || '',
              legalGround: eq.legalGround || '',
              studentAnswer: studentText,
            }),
          });
          const data = await res.json();
          if (data.success && data.evaluation) {
            a.geminiReview = data.evaluation;
            a.score = Number(data.evaluation.score) || 0;
            totalScore += a.score / 2;
          }
        } catch (e) {
          console.error('Failed to grade exam essay with Gemini:', e);
        }
      } else {
        a.geminiReview = {
          score: 0,
          legal_basis_evaluation: 'Chưa làm bài tự luận.',
          argument_evaluation: 'Không có lập luận.',
          feedback: 'Thí sinh bỏ trống câu hỏi này.',
          suggested_answer: eq.modelAnswer || '',
        };
        a.score = 0;
      }
      gradedAnswers[eq.id] = a;
    }

    const finalScore = Math.min(10, Math.round((totalScore / (examQuestions.length || 1)) * 10 * 10) / 10);
    setExamScore(finalScore);
    setAnswers(gradedAnswers);
    setIsGradingEssays(false);
    setExamStatus('result');

    if (finalScore >= 7.0) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }

    const updatedCompleted = { ...studyData.completedQuestions };
    const updatedWrongs = [...studyData.wrongQuestionIds];

    examQuestions.forEach((q) => {
      const a = gradedAnswers[q.id];
      const isCorrect = a?.isCorrect || (a?.score !== undefined && a.score >= 5);
      updatedCompleted[q.id] = {
        score: a?.score || 0,
        lastAttemptAt: Date.now(),
        isCorrect: Boolean(isCorrect),
      };
      if (!isCorrect && !updatedWrongs.includes(q.id)) {
        updatedWrongs.push(q.id);
      }
    });

    onUpdateStudyData({
      ...studyData,
      completedQuestions: updatedCompleted,
      wrongQuestionIds: updatedWrongs,
    });
  };

  const currentQ = examQuestions[currentIdx];
  const answeredCount = examQuestions.filter((q) => {
    const a = answers[q.id];
    if (!a) return false;
    return (
      getExerciseAnsweredCount(q, {
        selectedOption: a.selectedOption,
        selectedBool: a.selectedBool,
        clozeInputs: a.clozeAnswers,
        subOptionAnswers: a.subOptionAnswers,
        subBoolAnswers: a.subBoolAnswers,
        essayText: a.essayText,
      }) > 0
    );
  }).length;

  const unansweredCount = examQuestions.length - answeredCount;

  const formatTimer = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const totalExamQuestionsCount = selectedTypes.reduce(
    (acc, t) => acc + (perTypeCounts[t] || 0),
    0
  );

  const sourceOptions = [
    { id: 'all', label: `Toàn bộ ngân hàng DesC1&C2 (${currentQuestions.length} bài tập)` },
    {
      id: 'grammar',
      label: `Grammar Units 1, 3, 5, 7, 9 (${currentQuestions.filter((q) => q.sourceDataset === 'grammar').length} bài tập)`,
    },
    {
      id: 'vocabulary',
      label: `Vocabulary Units 2, 4, 6, 8, 10 (${currentQuestions.filter((q) => q.sourceDataset === 'vocabulary').length} bài tập)`,
    },
    {
      id: 'review',
      label: `Reviews 1–5 (${currentQuestions.filter((q) => q.sourceDataset === 'review').length} bài tập)`,
    },
    { id: 'unattempted', label: 'Chỉ bài chưa làm' },
    { id: 'wrong', label: 'Bài cần ôn lại' },
    { id: 'bookmarked', label: 'Bài đã lưu' },
  ];

  const examPresets = [
    {
      title: 'Đề tổng hợp toàn diện DesC1&C2 (30 phút)',
      desc: '6 bài tập lớn gồm Điền từ/Viết lại, Trắc nghiệm/Chọn từ và Đúng/Sai trên cả 15 Unit & Review.',
      action: () => {
        setSelectedTypes(['cloze', 'multiple_choice', 'true_false']);
        setPerTypeCounts({ cloze: 3, multiple_choice: 2, true_false: 1, essay: 0 });
        setSelectedChapters(currentChapters.map((c) => c.id));
        setQuestionSource('all');
        setTimeLimitMinutes(30);
      },
    },
    {
      title: 'Chuyên sâu Grammar (Units 1, 3, 5, 7, 9)',
      desc: '5 bài tập tập trung Present, Past, Future, Passives & Causatives và Modals.',
      action: () => {
        setSelectedTypes(['cloze', 'multiple_choice']);
        setPerTypeCounts({ cloze: 4, multiple_choice: 1, true_false: 0, essay: 0 });
        setSelectedChapters(['u1', 'u3', 'u5', 'u7', 'u9']);
        setQuestionSource('grammar');
        setTimeLimitMinutes(30);
      },
    },
    {
      title: 'Chuyên sâu Vocabulary (Units 2, 4, 6, 8, 10)',
      desc: '5 bài tập từ vựng chủ đề, phrasal verbs, collocations, idioms và word formation.',
      action: () => {
        setSelectedTypes(['cloze', 'multiple_choice', 'true_false']);
        setPerTypeCounts({ cloze: 2, multiple_choice: 2, true_false: 1, essay: 0 });
        setSelectedChapters(['u2', 'u4', 'u6', 'u8', 'u10']);
        setQuestionSource('vocabulary');
        setTimeLimitMinutes(30);
      },
    },
    {
      title: 'Tổng ôn Reviews 1–5 (CAE / CPE Format)',
      desc: '5 bài tập chuẩn đề thi Review gồm Word Formation, Key-word Transformations và MCQ.',
      action: () => {
        setSelectedTypes(['cloze', 'multiple_choice']);
        setPerTypeCounts({ cloze: 3, multiple_choice: 2, true_false: 0, essay: 0 });
        setSelectedChapters(['r1', 'r2', 'r3', 'r4', 'r5']);
        setQuestionSource('review');
        setTimeLimitMinutes(30);
      },
    },
    {
      title: 'Ôn tập lại các bài đã lưu hoặc làm sai',
      desc: 'Lọc riêng các bài tập cần củng cố trong ngân hàng DesC1&C2.',
      action: () => {
        setSelectedTypes(['cloze', 'multiple_choice', 'true_false']);
        setPerTypeCounts({ cloze: 3, multiple_choice: 2, true_false: 1, essay: 0 });
        setQuestionSource(studyData.wrongQuestionIds.length > 0 ? 'wrong' : 'bookmarked');
        setTimeLimitMinutes(0);
      },
    },
  ];

  const subjectExamTitle = 'Luyện thi DesC1&C2';

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* ================= 1. EXAM CONFIGURATION ================= */}
        {examStatus === 'config' && (
          <div className="space-y-6">
            {/* Direct Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 border-b border-[var(--border-hairline)]">
              <div className="space-y-1.5 max-w-[65ch]">
                <h1 className="type-page-title text-[var(--ink-primary)]">{subjectExamTitle}</h1>
                <p className="type-body text-[var(--ink-muted)]">
                  Tùy chỉnh cấu trúc đề thi, phạm vi chương và thời gian làm bài trước khi bắt đầu.
                </p>
              </div>
              <div className="type-sm text-[var(--ink-muted)] tabular-nums shrink-0">
                Ngân hàng {currentQuestions.length} câu hỏi · Đề hiện tại {totalExamQuestionsCount} câu
              </div>
            </div>

            {/* Single-elevation 2-Column Editorial Config Sheet */}
            <div className="bg-[var(--surface-primary)] border border-[var(--border-hairline)] rounded-2xl overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-hairline)]">
                {/* Left Column: Custom Exam Structure */}
                <div className="lg:col-span-7 p-6 sm:p-8 space-y-7">
                  {/* Time Limit Segmented Control */}
                  <div className="space-y-2.5">
                    <h2 className="type-heading text-[var(--ink-primary)]">Cấu hình đề thi</h2>
                    <div className="pt-1 space-y-2">
                      <span className="block type-sm font-semibold text-[var(--ink-primary)]">
                        Thời gian làm bài
                      </span>
                      <div
                        role="radiogroup"
                        aria-label="Thời gian làm bài"
                        className="grid grid-cols-2 sm:grid-cols-4 p-1 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-hairline)] gap-1"
                      >
                        {[
                          { m: 15, l: '15 phút' },
                          { m: 30, l: '30 phút' },
                          { m: 60, l: '60 phút' },
                          { m: 0, l: 'Không giới hạn' },
                        ].map((item) => {
                          const isSelected = timeLimitMinutes === item.m;
                          return (
                            <button
                              key={item.m}
                              type="button"
                              role="radio"
                              aria-checked={isSelected}
                              onClick={() => setTimeLimitMinutes(item.m)}
                              className={`py-2 px-2.5 rounded-lg type-sm font-semibold whitespace-nowrap transition-colors duration-150 ease-out tabular-nums ${
                                isSelected
                                  ? 'bg-[var(--surface-primary)] text-[var(--accent-primary)] shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                              }`}
                            >
                              {item.l}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Question Source Dropdown */}
                  <div className="space-y-2 pt-6 border-t border-[var(--border-hairline)]">
                    <label
                      htmlFor="exam-source-select"
                      className="block type-sm font-semibold text-[var(--ink-primary)]"
                    >
                      Nguồn câu hỏi
                    </label>
                    <select
                      id="exam-source-select"
                      value={questionSource}
                      onChange={(e) => setQuestionSource(e.target.value as typeof questionSource)}
                      className="w-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] rounded-xl px-3.5 py-2.5 type-body text-[var(--ink-primary)] focus:bg-[var(--surface-primary)] focus:border-[var(--accent-primary)] transition-colors duration-150 ease-out"
                    >
                      {sourceOptions.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Question Types & Per-Type Counts (Hairline List, Zero Nested Cards) */}
                  <div className="space-y-3 pt-6 border-t border-[var(--border-hairline)]">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="type-body font-semibold text-[var(--ink-primary)] font-body">
                        Dạng câu hỏi và số lượng
                      </h3>
                      <span className="type-sm text-[var(--ink-muted)] tabular-nums">
                        Tổng {totalExamQuestionsCount} bài tập · {selectedTypes.length}/3 dạng
                      </span>
                    </div>

                    <div className="divide-y divide-[var(--border-hairline)]">
                      {[
                        {
                          id: 'cloze' as QuestionType,
                          label: 'Điền từ / Viết lại (Cloze)',
                          desc: 'Bài tập điền ô trống, word formation, transformations',
                          max: 25,
                        },
                        {
                          id: 'multiple_choice' as QuestionType,
                          label: 'Trắc nghiệm / Chọn từ',
                          desc: 'Bài tập khoanh từ đúng và trắc nghiệm A–D theo nhóm',
                          max: 15,
                        },
                        {
                          id: 'true_false' as QuestionType,
                          label: 'Đúng / Sai (✓)',
                          desc: 'Bài tập đánh dấu đúng/sai theo nhóm',
                          max: 7,
                        },
                      ].map((item) => {
                        const isEnabled = selectedTypes.includes(item.id);
                        const count = perTypeCounts[item.id] ?? 0;
                        return (
                          <div
                            key={item.id}
                            className={`py-3.5 flex items-center justify-between gap-4 transition-opacity duration-150 ${
                              isEnabled ? 'opacity-100' : 'opacity-55'
                            }`}
                          >
                            <label className="flex items-start gap-3 cursor-pointer select-none min-w-0">
                              <input
                                type="checkbox"
                                checked={isEnabled}
                                onChange={() => toggleType(item.id)}
                                className="mt-1 w-4 h-4 rounded border-[var(--border-strong)] text-[var(--accent-primary)] focus:ring-[var(--accent-primary)]"
                              />
                              <span className="min-w-0">
                                <span className="block type-body font-medium text-[var(--ink-primary)]">
                                  {item.label}
                                </span>
                                <span className="block type-sm text-[var(--ink-muted)]">
                                  {item.desc}
                                </span>
                              </span>
                            </label>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                disabled={!isEnabled || count <= 0}
                                onClick={() =>
                                  setPerTypeCounts((prev) => ({
                                    ...prev,
                                    [item.id]: Math.max(0, count - 1),
                                  }))
                                }
                                aria-label={`Giảm số câu ${item.label}`}
                                className="w-8 h-8 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] disabled:opacity-40 text-[var(--ink-primary)] font-semibold type-sm flex items-center justify-center transition-colors duration-150 ease-out"
                              >
                                -
                              </button>
                              <input
                                type="number"
                                min="0"
                                max={item.max}
                                disabled={!isEnabled}
                                value={count}
                                aria-label={`Số câu ${item.label}`}
                                onChange={(e) => {
                                  const val = Math.max(0, Math.min(item.max, parseInt(e.target.value, 10) || 0));
                                  setPerTypeCounts((prev) => ({
                                    ...prev,
                                    [item.id]: val,
                                  }));
                                }}
                                className="w-12 h-8 text-center type-sm font-semibold tabular-nums rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-primary)] text-[var(--ink-primary)] focus:border-[var(--accent-primary)]"
                              />
                              <button
                                type="button"
                                disabled={!isEnabled || count >= item.max}
                                onClick={() =>
                                  setPerTypeCounts((prev) => ({
                                    ...prev,
                                    [item.id]: Math.min(item.max, count + 1),
                                  }))
                                }
                                aria-label={`Tăng số câu ${item.label}`}
                                className="w-8 h-8 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] disabled:opacity-40 text-[var(--ink-primary)] font-semibold type-sm flex items-center justify-center transition-colors duration-150 ease-out"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Chapter Scope Checklist */}
                  <div className="space-y-3 pt-6 border-t border-[var(--border-hairline)]">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="type-body font-semibold text-[var(--ink-primary)] font-body">
                        Phạm vi chương
                      </h3>
                      <span className="type-sm text-[var(--ink-muted)] tabular-nums">
                        Đã chọn {selectedChapters.length}/{currentChapters.length} chương
                      </span>
                    </div>

                    <div className="divide-y divide-[var(--border-hairline)]">
                      {currentChapters.map((chap) => {
                        const isChecked = selectedChapters.includes(chap.id);
                        const chapCount = currentQuestions.filter((q) => q.chapterId === chap.id).length;
                        return (
                          <label
                            key={chap.id}
                            className="flex items-center justify-between gap-3 py-2.5 cursor-pointer hover:text-[var(--accent-primary)] transition-colors duration-150"
                          >
                            <span className="flex items-center gap-3 min-w-0">
                              <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={() => toggleChapter(chap.id)}
                                className="w-4 h-4 rounded border-[var(--border-strong)] text-[var(--accent-primary)] focus:ring-[var(--accent-primary)] shrink-0"
                              />
                              <span
                                className={`type-sm truncate ${
                                  isChecked
                                    ? 'text-[var(--ink-primary)] font-medium'
                                    : 'text-[var(--ink-muted)]'
                                }`}
                              >
                                {chap.title}
                              </span>
                            </span>
                            <span className="type-sm text-[var(--ink-muted)] tabular-nums shrink-0">
                              {chapCount} câu
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Right Column: Curated Presets & Notes */}
                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-[var(--surface-primary)]">
                  <div className="space-y-5">
                    <div className="space-y-1">
                      <h2 className="type-heading text-[var(--ink-primary)]">Đề thi mẫu gợi ý</h2>
                      <p className="type-sm text-[var(--ink-muted)]">
                        Chọn nhanh một bộ cấu hình sẵn để điền tự động sang cột bên trái.
                      </p>
                    </div>

                    <div className="divide-y divide-[var(--border-hairline)]">
                      {examPresets.map((preset, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={preset.action}
                          className="w-full text-left py-4 first:pt-1 last:pb-1 group transition-colors duration-150 ease-out"
                        >
                          <div className="flex items-baseline justify-between gap-3">
                            <span className="type-body font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent-primary)] transition-colors duration-150">
                              {preset.title}
                            </span>
                            <span className="type-sm font-semibold text-[var(--accent-primary)] shrink-0 opacity-80 group-hover:opacity-100">
                              Áp dụng
                            </span>
                          </div>
                          <p className="type-sm text-[var(--ink-muted)] mt-1">{preset.desc}</p>
                        </button>
                      ))}
                    </div>

                    <div className="pt-5 border-t border-[var(--border-hairline)] space-y-2">
                      <h3 className="type-body font-semibold text-[var(--ink-primary)] font-body">
                        Hỗ trợ trong quá trình thi
                      </h3>
                      <ul className="list-disc pl-5 space-y-1.5 type-body text-[var(--ink-secondary)]">
                        <li>Mỗi bài tập giữ nguyên trọn vẹn nhóm Exercise A, B, C... như giáo trình Destination C1 & C2.</li>
                        <li>Hỗ trợ đọc đề tiếng Anh (en-GB) và phóng to cỡ chữ ngay trong phòng thi.</li>
                        <li>Chấm tự động tất cả ô trống và câu chọn, đối chiếu trực tiếp với Answer Key chính thức.</li>
                      </ul>
                    </div>
                  </div>

                  {/* Single Primary CTA */}
                  <div className="pt-5 border-t border-[var(--border-hairline)]">
                    <button
                      type="button"
                      onClick={handleStartExam}
                      className="w-full py-3 px-6 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white type-body font-semibold transition-colors duration-150 ease-out flex items-center justify-center gap-2 tabular-nums"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>
                        Bắt đầu làm bài ({totalExamQuestionsCount} câu ·{' '}
                        {timeLimitMinutes > 0 ? `${timeLimitMinutes} phút` : 'Không giới hạn'})
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= 2. TAKING EXAM ================= */}
        {examStatus === 'taking' && currentQ && (
          <div className="max-w-4xl mx-auto space-y-5">
            {/* Session Status Bar */}
            <div className="bg-[var(--surface-primary)] border border-[var(--border-hairline)] rounded-2xl px-5 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3 type-sm tabular-nums">
                <span className="font-semibold text-[var(--ink-primary)]">
                  Câu {currentIdx + 1} / {examQuestions.length}
                </span>
                <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
                <span className="text-[var(--ink-muted)]">
                  Đã trả lời {answeredCount}/{examQuestions.length}
                </span>
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--surface-subtle)] text-[var(--ink-primary)] type-sm font-semibold tabular-nums">
                  <Clock className="w-4 h-4 text-[var(--accent-primary)]" />
                  <span>{formatTimer(timeLeftSeconds)}</span>
                  {timeLimitMinutes === 0 && (
                    <span className="text-[var(--ink-muted)] font-normal ml-1">Không giới hạn</span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleToggleSpeak(
                      isContentDuplicatedInTitle(currentQ.title, currentQ.content)
                        ? stripQuestionNumberPrefix(currentQ.title)
                        : `${stripQuestionNumberPrefix(currentQ.title)}. ${currentQ.content}`
                    )
                  }
                  className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors duration-150 ease-out ${
                    isSpeaking
                      ? 'bg-[var(--semantic-warn-bg)] border-[var(--semantic-warn-border)] text-[var(--semantic-warn)]'
                      : 'bg-[var(--surface-primary)] border-[var(--border-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]'
                  }`}
                  title={isSpeaking ? 'Dừng đọc giọng nói' : 'Đọc câu hỏi bằng giọng nói'}
                  aria-label={isSpeaking ? 'Dừng đọc giọng nói' : 'Đọc câu hỏi bằng giọng nói'}
                >
                  {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>

                <button
                  type="button"
                  onClick={() => setLargeFont((prev) => !prev)}
                  className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors duration-150 ease-out ${
                    largeFont
                      ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent-primary)]'
                      : 'bg-[var(--surface-primary)] border-[var(--border-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]'
                  }`}
                  title="Phóng to hoặc thu nhỏ cỡ chữ"
                  aria-label="Phóng to hoặc thu nhỏ cỡ chữ"
                >
                  {largeFont ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
                </button>

                <button
                  type="button"
                  onClick={() => setShowSubmitWarning(true)}
                  className="px-4 py-2 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white type-sm font-semibold transition-colors duration-150 ease-out whitespace-nowrap"
                >
                  Nộp bài thi
                </button>
              </div>
            </div>

            {/* Compact Question Number Palette */}
            <div className="bg-[var(--surface-primary)] border border-[var(--border-hairline)] rounded-2xl p-3.5 flex flex-wrap gap-1.5">
              {examQuestions.map((q, idx) => {
                const a = answers[q.id];
                const hasAnswer =
                  Boolean(a) &&
                  getExerciseAnsweredCount(q, {
                    selectedOption: a.selectedOption,
                    selectedBool: a.selectedBool,
                    clozeInputs: a.clozeAnswers,
                    subOptionAnswers: a.subOptionAnswers,
                    subBoolAnswers: a.subBoolAnswers,
                    essayText: a.essayText,
                  }) > 0;

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    aria-label={`Câu ${idx + 1}`}
                    aria-current={currentIdx === idx ? 'step' : undefined}
                    className={`w-9 h-9 rounded-lg type-sm font-semibold tabular-nums transition-colors duration-150 ease-out border ${
                      currentIdx === idx
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white'
                        : hasAnswer
                        ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                        : 'border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Active Question Sheet */}
            <div className="bg-[var(--surface-primary)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-9 space-y-6">
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--border-hairline)]">
                <div className="space-y-1.5 min-w-0">
                  <h2
                    className={`font-display font-bold text-[var(--ink-primary)] whitespace-pre-line leading-snug ${
                      largeFont ? 'text-[1.4rem]' : 'type-heading'
                    }`}
                  >
                    {stripQuestionNumberPrefix(currentQ.title)}
                  </h2>
                  <p className="type-sm text-[var(--ink-muted)]">
                    {QUESTION_TYPE_LABELS[currentQ.type]}
                    {currentQ.lawReference ? ` · ${currentQ.lawReference}` : ''}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const next = { ...answers };
                    delete next[currentQ.id];
                    setAnswers(next);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[var(--ink-muted)] hover:text-[var(--semantic-danger)] hover:bg-[var(--semantic-danger-bg)] type-sm font-medium transition-colors duration-150 ease-out shrink-0"
                  title="Xóa câu trả lời hiện tại"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Làm lại</span>
                </button>
              </div>

              {currentQ.content && !isContentDuplicatedInTitle(currentQ.title, currentQ.content) && (
                <p
                  className={`text-[var(--ink-secondary)] max-w-[65ch] ${
                    largeFont ? 'text-[1.0625rem] leading-relaxed' : 'type-body'
                  }`}
                >
                  {currentQ.content}
                </p>
              )}

              {currentQ.type !== 'essay' && (
                <ExerciseBody
                  question={currentQ}
                  largeFont={largeFont}
                  clozeInputs={answers[currentQ.id]?.clozeAnswers || {}}
                  onChangeCloze={(blankId, val) => {
                    const prev = answers[currentQ.id]?.clozeAnswers || {};
                    setAnswers({
                      ...answers,
                      [currentQ.id]: {
                        ...(answers[currentQ.id] || { questionId: currentQ.id, type: 'cloze' }),
                        clozeAnswers: { ...prev, [blankId]: val },
                      },
                    });
                  }}
                  subOptionAnswers={answers[currentQ.id]?.subOptionAnswers || {}}
                  onSelectSubOption={(itemId, optIdx) => {
                    const prev = answers[currentQ.id]?.subOptionAnswers || {};
                    setAnswers({
                      ...answers,
                      [currentQ.id]: {
                        ...(answers[currentQ.id] || { questionId: currentQ.id, type: 'multiple_choice' }),
                        subOptionAnswers: { ...prev, [itemId]: optIdx },
                      },
                    });
                  }}
                  subBoolAnswers={answers[currentQ.id]?.subBoolAnswers || {}}
                  onSelectSubBool={(itemId, val) => {
                    const prev = answers[currentQ.id]?.subBoolAnswers || {};
                    setAnswers({
                      ...answers,
                      [currentQ.id]: {
                        ...(answers[currentQ.id] || { questionId: currentQ.id, type: 'true_false' }),
                        subBoolAnswers: { ...prev, [itemId]: val },
                      },
                    });
                  }}
                />
              )}

              {/* ESSAY */}
              {currentQ.type === 'essay' && (
                <div>
                  <textarea
                    rows={8}
                    value={answers[currentQ.id]?.essayText || ''}
                    onChange={(e) => {
                      setAnswers({
                        ...answers,
                        [currentQ.id]: {
                          questionId: currentQ.id,
                          type: 'essay',
                          essayText: e.target.value,
                        },
                      });
                    }}
                    placeholder="Nhập bài phân tích tự luận và viện dẫn căn cứ pháp lý của bạn..."
                    className="w-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] rounded-xl p-4 type-body text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:bg-[var(--surface-primary)] focus:border-[var(--accent-primary)] transition-colors duration-150 ease-out"
                  />
                </div>
              )}

              {/* Navigation Footer */}
              <div className="flex items-center justify-between pt-5 border-t border-[var(--border-hairline)]">
                <button
                  type="button"
                  onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
                  disabled={currentIdx === 0}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-primary)] hover:bg-[var(--surface-subtle)] type-sm font-semibold text-[var(--ink-primary)] disabled:opacity-40 transition-colors duration-150 ease-out"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Câu trước</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCurrentIdx((prev) => Math.min(examQuestions.length - 1, prev + 1))}
                  disabled={currentIdx === examQuestions.length - 1}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-primary)] hover:bg-[var(--surface-subtle)] type-sm font-semibold text-[var(--ink-primary)] disabled:opacity-40 transition-colors duration-150 ease-out"
                >
                  <span>Câu sau</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= 3. SUBMITTING / GRADING ================= */}
        {examStatus === 'submitting' && (
          <div className="max-w-md mx-auto bg-[var(--surface-primary)] border border-[var(--border-hairline)] rounded-2xl p-10 text-center space-y-3">
            <Loader2 className="w-7 h-7 text-[var(--accent-primary)] animate-spin mx-auto" />
            <h2 className="type-heading text-[var(--ink-primary)]">
              {isGradingEssays ? 'Đang chấm bài tự luận' : 'Đang tổng hợp kết quả'}
            </h2>
            <p className="type-sm text-[var(--ink-muted)]">
              Hệ thống đang đối chiếu đáp án và đánh giá lập luận pháp lý của bạn.
            </p>
          </div>
        )}

        {/* Confirm Submit Modal */}
        {showSubmitWarning &&
          (typeof document !== 'undefined' ? createPortal : (node: React.ReactNode) => node)(
            <div
              className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/35 backdrop-blur-xs p-4 overscroll-contain"
              onClick={() => setShowSubmitWarning(false)}
            >
              <div
                role="dialog"
                aria-modal="true"
                className="bg-[var(--surface-primary)] rounded-2xl max-w-sm w-full p-6 text-[var(--ink-primary)] space-y-5 shadow-[0_20px_48px_rgba(15,23,42,0.16)] border border-[var(--border-hairline)]"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="space-y-1.5">
                  <h3 className="type-heading text-[var(--ink-primary)]">Xác nhận nộp bài thi</h3>
                  <p className="type-body text-[var(--ink-secondary)]">
                    {unansweredCount > 0
                      ? `Bạn còn ${unansweredCount} câu chưa trả lời. Bạn vẫn muốn nộp bài ngay?`
                      : 'Bạn đã hoàn thành toàn bộ câu hỏi trong đề thi.'}
                  </p>
                </div>
                <div className="flex justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowSubmitWarning(false)}
                    className="px-4 py-2 rounded-xl type-sm font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] transition-colors duration-150 ease-out"
                  >
                    Làm tiếp
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowSubmitWarning(false);
                      handleForceSubmit();
                    }}
                    className="px-5 py-2 rounded-xl type-sm font-semibold bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white transition-colors duration-150 ease-out"
                  >
                    Đồng ý nộp bài
                  </button>
                </div>
              </div>
            </div>,
            document.body
          )}

        {/* ================= 4. EXAM RESULT ================= */}
        {examStatus === 'result' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-[var(--surface-primary)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h1 className="type-page-title text-[var(--ink-primary)] tabular-nums">
                  Tổng điểm: <span className="text-[var(--accent-primary)]">{examScore} / 10.0</span>
                </h1>
                <p className="type-body text-[var(--ink-muted)] tabular-nums">
                  Đã trả lời {answeredCount} / {examQuestions.length} câu hỏi
                </p>
              </div>

              <button
                type="button"
                onClick={() => setExamStatus('config')}
                className="px-5 py-2.5 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white type-sm font-semibold transition-colors duration-150 ease-out shrink-0"
              >
                Tạo đề thi mới
              </button>
            </div>

            {/* Hairline-divided Solution Review */}
            <div className="bg-[var(--surface-primary)] border border-[var(--border-hairline)] rounded-2xl divide-y divide-[var(--border-hairline)]">
              {examQuestions.map((q, idx) => {
                const ans = answers[q.id];
                const isCorrect = Boolean(ans?.isCorrect || (ans?.score !== undefined && ans.score >= 6.5));
                return (
                  <div key={q.id} className="p-6 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <h3 className="type-body font-semibold text-[var(--ink-primary)] font-body whitespace-pre-line">
                        Câu {idx + 1}. {stripQuestionNumberPrefix(q.title)}
                      </h3>
                      <span
                        className={`inline-flex items-center gap-1.5 type-sm font-semibold shrink-0 ${
                          isCorrect ? 'text-[var(--semantic-success)]' : 'text-[var(--semantic-danger)]'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Đạt</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" />
                            <span>Cần xem lại</span>
                          </>
                        )}
                      </span>
                    </div>

                    {q.lawReference && (
                      <p className="type-sm text-[var(--ink-muted)]">{q.lawReference}</p>
                    )}

                    {q.content && !isContentDuplicatedInTitle(q.title, q.content) && (
                      <p className="type-body text-[var(--ink-secondary)] max-w-[65ch]">{q.content}</p>
                    )}

                    {ans?.geminiReview && (
                      <div className="pt-3 border-t border-[var(--border-hairline)]/70 space-y-1.5 max-w-[65ch]">
                        <p className="type-sm font-semibold text-[var(--accent-primary)] tabular-nums">
                          Đánh giá tự luận: {ans.geminiReview.score} / 10 điểm
                        </p>
                        <p className="type-body text-[var(--ink-secondary)]">
                          {ans.geminiReview.feedback}
                        </p>
                      </div>
                    )}

                    <div className="pt-3 border-t border-[var(--border-hairline)]/70 space-y-1.5 max-w-[68ch]">
                      <p className="type-sm font-semibold text-[var(--semantic-success)]">
                        Tham chiếu: {q.legalGround}
                      </p>
                      <p className="type-body text-[var(--ink-secondary)]">{q.explanation}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
