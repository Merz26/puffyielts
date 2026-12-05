import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronDown,
  X,
  Check,
  SlidersHorizontal,
  Keyboard,
} from 'lucide-react';
import { SubjectId } from '../types';
import { UserStudyData, AVATAR_OPTIONS } from '../utils/storage';
import { AppSettings } from '../utils/settingsStorage';
import { SettingsModal } from './common/SettingsModal';
import { ShortcutsModal } from './common/ShortcutsModal';
import {
  DEFAULT_SHORTCUT_CONFIG,
  ExamPhase,
  ShortcutConfig,
  formatComboLabel,
  getEffectiveCombo,
} from '../utils/shortcutManager';

interface HeaderProps {
  activeTab: 'study' | 'exam' | 'multiplayer' | 'review';
  setActiveTab: (tab: 'study' | 'exam' | 'multiplayer' | 'review') => void;
  reviewSubTab: 'duration' | 'cases' | 'flashcards' | 'progress';
  setReviewSubTab: (subTab: 'duration' | 'cases' | 'flashcards' | 'progress') => void;
  studyData: UserStudyData;
  onUpdateProfile: (name: string, avatar: string) => void;
  activeSubject: SubjectId;
  onSelectSubject: (subject: SubjectId) => void;
  settings: AppSettings;
  onUpdateSettings: (newSettings: AppSettings) => void;
  shortcutConfig?: ShortcutConfig;
  onUpdateShortcutConfig?: (nextConfig: ShortcutConfig) => void;
  examStatus?: ExamPhase;
  showShortcutsModal?: boolean;
  setShowShortcutsModal?: (show: boolean) => void;
  showSettingsModal?: boolean;
  setShowSettingsModal?: (show: boolean) => void;
  showProfileModal?: boolean;
  setShowProfileModal?: (show: boolean) => void;
}

const SUBJECT_META: Record<SubjectId, { code: string; name: string }> = {
  desc1c2: { code: 'DesC1&C2', name: 'Destination C1 & C2: Grammar & Vocabulary' },
  quickspeak: { code: 'QuickSpeak', name: 'IELTS Speaking Forecast 2026 Studio' },
};

