import React, { useState } from 'react';
import {
  Search,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  BookmarkCheck,
} from 'lucide-react';
import {
  DESC1C2_SUMMARY_TABLE,
  DESC1C2_CASES,
  DESC1C2_FLASHCARDS,
  DESC1C2_CHAPTERS,
  DESC1C2_QUESTIONS,
} from '../../data/desC1C2Data';
import { SubjectId } from '../../types';
import { UserStudyData } from '../../utils/storage';
import { LearningHeatmap } from './LearningHeatmap';

interface ReviewCenterProps {
  studyData: UserStudyData;
  onUpdateStudyData: (newData: UserStudyData) => void;
  subTab: 'duration' | 'cases' | 'flashcards' | 'progress';
  setSubTab: (subTab: 'duration' | 'cases' | 'flashcards' | 'progress') => void;
  activeSubject?: SubjectId;
}

export const ReviewCenter: React.FC<ReviewCenterProps> = ({
  studyData,
  onUpdateStudyData,
  subTab,
  setSubTab,
  activeSubject = 'desc1c2',
}) => {
  const currentDurationTable = DESC1C2_SUMMARY_TABLE;
  const currentDisputeCases = DESC1C2_CASES;
  const currentFlashcards = DESC1C2_FLASHCARDS;
  const currentChapters = DESC1C2_CHAPTERS;
  const currentQuestions = DESC1C2_QUESTIONS;

  const [durationSearch, setDurationSearch] = useState('');
  const [selectedDurationCategory, setSelectedDurationCategory] = useState<string>('all');

  const [caseSearch, setCaseSearch] = useState('');
  const [selectedCaseId, setSelectedCaseId] = useState<string>(() => currentDisputeCases[0].id);

  const [currentCardIdx, setCurrentCardIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [flashcardFilter, setFlashcardFilter] = useState<'all' | 'bookmarked'>('all');

  const durationCategories = ['all', ...Array.from(new Set(currentDurationTable.map((d) => d.category)))];

  React.useEffect(() => {
    setSelectedCaseId(currentDisputeCases[0]?.id || '');
    setSelectedDurationCategory('all');
    setCurrentCardIdx(0);
    setIsFlipped(false);
  }, [activeSubject]);

  const filteredDurations = currentDurationTable.filter((d) => {
    const matchCat = selectedDurationCategory === 'all' || d.category === selectedDurationCategory;
    const matchSearch =
      durationSearch.trim() === '' ||
      d.subject.toLowerCase().includes(durationSearch.toLowerCase()) ||
      d.duration.toLowerCase().includes(durationSearch.toLowerCase()) ||
      d.legalBasis.toLowerCase().includes(durationSearch.toLowerCase());
    return matchCat && matchSearch;
  });

  const filteredCases = currentDisputeCases.filter(
    (c) =>
      caseSearch.trim() === '' ||
      c.title.toLowerCase().includes(caseSearch.toLowerCase()) ||
      c.parties.toLowerCase().includes(caseSearch.toLowerCase()) ||
      c.summary.toLowerCase().includes(caseSearch.toLowerCase())
  );

  const activeCase =
    currentDisputeCases.find((c) => c.id === selectedCaseId) || currentDisputeCases[0];

  const filteredFlashcards = currentFlashcards.filter((f) => {
    if (flashcardFilter === 'bookmarked') {
      return studyData.bookmarks.includes(f.id);
    }
    return true;
  });

  const activeFlashcard = filteredFlashcards[currentCardIdx] || filteredFlashcards[0];

  const chapterStats = currentChapters.map((chap) => {
    const chapQuestions = currentQuestions.filter((q) => q.chapterId === chap.id);
    const completedInChap = chapQuestions.filter((q) => studyData.completedQuestions[q.id]?.isCorrect);
    const attemptedInChap = chapQuestions.filter((q) => studyData.completedQuestions[q.id]);
    const accuracy =
      attemptedInChap.length > 0
        ? Math.round((completedInChap.length / attemptedInChap.length) * 100)
        : 0;

    return {
      chapter: chap,
      total: chapQuestions.length,
      completed: completedInChap.length,
      attempted: attemptedInChap.length,
      accuracy,
    };
  });

  const totalAttempted = Object.keys(studyData.completedQuestions).length;
  const totalCorrect = Object.values(studyData.completedQuestions).filter((v) => v.isCorrect).length;
  const overallAccuracy =
    totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;

  const subjectTitle = 'Ôn tập và tra cứu DesC1&C2';
  const subjectSubtitle =
    'Tra cứu ngữ pháp C1–C2, ghi chú cách dùng chuyên sâu, flashcard từ vựng & thành ngữ và tiến độ làm bài tập.';

  const tabs: { id: 'cases' | 'duration' | 'flashcards' | 'progress'; label: string }[] = [
    { id: 'cases', label: 'Ghi chú ngữ pháp' },
    { id: 'duration', label: 'Bảng tra cứu' },
    { id: 'flashcards', label: 'Flashcard' },
    { id: 'progress', label: 'Tiến độ' },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Direct Workspace Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[var(--border-hairline)]">
          <div className="space-y-1.5 max-w-[65ch]">
            <h1 className="type-page-title text-[var(--ink-primary)]">{subjectTitle}</h1>
            <p className="type-body text-[var(--ink-muted)]">{subjectSubtitle}</p>
          </div>

          {/* Connected Segmented Tab Control */}
          <div
            role="tablist"
            aria-label="Công cụ ôn tập"
            className="inline-flex items-center p-1 bg-[var(--surface-subtle)] rounded-xl border border-[var(--border-hairline)] overflow-x-auto max-w-full self-start lg:self-auto"
          >
            {tabs.map((tab) => {
              const isActive = subTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSubTab(tab.id)}
                  className={`px-3.5 py-2 rounded-lg type-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ease-out ${
                    isActive
                      ? 'bg-[var(--surface-primary)] text-[var(--ink-primary)] shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ================= 1. REFERENCE / DURATION TABLE ================= */}
        {subTab === 'duration' && (
          <div className="bg-[var(--surface-primary)] border border-[var(--border-hairline)] rounded-2xl overflow-hidden">
            {/* Table Toolbar */}
            <div className="p-4 sm:p-5 border-b border-[var(--border-hairline)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--ink-muted)] pointer-events-none" />
                <input
                  type="text"
                  value={durationSearch}
                  onChange={(e) => setDurationSearch(e.target.value)}
                  placeholder="Tìm đối tượng, thời hạn hoặc căn cứ..."
                  className="w-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] rounded-xl pl-10 pr-3.5 py-2 type-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:bg-[var(--surface-primary)] focus:border-[var(--accent-primary)] transition-colors duration-150 ease-out"
                />
              </div>

              {durationCategories.length > 2 && (
                <div className="flex items-center gap-2.5">
                  <label
                    htmlFor="duration-category-select"
                    className="type-sm font-medium text-[var(--ink-muted)] whitespace-nowrap"
                  >
                    Nhóm nội dung
                  </label>
                  <select
                    id="duration-category-select"
                    value={selectedDurationCategory}
                    onChange={(e) => setSelectedDurationCategory(e.target.value)}
                    className="bg-[var(--surface-subtle)] border border-[var(--border-hairline)] rounded-xl px-3 py-2 type-sm font-medium text-[var(--ink-primary)] focus:bg-[var(--surface-primary)] focus:border-[var(--accent-primary)] transition-colors duration-150 ease-out"
                  >
                    {durationCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat === 'all' ? 'Tất cả nhóm' : cat}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-[var(--surface-subtle)]/70 border-b border-[var(--border-hairline)]">
                  <tr className="type-sm font-semibold text-[var(--ink-muted)]">
                    <th className="py-3.5 px-5">Chuyên đề ngữ pháp / từ vựng</th>
                    <th className="py-3.5 px-5">Cấu trúc & Cách dùng chính</th>
                    <th className="py-3.5 px-5">Lưu ý phân biệt</th>
                    <th className="py-3.5 px-5">Unit tham chiếu</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)]">
                  {filteredDurations.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-10 px-5 text-center type-body text-[var(--ink-muted)]">
                        Không tìm thấy mục nào khớp với từ khóa tìm kiếm.
                      </td>
                    </tr>
                  ) : (
                    filteredDurations.map((item) => (
                      <tr
                        key={item.id}
                        className="hover:bg-[var(--surface-subtle)]/45 transition-colors duration-150 ease-out align-top"
                      >
                        <td className="py-4 px-5 min-w-[210px]">
                          <div className="type-body font-semibold text-[var(--ink-primary)]">
                            {item.subject}
                          </div>
                          {item.note && (
                            <div className="type-sm text-[var(--ink-muted)] mt-0.5">
                              {item.note}
                            </div>
                          )}
                        </td>
                        <td className="py-4 px-5 type-body font-semibold text-[var(--accent-primary)] tabular-nums min-w-[180px]">
                          {item.duration}
                        </td>
                        <td className="py-4 px-5 type-body text-[var(--ink-secondary)] min-w-[200px]">
                          {item.renewal}
                        </td>
                        <td className="py-4 px-5 type-sm text-[var(--ink-muted)] tabular-nums min-w-[160px]">
                          {item.legalBasis}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================= 2. DISPUTE CASES ================= */}
        {subTab === 'cases' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Case List Sidebar */}
            <div className="lg:col-span-4 bg-[var(--surface-primary)] border border-[var(--border-hairline)] rounded-2xl overflow-hidden">
              <div className="p-4 border-b border-[var(--border-hairline)]">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--ink-muted)] pointer-events-none" />
                  <input
                    type="text"
                    value={caseSearch}
                    onChange={(e) => setCaseSearch(e.target.value)}
                    placeholder="Tìm vụ việc hoặc các bên..."
                    className="w-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] rounded-xl pl-10 pr-3.5 py-2 type-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:bg-[var(--surface-primary)] focus:border-[var(--accent-primary)] transition-colors duration-150 ease-out"
                  />
                </div>
              </div>

              <div className="divide-y divide-[var(--border-hairline)] max-h-[600px] overflow-y-auto">
                {filteredCases.length === 0 ? (
                  <p className="p-6 text-center type-sm text-[var(--ink-muted)]">
                    Không tìm thấy vụ việc phù hợp.
                  </p>
                ) : (
                  filteredCases.map((c) => {
                    const isSelected = c.id === activeCase.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setSelectedCaseId(c.id)}
                        className={`w-full text-left p-4 transition-colors duration-150 ease-out block ${
                          isSelected
                            ? 'bg-[var(--accent-soft)]'
                            : 'bg-[var(--surface-primary)] hover:bg-[var(--surface-subtle)]/60'
                        }`}
                      >
                        <div
                          className={`type-body font-semibold leading-snug line-clamp-2 ${
                            isSelected ? 'text-[var(--accent-primary)]' : 'text-[var(--ink-primary)]'
                          }`}
                        >
                          {c.title}
                        </div>
                        <div className="type-sm text-[var(--ink-muted)] mt-1 truncate">
                          {c.category} · {c.parties}
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Editorial Case Dossier */}
            <article className="lg:col-span-8 bg-[var(--surface-primary)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-8 space-y-6">
              <header className="space-y-2 pb-5 border-b border-[var(--border-hairline)]">
                <h2 className="type-heading text-[var(--ink-primary)]">{activeCase.title}</h2>
                <p className="type-sm text-[var(--ink-muted)]">
                  {activeCase.category} · {activeCase.parties}
                </p>
              </header>

              <div className="divide-y divide-[var(--border-hairline)] max-w-[65ch]">
                <section className="pb-5 space-y-1.5">
                  <h3 className="type-body font-semibold text-[var(--ink-primary)] font-body">
                    Tổng quan trọng tâm
                  </h3>
                  <p className="type-body text-[var(--ink-secondary)]">{activeCase.summary}</p>
                </section>

                <section className="py-5 space-y-1.5">
                  <h3 className="type-body font-semibold text-[var(--semantic-warn)] font-body">
                    Lỗi thường gặp & Điểm dễ nhầm
                  </h3>
                  <p className="type-body text-[var(--ink-secondary)]">{activeCase.conflictPoint}</p>
                </section>

                <section className="py-5 space-y-1.5">
                  <h3 className="type-body font-semibold text-[var(--semantic-success)] font-body">
                    Cách xử lý chuẩn C1–C2
                  </h3>
                  <p className="type-body text-[var(--ink-secondary)]">{activeCase.resolution}</p>
                </section>

                <section className="pt-5 space-y-2">
                  <h3 className="type-body font-semibold text-[var(--accent-primary)] font-body">
                    Mẹo ghi nhớ khi làm bài
                  </h3>
                  <p className="type-body text-[var(--ink-primary)]">{activeCase.legalLesson}</p>
                  <p className="type-sm text-[var(--ink-muted)] tabular-nums pt-1">
                    Phạm vi bài tập: {activeCase.keyArticles}
                  </p>
                </section>
              </div>
            </article>
          </div>
        )}

        {/* ================= 3. FLASHCARDS ================= */}
        {subTab === 'flashcards' && (
          <div className="max-w-2xl mx-auto space-y-6">
            {/* Segmented Filter */}
            <div className="flex justify-center">
              <div
                role="tablist"
                aria-label="Bộ lọc flashcard"
                className="inline-flex items-center p-1 bg-[var(--surface-subtle)] rounded-xl border border-[var(--border-hairline)]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={flashcardFilter === 'all'}
                  onClick={() => {
                    setFlashcardFilter('all');
                    setCurrentCardIdx(0);
                    setIsFlipped(false);
                  }}
                  className={`px-4 py-2 rounded-lg type-sm font-semibold tabular-nums transition-colors duration-150 ease-out ${
                    flashcardFilter === 'all'
                      ? 'bg-[var(--surface-primary)] text-[var(--ink-primary)] shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  Tất cả ({currentFlashcards.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={flashcardFilter === 'bookmarked'}
                  onClick={() => {
                    setFlashcardFilter('bookmarked');
                    setCurrentCardIdx(0);
                    setIsFlipped(false);
                  }}
                  className={`px-4 py-2 rounded-lg type-sm font-semibold tabular-nums transition-colors duration-150 ease-out ${
                    flashcardFilter === 'bookmarked'
                      ? 'bg-[var(--surface-primary)] text-[var(--ink-primary)] shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  Đã lưu ({currentFlashcards.filter((f) => studyData.bookmarks.includes(f.id)).length})
                </button>
              </div>
            </div>

            {filteredFlashcards.length === 0 ? (
              <div className="bg-[var(--surface-primary)] border border-[var(--border-hairline)] rounded-2xl p-10 text-center space-y-3">
                <p className="type-body text-[var(--ink-muted)]">
                  Chưa có thẻ thuật ngữ nào được lưu trong mục này.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFlashcardFilter('all');
                    setCurrentCardIdx(0);
                  }}
                  className="px-4 py-2 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white type-sm font-semibold transition-colors duration-150 ease-out"
                >
                  Xem toàn bộ thẻ
                </button>
              </div>
            ) : (
              activeFlashcard && (
                <div className="space-y-4">
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setIsFlipped((prev) => !prev)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setIsFlipped((prev) => !prev);
                      }
                    }}
                    className="w-full min-h-[320px] bg-[var(--surface-primary)] border border-[var(--border-hairline)] hover:border-[var(--border-strong)] rounded-2xl p-6 sm:p-9 flex flex-col justify-between cursor-pointer transition-colors duration-150 ease-out select-none"
                  >
                    <div className="flex items-center justify-between gap-4 type-sm text-[var(--ink-muted)]">
                      <span className="font-semibold text-[var(--ink-primary)] tabular-nums">
                        Thẻ {currentCardIdx + 1} / {filteredFlashcards.length}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <RotateCw className="w-3.5 h-3.5" />
                        <span>Nhấn để lật thẻ</span>
                      </span>
                    </div>

                    <div className="py-6">
                      {!isFlipped ? (
                        <div className="text-center space-y-2">
                          <h2 className="type-page-title text-[var(--ink-primary)]">
                            {activeFlashcard.term}
                          </h2>
                          <p className="type-sm text-[var(--ink-muted)]">Thuật ngữ cần ghi nhớ</p>
                        </div>
                      ) : (
                        <div className="space-y-4 text-left max-w-[65ch] mx-auto">
                          <div className="space-y-1">
                            <div className="type-sm font-semibold text-[var(--accent-primary)]">
                              Định nghĩa
                            </div>
                            <p className="type-body text-[var(--ink-primary)]">
                              {activeFlashcard.definition}
                            </p>
                          </div>

                          <div className="pt-3.5 border-t border-[var(--border-hairline)] space-y-1">
                            <div className="type-sm font-semibold text-[var(--semantic-success)]">
                              Ví dụ thực tiễn
                            </div>
                            <p className="type-body text-[var(--ink-secondary)]">
                              {activeFlashcard.practicalExample}
                            </p>
                          </div>

                          <p className="type-sm text-[var(--ink-muted)] tabular-nums pt-1">
                            Căn cứ: {activeFlashcard.legalBasis}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="text-center type-sm text-[var(--ink-muted)]">
                      {isFlipped ? 'Mặt sau · Định nghĩa và ví dụ' : 'Mặt trước · Thuật ngữ'}
                    </div>
                  </div>

                  {/* Card Navigation */}
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setIsFlipped(false);
                        setCurrentCardIdx((prev) => Math.max(0, prev - 1));
                      }}
                      disabled={currentCardIdx === 0}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-primary)] hover:bg-[var(--surface-subtle)] type-sm font-semibold text-[var(--ink-primary)] disabled:opacity-40 transition-colors duration-150 ease-out"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Thẻ trước</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const nextB = studyData.bookmarks.includes(activeFlashcard.id)
                          ? studyData.bookmarks.filter((b) => b !== activeFlashcard.id)
                          : [...studyData.bookmarks, activeFlashcard.id];
                        onUpdateStudyData({ ...studyData, bookmarks: nextB });
                      }}
                      className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border type-sm font-semibold transition-colors duration-150 ease-out ${
                        studyData.bookmarks.includes(activeFlashcard.id)
                          ? 'bg-[var(--semantic-warn-bg)] text-[var(--semantic-warn)] border-[var(--semantic-warn-border)]'
                          : 'border-[var(--border-hairline)] bg-[var(--surface-primary)] text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)]'
                      }`}
                    >
                      {studyData.bookmarks.includes(activeFlashcard.id) ? (
                        <BookmarkCheck className="w-4 h-4" />
                      ) : (
                        <Bookmark className="w-4 h-4" />
                      )}
                      <span>
                        {studyData.bookmarks.includes(activeFlashcard.id) ? 'Đã lưu' : 'Lưu thẻ'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsFlipped(false);
                        setCurrentCardIdx((prev) =>
                          Math.min(filteredFlashcards.length - 1, prev + 1)
                        );
                      }}
                      disabled={currentCardIdx === filteredFlashcards.length - 1}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-primary)] hover:bg-[var(--surface-subtle)] type-sm font-semibold text-[var(--ink-primary)] disabled:opacity-40 transition-colors duration-150 ease-out"
                    >
                      <span>Thẻ sau</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )
            )}
          </div>
        )}

        {/* ================= 4. LEARNING PROGRESS ================= */}
        {subTab === 'progress' && (
          <div className="space-y-6">
            {/* Single-elevation Summary Bar */}
            <div className="bg-[var(--surface-primary)] border border-[var(--border-hairline)] rounded-2xl grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-hairline)]">
              <div className="p-6 space-y-1">
                <div className="type-sm font-medium text-[var(--ink-muted)]">Số câu đã luyện tập</div>
                <div className="type-page-title text-[var(--ink-primary)] tabular-nums">
                  {totalAttempted}
                </div>
                <p className="type-sm text-[var(--ink-muted)] tabular-nums">
                  Trên tổng số {currentQuestions.length} câu hỏi
                </p>
              </div>

              <div className="p-6 space-y-1">
                <div className="type-sm font-medium text-[var(--ink-muted)]">Tỷ lệ chính xác</div>
                <div className="type-page-title text-[var(--accent-primary)] tabular-nums">
                  {overallAccuracy}%
                </div>
                <p className="type-sm text-[var(--ink-muted)] tabular-nums">
                  {totalCorrect} câu trả lời đúng
                </p>
              </div>

              <div className="p-6 space-y-1">
                <div className="type-sm font-medium text-[var(--ink-muted)]">Câu cần ôn lại</div>
                <div className="type-page-title text-[var(--semantic-danger)] tabular-nums">
                  {studyData.wrongQuestionIds.length}
                </div>
                <p className="type-sm text-[var(--ink-muted)]">
                  Tổng hợp từ các lần làm sai gần nhất
                </p>
              </div>
            </div>

            <LearningHeatmap
              chapters={currentChapters}
              questions={currentQuestions}
              studyData={studyData}
            />

            {/* Mastery by Chapter */}
            <div className="bg-[var(--surface-primary)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-8 space-y-5">
              <h2 className="type-heading text-[var(--ink-primary)]">
                Mức độ nắm vững kiến thức theo chương
              </h2>

              <div className="divide-y divide-[var(--border-hairline)]">
                {chapterStats.map((stat) => (
                  <div key={stat.chapter.id} className="py-4 first:pt-0 last:pb-0 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <span className="type-body font-semibold text-[var(--ink-primary)]">
                        {stat.chapter.title}
                      </span>
                      <span className="type-sm text-[var(--ink-muted)] tabular-nums">
                        {stat.completed} / {stat.total} câu · Độ chính xác{' '}
                        <strong className="text-[var(--ink-primary)] font-semibold">
                          {stat.accuracy}%
                        </strong>
                      </span>
                    </div>

                    <div className="h-2 w-full bg-[var(--surface-subtle)] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[var(--accent-primary)] rounded-full transition-[width] duration-300 ease-out"
                        style={{ width: `${stat.accuracy}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