const SUBJECT_LIST: SubjectId[] = ['desc1c2', 'quickspeak'];

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  reviewSubTab,
  setReviewSubTab,
  studyData,
  onUpdateProfile,
  activeSubject,
  onSelectSubject,
  settings,
  onUpdateSettings,
  shortcutConfig = DEFAULT_SHORTCUT_CONFIG,
  onUpdateShortcutConfig,
  examStatus,
  showShortcutsModal: externalShowShortcuts,
  setShowShortcutsModal: externalSetShowShortcuts,
  showSettingsModal: externalShowSettings,
  setShowSettingsModal: externalSetShowSettings,
  showProfileModal: externalShowProfile,
  setShowProfileModal: externalSetShowProfile,
}) => {
  const [internalShowShortcuts, setInternalShowShortcuts] = useState(false);
  const isShortcutsOpen = externalShowShortcuts !== undefined ? externalShowShortcuts : internalShowShortcuts;
  const setShortcutsOpen = externalSetShowShortcuts || setInternalShowShortcuts;

  const [internalShowSettings, setInternalShowSettings] = useState(false);
  const showSettingsModal = externalShowSettings !== undefined ? externalShowSettings : internalShowSettings;
  const setShowSettingsModal = externalSetShowSettings || setInternalShowSettings;

  const [internalShowProfile, setInternalShowProfile] = useState(false);
  const showProfileModal = externalShowProfile !== undefined ? externalShowProfile : internalShowProfile;
  const setShowProfileModal = externalSetShowProfile || setInternalShowProfile;

  const [showReviewDropdown, setShowReviewDropdown] = useState(false);
  const [showSubjectMenu, setShowSubjectMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const [tempName, setTempName] = useState(studyData.userProfile.name);
  const [tempAvatar, setTempAvatar] = useState(studyData.userProfile.avatar);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const logoDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close dropdowns and profile modal on outside click or Escape
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowReviewDropdown(false);
      }
      if (logoDropdownRef.current && !logoDropdownRef.current.contains(event.target as Node)) {
        setShowSubjectMenu(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setShowReviewDropdown(false);
        setShowSubjectMenu(false);
        setShowProfileModal(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [setShowProfileModal]);

  // Lock background scroll while Profile modal is open
  useEffect(() => {
    if (!showProfileModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [showProfileModal]);

  const handleOpenReviewSub = (sub: 'duration' | 'cases' | 'flashcards' | 'progress') => {
    setReviewSubTab(sub);
    setActiveTab('review');
    setShowReviewDropdown(false);
  };

  const handleSaveProfile = () => {
    onUpdateProfile(tempName.trim() || 'Học viên DesC1&C2', tempAvatar);
    setShowProfileModal(false);
  };

  const reviewItems: { id: 'cases' | 'duration' | 'flashcards' | 'progress'; label: string }[] = [
    {
      id: 'cases',
      label: 'Ghi chú ngữ pháp & cách dùng',
    },
    {
      id: 'duration',
      label: 'Bảng tra cứu C1–C2',
    },
    {
      id: 'flashcards',
      label: 'Flashcard từ vựng & thành ngữ',
    },
    {
      id: 'progress',
      label: 'Tiến độ học tập',
    },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-[background-color,border-color,box-shadow] duration-200 ease-out border-b ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-[var(--border-hairline)] shadow-[0_1px_2px_rgba(15,23,42,0.04)]'
            : 'bg-[var(--bg-canvas)]/95 border-[var(--border-hairline)]/80'
        }`}
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Desktop & Mobile Primary Row */}
        <div className="flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] md:items-center gap-4 lg:gap-6 h-14 sm:h-16">
          {/* Zone 1: Brand Wordmark + Course Switcher */}
          <div className="relative shrink-0 justify-self-start" ref={logoDropdownRef}>
            <button
              type="button"
              onClick={() => setShowSubjectMenu((prev) => !prev)}
              aria-expanded={showSubjectMenu}
              aria-haspopup="listbox"
              aria-label="Chọn môn học"
              className="group flex items-center gap-2 py-1.5 text-[var(--ink-primary)] hover:text-[var(--accent-primary)] transition-colors duration-200 ease-out whitespace-nowrap shrink-0"
            >
              <span className="font-display text-[1.25rem] sm:text-[1.375rem] font-extrabold tracking-[-0.03em] leading-none">
                {SUBJECT_META[activeSubject].code}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--accent-primary)] transition-transform duration-200 ease-out ${
                  showSubjectMenu ? 'rotate-180' : ''
                }`}
              />
            </button>

            {showSubjectMenu && (
              <div
                role="listbox"
                aria-label="Danh sách môn học"
                className="absolute left-0 mt-2 w-72 bg-[var(--surface-primary)] rounded-xl border border-[var(--border-hairline)] shadow-[0_10px_28px_rgba(15,23,42,0.08)] py-1.5 z-50"
              >
                {SUBJECT_LIST.map((subjectId) => {
                  const isSelected = activeSubject === subjectId;
                  const meta = SUBJECT_META[subjectId];
                  return (
                    <button
                      key={subjectId}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        onSelectSubject(subjectId);
                        setShowSubjectMenu(false);
                      }}
                      className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors duration-150 ease-out cursor-pointer ${
                        isSelected
                          ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                          : 'text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="type-sm font-semibold truncate">{meta.code}</div>
                        <div className="text-xs text-[var(--ink-muted)] truncate mt-0.5">
                          {meta.name}
                        </div>
                      </div>
                      {isSelected && <Check className="w-4 h-4 shrink-0 text-[var(--accent-primary)]" />}
                    </button>
                  );
                })}
                <div className="mt-1 pt-2 pb-1.5 px-4 border-t border-[var(--border-hairline)] text-xs font-medium text-[var(--ink-muted)] select-none">
                  More to come
                </div>
              </div>
            )}
          </div>

          {/* Zone 2: Desktop Single-Line Navigation Links (dead-centered so subject width changes never shift tabs) */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center justify-self-center gap-7 lg:gap-8 h-full"
          >
            <button
              type="button"
              onClick={() => setActiveTab('study')}
              className={`relative h-full flex items-center type-body whitespace-nowrap shrink-0 transition-colors duration-200 ease-out cursor-pointer ${
                activeSubject === 'desc1c2' && activeTab === 'study'
                  ? 'text-[var(--ink-primary)] font-semibold'
                  : 'text-[var(--ink-muted)] font-medium hover:text-[var(--ink-primary)]'
              }`}
            >
              <span className="inline-grid place-items-center">
                <span aria-hidden="true" className="col-start-1 row-start-1 invisible font-semibold select-none">
                  Học bài
                </span>
                <span className="col-start-1 row-start-1">Học bài</span>
              </span>
              {activeSubject === 'desc1c2' && activeTab === 'study' && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[var(--accent-primary)]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('exam')}
              className={`relative h-full flex items-center type-body whitespace-nowrap shrink-0 transition-colors duration-200 ease-out cursor-pointer ${
                activeSubject === 'desc1c2' && activeTab === 'exam'
                  ? 'text-[var(--ink-primary)] font-semibold'
                  : 'text-[var(--ink-muted)] font-medium hover:text-[var(--ink-primary)]'
              }`}
            >
              <span className="inline-grid place-items-center">
                <span aria-hidden="true" className="col-start-1 row-start-1 invisible font-semibold select-none">
                  Luyện thi
                </span>
                <span className="col-start-1 row-start-1">Luyện thi</span>
              </span>
              {activeSubject === 'desc1c2' && activeTab === 'exam' && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[var(--accent-primary)]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('multiplayer')}
              className={`relative h-full flex items-center type-body whitespace-nowrap shrink-0 transition-colors duration-200 ease-out cursor-pointer ${
                activeSubject === 'desc1c2' && activeTab === 'multiplayer'
                  ? 'text-[var(--ink-primary)] font-semibold'
                  : 'text-[var(--ink-muted)] font-medium hover:text-[var(--ink-primary)]'
              }`}
            >
              <span className="inline-grid place-items-center">
                <span aria-hidden="true" className="col-start-1 row-start-1 invisible font-semibold select-none">
                  Học cùng
                </span>
                <span className="col-start-1 row-start-1">Học cùng</span>
              </span>
              {activeSubject === 'desc1c2' && activeTab === 'multiplayer' && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[var(--accent-primary)]" />
              )}
            </button>

            <div className="relative h-full flex items-center" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setShowReviewDropdown((prev) => !prev)}
                aria-expanded={showReviewDropdown}
                className={`relative h-full flex items-center gap-1.5 type-body whitespace-nowrap shrink-0 transition-colors duration-200 ease-out cursor-pointer ${
                  activeSubject === 'desc1c2' && activeTab === 'review'
                    ? 'text-[var(--ink-primary)] font-semibold'
                    : 'text-[var(--ink-muted)] font-medium hover:text-[var(--ink-primary)]'
                }`}
              >
                <span className="inline-grid place-items-center">
                  <span aria-hidden="true" className="col-start-1 row-start-1 invisible font-semibold select-none">
                    Ôn tập
                  </span>
                  <span className="col-start-1 row-start-1">Ôn tập</span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ease-out ${
                    showReviewDropdown ? 'rotate-180' : ''
                  }`}
                />
                {activeSubject === 'desc1c2' && activeTab === 'review' && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[var(--accent-primary)]" />
                )}
              </button>

              {showReviewDropdown && (
                <div className="absolute right-0 top-full mt-1.5 w-64 bg-[var(--surface-primary)] rounded-xl border border-[var(--border-hairline)] shadow-[0_10px_28px_rgba(15,23,42,0.08)] py-1.5 z-50">
                  {reviewItems.map((item) => {
                    const isSelected = activeSubject === 'desc1c2' && activeTab === 'review' && reviewSubTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleOpenReviewSub(item.id)}
                        className={`w-full flex items-center justify-between px-4 py-2.5 type-sm text-left transition-colors duration-150 ease-out ${
                          isSelected
                            ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold'
                            : 'text-[var(--ink-secondary)] font-medium hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        <span className="truncate">{item.label}</span>
                        {isSelected && <Check className="w-4 h-4 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>

          {/* Zone 3: Workspace Utilities & User Profile */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 justify-self-end">
            <button
              type="button"
              onClick={() => setShortcutsOpen(true)}
              className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] transition-colors duration-150 ease-out"
              title={`Quản lý phím tắt (${formatComboLabel(getEffectiveCombo('toggle_shortcuts', shortcutConfig))})`}
              aria-label="Quản lý phím tắt"
            >
              <Keyboard className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setShowSettingsModal(true)}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] transition-colors duration-150 ease-out"
              title={`Cài đặt hiển thị (${formatComboLabel(getEffectiveCombo('open_settings', shortcutConfig))})`}
              aria-label="Cài đặt hiển thị"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                setTempName(studyData.userProfile.name);
                setTempAvatar(studyData.userProfile.avatar);
                setShowProfileModal(true);
              }}
              className="flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-lg hover:bg-[var(--surface-subtle)] transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
              title="Hồ sơ học viên"
            >
              <span className="text-lg leading-none" aria-hidden="true">
                {studyData.userProfile.avatar}
              </span>
              <span className="type-sm font-medium text-[var(--ink-primary)] hidden sm:inline max-w-[120px] truncate">
                {studyData.userProfile.name}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Compact Navigation Row */}
        <nav
          aria-label="Điều hướng di động"
          className="flex md:hidden items-center justify-between border-t border-[var(--border-hairline)]/70 h-11 overflow-x-auto"
        >
          {(
            [
              { id: 'study', label: 'Học bài' },
              { id: 'exam', label: 'Luyện thi' },
              { id: 'multiplayer', label: 'Học cùng' },
              { id: 'review', label: 'Ôn tập' },
            ] as const
          ).map((item) => {
            const isActive = activeSubject === 'desc1c2' && activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`relative h-full px-3 flex items-center type-sm whitespace-nowrap shrink-0 transition-colors duration-150 ease-out ${
                  isActive
                    ? 'text-[var(--accent-primary)] font-semibold'
                    : 'text-[var(--ink-muted)] font-medium'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="absolute inset-x-2 bottom-0 h-0.5 bg-[var(--accent-primary)]" />
                )}
              </button>
            );
          })}
        </nav>
      </div>
      </header>

      {/* User Profile Modal (portaled to body so scrolling/header blur never affects it) */}
      {showProfileModal &&
        (typeof document !== 'undefined' ? createPortal : (node: React.ReactNode) => node)(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/35 backdrop-blur-xs p-4 overscroll-contain"
            onClick={() => setShowProfileModal(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="profile-modal-title"
              className="bg-[var(--surface-primary)] rounded-2xl max-w-md w-full max-h-[90dvh] overflow-y-auto p-6 border border-[var(--border-hairline)] shadow-[0_20px_48px_rgba(15,23,42,0.16)] space-y-6"
              onClick={(e) => e.stopPropagation()}
            >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[var(--border-hairline)]">
              <div>
                <h2 id="profile-modal-title" className="type-heading text-[var(--ink-primary)]">
                  Hồ sơ học viên {SUBJECT_META[activeSubject].code}
                </h2>
                <p className="type-sm text-[var(--ink-muted)] mt-1">
                  Cập nhật tên hiển thị và biểu tượng đại diện trong phòng học.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowProfileModal(false)}
                className="w-8 h-8 rounded-lg text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] flex items-center justify-center transition-colors duration-150 ease-out shrink-0"
                aria-label="Đóng"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-5">
              <div className="space-y-1.5">
                <label htmlFor="profile-name-input" className="block type-sm font-semibold text-[var(--ink-primary)]">
                  Tên hiển thị
                </label>
                <input
                  id="profile-name-input"
                  type="text"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  placeholder="Nhập tên của bạn"
                  maxLength={30}
                  className="w-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] rounded-xl px-3.5 py-2.5 type-body text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:bg-[var(--surface-primary)] focus:border-[var(--accent-primary)] transition-colors duration-150 ease-out"
                />
              </div>

              <div className="space-y-2">
                <span className="block type-sm font-semibold text-[var(--ink-primary)]">
                  Biểu tượng đại diện
                </span>
                <div className="grid grid-cols-6 gap-2">
                  {AVATAR_OPTIONS.map((emoji) => {
                    const isSelected = tempAvatar === emoji;
                    return (
                      <button
                        key={emoji}
                        type="button"
                        onClick={() => setTempAvatar(emoji)}
                        aria-pressed={isSelected}
                        className={`text-2xl h-11 rounded-xl flex items-center justify-center transition-[background-color,border-color,transform] duration-150 ease-out border ${
                          isSelected
                            ? 'bg-[var(--accent-soft)] border-[var(--accent-primary)] scale-105'
                            : 'bg-[var(--surface-subtle)] border-transparent hover:border-[var(--border-strong)]'
                        }`}
                      >
                        {emoji}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border-hairline)] flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowProfileModal(false)}
                className="px-4 py-2 rounded-xl type-sm font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] transition-colors duration-150 ease-out"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={handleSaveProfile}
                className="px-5 py-2.5 rounded-xl type-sm font-semibold bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white transition-colors duration-150 ease-out"
              >
                Lưu thay đổi
              </button>
            </div>
            </div>
          </div>,
          document.body
        )}

      {/* Persistent Settings Modal */}
      <SettingsModal
        isOpen={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
        settings={settings}
        onUpdateSettings={onUpdateSettings}
        onOpenShortcuts={() => setShortcutsOpen(true)}
        shortcutsKeyLabel={formatComboLabel(getEffectiveCombo('toggle_shortcuts', shortcutConfig))}
      />

      {/* Shortcut Guide & Remapping Modal */}
      <ShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setShortcutsOpen(false)}
        shortcutConfig={shortcutConfig}
        onUpdateShortcutConfig={onUpdateShortcutConfig || (() => {})}
        activePage={activeTab}
        examStatus={examStatus}
      />
    </>
  );
};
