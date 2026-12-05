import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  Plus,
  Play,
  RotateCcw,
  Lock,
  Globe,
  Clock,
  Crown,
  LogOut,
  SlidersHorizontal,
  Copy,
  CheckCheck,
  X,
  RefreshCw,
  Minus,
  Loader2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { GameRoom, Player, RoomConfig, PlayerAnswer, QuestionType, ChapterId, SubjectId } from '../../types';
import { DESC1C2_CHAPTERS, DESC1C2_QUESTIONS } from '../../data/desC1C2Data';
import { UserStudyData, AVATAR_OPTIONS } from '../../utils/storage';
import { isContentDuplicatedInTitle, stripQuestionNumberPrefix } from '../../utils/questionUtils';
import { ExerciseBody } from '../common/ExerciseBody';
import { getApiUrl, getWebSocketUrl, isStaticPagesWithoutBackend } from '../../utils/backendConfig';
import confetti from 'canvas-confetti';

export function extractRoomCode(raw: string): string {
  if (!raw) return '';
  const trimmed = raw.trim();
  try {
    if (
      trimmed.startsWith('http://') ||
      trimmed.startsWith('https://') ||
      trimmed.includes('?room=') ||
      trimmed.includes('&room=') ||
      trimmed.includes('#')
    ) {
      const parsed = new URL(trimmed.startsWith('http') ? trimmed : `https://dummy.local/${trimmed}`);
      const param = parsed.searchParams.get('room') || parsed.searchParams.get('r') || parsed.searchParams.get('join');
      if (param) return param.trim().toUpperCase();

      if (parsed.hash) {
        const cleanHash = parsed.hash.replace(/^#\/?/, '');
        const hashParams = new URLSearchParams(cleanHash.includes('?') ? cleanHash.split('?')[1] : cleanHash);
        const fromHash = hashParams.get('room') || hashParams.get('r');
        if (fromHash) return fromHash.trim().toUpperCase();
        const match = cleanHash.match(/(?:room\/|^room=)([a-zA-Z0-9_-]+)/i);
        if (match) return match[1].trim().toUpperCase();
      }

      const matchPath = parsed.pathname.match(/\/room\/([a-zA-Z0-9_-]+)/i);
      if (matchPath) return matchPath[1].trim().toUpperCase();
    }
  } catch {
    // fallback to regex
  }

  const queryMatch = trimmed.match(/[?&#]room=([a-zA-Z0-9_-]+)/i);
  if (queryMatch) return queryMatch[1].trim().toUpperCase();

  const pathMatch = trimmed.match(/(?:^|\/)room\/([a-zA-Z0-9_-]+)/i);
  if (pathMatch) return pathMatch[1].trim().toUpperCase();

  return trimmed.replace(/^https?:\/\/[^/]+\/?/, '').replace(/^room[=:/]/i, '').trim().toUpperCase();
}

interface MultiplayerProps {
  studyData: UserStudyData;
  onUpdateStudyData: (newData: UserStudyData) => void;
  initialRoomCode?: string | null;
  onClearRoomCode?: () => void;
  activeSubject?: SubjectId;
}

export const MultiplayerLobby: React.FC<MultiplayerProps> = ({
  studyData,
  initialRoomCode,
  onClearRoomCode,
  activeSubject = 'desc1c2',
}) => {
  const currentChapters = DESC1C2_CHAPTERS;
  const currentQuestions = DESC1C2_QUESTIONS;

  const [activeView, setActiveView] = useState<'lobby' | 'room_waiting' | 'in_exam' | 'grading' | 'review'>('lobby');
  const [currentRoom, setCurrentRoom] = useState<GameRoom | null>(null);
  const [publicRooms, setPublicRooms] = useState<any[]>([]);
  const [copiedCode, setCopiedCode] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showRematchConfigModal, setShowRematchConfigModal] = useState(false);

  const [hostDisplayName, setHostDisplayName] = useState(studyData.userProfile.name);
  const [selectedAvatar, setSelectedAvatar] = useState(studyData.userProfile.avatar || '🐧');
  const [roomMaxPlayers, setRoomMaxPlayers] = useState(2);
  const [roomTimeLimitMinutes, setRoomTimeLimitMinutes] = useState(15);
  const [roomMode, setRoomMode] = useState<'private' | 'public'>('private');

  const getInitialTargetRoom = () => {
    if (initialRoomCode) return extractRoomCode(initialRoomCode);
    try {
      const params = new URLSearchParams(window.location.search);
      const code = params.get('room') || params.get('r') || params.get('join');
      if (code) return extractRoomCode(code);
    } catch {}
    return '';
  };

  const detectedInitialCode = getInitialTargetRoom();
  const [targetRoomCode, setTargetRoomCode] = useState<string | null>(detectedInitialCode || null);
  const [isAutoJoining, setIsAutoJoining] = useState<boolean>(Boolean(detectedInitialCode));
  const autoJoinAttemptedRef = useRef<boolean>(false);
  const targetRoomCodeRef = useRef<string | null>(detectedInitialCode || null);
  const [joinLinkInput, setJoinLinkInput] = useState(detectedInitialCode || '');
  const [recentRoomCode, setRecentRoomCode] = useState<string | null>(null);

  useEffect(() => {
    targetRoomCodeRef.current = targetRoomCode;
  }, [targetRoomCode]);

  useEffect(() => {
    if (initialRoomCode) {
      const clean = extractRoomCode(initialRoomCode);
      if (clean) {
        setTargetRoomCode(clean);
        targetRoomCodeRef.current = clean;
        setJoinLinkInput(clean);
        if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN && !currentRoom) {
          setIsAutoJoining(true);
          handleJoinRoom(clean);
        }
      }
    }
  }, [initialRoomCode]);

  const [roomPerTypeCounts, setRoomPerTypeCounts] = useState<Record<QuestionType, number>>({
    cloze: 2,
    multiple_choice: 2,
    true_false: 1,
    essay: 0,
  });
  const [roomSelectedTypes, setRoomSelectedTypes] = useState<QuestionType[]>([
    'cloze',
    'multiple_choice',
    'true_false',
  ]);
  const [roomSelectedChapters, setRoomSelectedChapters] = useState<ChapterId[]>(() =>
    currentChapters.map((c) => c.id)
  );
  const [roomQuestionSource, setRoomQuestionSource] = useState<
    'all' | 'grammar' | 'vocabulary' | 'review' | 'unattempted' | 'wrong' | 'bookmarked'
  >('all');

  useEffect(() => {
    setRoomSelectedChapters(currentChapters.map((c) => c.id));
    setRoomQuestionSource('all');
  }, [activeSubject, currentChapters]);

  const totalRoomQuestions = roomSelectedTypes.reduce(
    (acc, t) => acc + (roomPerTypeCounts[t] || 0),
    0
  );

  const toggleRoomType = (t: QuestionType) => {
    if (roomSelectedTypes.includes(t)) {
      if (roomSelectedTypes.length > 1) {
        setRoomSelectedTypes(roomSelectedTypes.filter((item) => item !== t));
      }
    } else {
      setRoomSelectedTypes([...roomSelectedTypes, t]);
    }
  };

  const toggleRoomChapter = (c: ChapterId) => {
    if (roomSelectedChapters.includes(c)) {
      if (roomSelectedChapters.length > 1) {
        setRoomSelectedChapters(roomSelectedChapters.filter((item) => item !== c));
      }
    } else {
      setRoomSelectedChapters([...roomSelectedChapters, c]);
    }
  };

  const [currentQIdx, setCurrentQIdx] = useState(0);
  const [localAnswers, setLocalAnswers] = useState<Record<string, PlayerAnswer>>({});
  const [roomTimeLeftSeconds, setRoomTimeLeftSeconds] = useState(0);

  const socketRef = useRef<WebSocket | null>(null);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const myPlayerId = useRef<string>(
    'user_' + Math.random().toString(36).substring(2, 8)
  ).current;

  const missingBackendOnPages = isStaticPagesWithoutBackend();

  const fetchPublicRooms = async () => {
    if (missingBackendOnPages) return;
    try {
      const res = await fetch(getApiUrl('/api/public-rooms'));
      const data = await res.json();
      if (data.rooms) {
        setPublicRooms(data.rooms);
      }
    } catch (e) {
      console.error('Error fetching public rooms:', e);
    }
  };

  useEffect(() => {
    if (missingBackendOnPages) return;
    fetchPublicRooms();
    const interval = setInterval(fetchPublicRooms, 5000);
    return () => clearInterval(interval);
  }, [missingBackendOnPages]);

  useEffect(() => {
    if (missingBackendOnPages) {
      setErrorMessage(
        'Đấu nhóm Realtime cần kết nối máy chủ Node. Hãy đặt biến VITE_API_BASE_URL trong GitHub Repository Variables (Settings → Secrets and variables → Actions → Variables) tới URL máy chủ Node đã triển khai.'
      );
      return;
    }
    const wsUrl = getWebSocketUrl('/ws');
    const ws = new WebSocket(wsUrl);
    socketRef.current = ws;

    ws.onopen = () => {
      const targetCode = targetRoomCodeRef.current;
      if (targetCode && !autoJoinAttemptedRef.current) {
        autoJoinAttemptedRef.current = true;
        setIsAutoJoining(true);
        const player: Player = {
          id: myPlayerId,
          name: hostDisplayName.trim() || studyData.userProfile.name,
          avatar: selectedAvatar,
          isHost: false,
          isReady: false,
          progress: 0,
          totalQuestions: 5,
          submitted: false,
          totalScore: 0,
          answers: {},
        };
        ws.send(
          JSON.stringify({
            type: 'join_room',
            payload: {
              player,
              roomCode: targetCode,
            },
          })
        );
      }
    };

    ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);

        if (msg.type === 'room_created') {
          setCurrentRoom(msg.room);
          setRecentRoomCode(msg.room.code);
          setActiveView('room_waiting');
          setIsAutoJoining(false);
          try {
            const url = new URL(window.location.href);
            url.searchParams.set('tab', 'multiplayer');
            url.searchParams.set('room', msg.room.code);
            window.history.replaceState(null, '', url.pathname + url.search);
          } catch (e) {
            console.error(e);
          }
        } else if (msg.type === 'player_joined') {
          setCurrentRoom(msg.room);
          setRecentRoomCode(msg.room.code);
          setActiveView('room_waiting');
          setIsAutoJoining(false);
          try {
            const url = new URL(window.location.href);
            url.searchParams.set('tab', 'multiplayer');
            url.searchParams.set('room', msg.room.code);
            window.history.replaceState(null, '', url.pathname + url.search);
          } catch (e) {
            console.error(e);
          }
        } else if (msg.type === 'room_updated') {
          setCurrentRoom(msg.room);
        } else if (msg.type === 'exam_started') {
          setCurrentRoom(msg.room);
          setCurrentQIdx(0);
          setLocalAnswers({});
          if (msg.room.endsAt) {
            const left = Math.max(0, Math.floor((msg.room.endsAt - Date.now()) / 1000));
            setRoomTimeLeftSeconds(left);
          } else {
            setRoomTimeLeftSeconds(0);
          }
          setActiveView('in_exam');
        } else if (msg.type === 'peer_progress_updated') {
          setCurrentRoom((prev) => {
            if (!prev) return prev;
            const updated = { ...prev.players };
            if (updated[msg.playerId]) {
              updated[msg.playerId].progress = msg.progress;
            }
            return { ...prev, players: updated };
          });
        } else if (msg.type === 'player_submitted') {
          setCurrentRoom(msg.room);
        } else if (msg.type === 'grading_started') {
          setCurrentRoom(msg.room);
          setActiveView('grading');
        } else if (msg.type === 'exam_finished') {
          setCurrentRoom(msg.room);
          setActiveView('review');
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
          });
        } else if (msg.type === 'room_restart_initiated') {
          setCurrentRoom(msg.room);
          setActiveView('room_waiting');
          setCurrentQIdx(0);
          setLocalAnswers({});
        } else if (msg.type === 'player_left') {
          setCurrentRoom(msg.room);
        } else if (msg.type === 'error') {
          setIsAutoJoining(false);
          if (targetRoomCodeRef.current) {
            setErrorMessage(`Không tìm thấy phòng với mã #${targetRoomCodeRef.current} hoặc phòng đã kết thúc.`);
            targetRoomCodeRef.current = null;
            setTargetRoomCode(null);
            if (onClearRoomCode) onClearRoomCode();
            try {
              const url = new URL(window.location.href);
              url.searchParams.delete('room');
              window.history.replaceState(null, '', url.pathname + url.search);
            } catch {}
          } else {
            setErrorMessage(msg.message || 'Đã có lỗi xảy ra');
          }
        }
      } catch (err) {
        console.error('Error in WS message:', err);
      }
    };

    return () => {
      ws.close();
    };
  }, []);

  useEffect(() => {
    if (activeView === 'in_exam') {
      if (currentRoom?.endsAt) {
        timerIntervalRef.current = setInterval(() => {
          const left = Math.max(0, Math.floor((currentRoom.endsAt! - Date.now()) / 1000));
          setRoomTimeLeftSeconds(left);
          if (left <= 0) {
            clearInterval(timerIntervalRef.current!);
            handleSubmitExam();
          }
        }, 1000);
      } else {
        timerIntervalRef.current = setInterval(() => {
          setRoomTimeLeftSeconds((prev) => prev + 1);
        }, 1000);
      }
    }

    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [activeView, currentRoom]);

  const handleCreateRoom = () => {
    if (!socketRef.current || socketRef.current.readyState !== WebSocket.OPEN) {
      setErrorMessage('Đang kết nối lại với máy chủ...');
      return;
    }

    const count = totalRoomQuestions > 0 ? totalRoomQuestions : 5;
    const hostPlayer: Player = {
      id: myPlayerId,
      name: hostDisplayName.trim() || 'Học viên DesC1&C2',
      avatar: selectedAvatar,
      isHost: true,
      isReady: true,
      progress: 0,
      totalQuestions: count,
      submitted: false,
      totalScore: 0,
      answers: {},
    };

    const config: RoomConfig = {
      roomName: `Phòng của ${hostPlayer.name}`,
      isPrivate: roomMode === 'private',
      maxPlayers: roomMaxPlayers,
      timeLimitMinutes: roomTimeLimitMinutes,
      questionCount: count,
      questionTypes: roomSelectedTypes,
      chapters: roomSelectedChapters,
      perTypeCounts: roomPerTypeCounts,
      questionSource: roomQuestionSource,
      subject: activeSubject,
    };

    socketRef.current.send(
      JSON.stringify({
        type: 'create_room',
        payload: { hostPlayer, config },
      })
    );
  };

  const handleJoinRoom = (rawCode: string) => {
    const cleanCode = extractRoomCode(rawCode);
    if (!cleanCode) {
      setErrorMessage('Vui lòng nhập mã phòng hoặc dán đường link phòng hợp lệ.');
      return;
    }

    if (!socketRef.current || socketRef.current.readyState !== WebSocket.OPEN) {
      setErrorMessage('Chưa kết nối được tới máy chủ.');
      return;
    }

    setErrorMessage('');
    const player: Player = {
      id: myPlayerId,
      name: hostDisplayName.trim() || studyData.userProfile.name,
      avatar: selectedAvatar,
      isHost: false,
      isReady: false,
      progress: 0,
      totalQuestions: 5,
      submitted: false,
      totalScore: 0,
      answers: {},
    };

    socketRef.current.send(
      JSON.stringify({
        type: 'join_room',
        payload: {
          player,
          roomCode: cleanCode,
        },
      })
    );
  };

  const handleToggleReady = () => {
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      socketRef.current.send(JSON.stringify({ type: 'toggle_ready' }));
    }
  };

  const handleStartExam = () => {
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      socketRef.current.send(JSON.stringify({ type: 'start_exam' }));
    }
  };

  const handleLeaveRoom = () => {
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      socketRef.current.send(JSON.stringify({ type: 'leave_room' }));
    }
    setCurrentRoom(null);
    setActiveView('lobby');
    setTargetRoomCode(null);
    targetRoomCodeRef.current = null;
    if (onClearRoomCode) onClearRoomCode();
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('tab', 'multiplayer');
      url.searchParams.delete('room');
      url.searchParams.delete('r');
      url.searchParams.delete('join');
      window.history.replaceState(null, '', url.pathname + url.search);
    } catch (e) {
      console.error(e);
    }
  };

  const handleCopyRoomLink = async () => {
    if (!currentRoom) return;
    const shareUrl = `${window.location.origin}${window.location.pathname}?tab=multiplayer&room=${currentRoom.code}`;

    let copied = false;
    if (navigator?.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        copied = true;
      } catch (err) {
        console.warn('Clipboard writeText failed, using fallback', err);
      }
    }

    if (!copied) {
      try {
        const textArea = document.createElement('textarea');
        textArea.value = shareUrl;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        textArea.remove();
        copied = true;
      } catch (err) {
        console.error('Fallback copy error:', err);
      }
    }

    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  const handleAnswerQuestion = (qId: string, answerData: Partial<PlayerAnswer>) => {
    const updated = {
      ...localAnswers,
      [qId]: {
        ...(localAnswers[qId] || { questionId: qId, type: currentRoom!.questions[currentQIdx].type }),
        ...answerData,
      },
    };
    setLocalAnswers(updated);

    const answeredCount = Object.keys(updated).length;
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      socketRef.current.send(
        JSON.stringify({
          type: 'update_progress',
          payload: {
            answeredCount,
            currentAnswer: updated[qId],
          },
        })
      );
    }
  };

  const handleSubmitExam = () => {
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      socketRef.current.send(
        JSON.stringify({
          type: 'submit_exam',
          payload: { answers: localAnswers },
        })
      );
    }
  };

  const handleInitiateRematch = (newCount?: number, newTime?: number) => {
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      socketRef.current.send(
        JSON.stringify({
          type: 'restart_room',
          payload: {
            newConfig: {
              ...(newCount ? { questionCount: newCount } : {}),
              ...(newTime !== undefined ? { timeLimitMinutes: newTime } : {}),
            },
          },
        })
      );
    }
    setShowRematchConfigModal(false);
  };

  const currentQ = currentRoom?.questions?.[currentQIdx];
  const isHost = currentRoom?.hostId === myPlayerId;
  const myPlayer = currentRoom?.players?.[myPlayerId];
  const allReady = currentRoom && Object.values(currentRoom.players).every((p) => p.isReady || p.isHost);
  const playersList = currentRoom ? Object.values(currentRoom.players) : [];
  const sortedLeaderboard = [...playersList].sort((a, b) => b.totalScore - a.totalScore);

  const formatTimer = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const sourceOptions = [
    { id: 'all', label: `Toàn bộ ngân hàng DesC1&C2 (${currentQuestions.length} bài tập)` },
    {
      id: 'grammar',
      label: `Grammar (${currentQuestions.filter((q) => q.sourceDataset === 'grammar').length} bài tập)`,
    },
    {
      id: 'vocabulary',
      label: `Vocabulary (${currentQuestions.filter((q) => q.sourceDataset === 'vocabulary').length} bài tập)`,
    },
    {
      id: 'review',
      label: `Reviews 1–5 (${currentQuestions.filter((q) => q.sourceDataset === 'review').length} bài tập)`,
    },
    { id: 'unattempted', label: 'Chỉ bài chưa làm' },
    { id: 'wrong', label: 'Bài cần ôn lại' },
    { id: 'bookmarked', label: 'Bài đã lưu' },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Error notification */}
        {errorMessage && (
          <div
            role="alert"
            className="px-4 py-3.5 rounded-xl bg-[var(--semantic-danger-bg)] border border-[var(--semantic-danger-border)] text-[var(--semantic-danger)] type-sm flex items-center justify-between gap-4"
          >
            <span className="font-medium">{errorMessage}</span>
            <button
              type="button"
              onClick={() => setErrorMessage('')}
              className="text-[var(--semantic-danger)] hover:opacity-75 transition-opacity"
              aria-label="Đóng thông báo"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Auto joining indicator */}
        {isAutoJoining && targetRoomCode && (
          <div className="px-4 py-3.5 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--ink-primary)] type-sm flex items-center gap-3">
            <Loader2 className="w-4 h-4 animate-spin text-[var(--accent-primary)] shrink-0" />
            <span>
              Đang kết nối vào phòng <strong className="tabular-nums">#{targetRoomCode}</strong>...
            </span>
          </div>
        )}

        {/* ================= 1. LOBBY VIEW ================= */}
        {activeView === 'lobby' && (
          <div className="space-y-6">
            {/* Direct Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 border-b border-[var(--border-hairline)]">
              <div className="space-y-1.5 max-w-[65ch]">
                <h1 className="type-page-title text-[var(--ink-primary)]">Học cùng nhóm</h1>
                <p className="type-body text-[var(--ink-muted)]">
                  Tạo phòng thi đồng bộ, chia sẻ liên kết cho bạn học và đối chiếu đáp án sau khi nộp bài.
                </p>
              </div>
              <span className="type-sm text-[var(--ink-muted)] tabular-nums shrink-0">
                Tối đa 10 người mỗi phòng
              </span>
            </div>

            {/* Single-Elevation Two-Column Workspace */}
            <div className="bg-[var(--surface-primary)] border border-[var(--border-hairline)] rounded-2xl overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-hairline)]">
                {/* Left Column: Create Room */}
                <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
                  <div className="space-y-1">
                    <h2 className="type-heading text-[var(--ink-primary)]">Tạo phòng mới</h2>
                    <p className="type-sm text-[var(--ink-muted)]">
                      Tùy chỉnh bộ câu hỏi và quy mô nhóm. Chủ phòng bắt đầu tính giờ khi mọi thành viên đã sẵn sàng.
                    </p>
                  </div>

                  {/* Display name + Max players */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2 space-y-1.5">
                      <label htmlFor="host-name" className="block type-sm font-semibold text-[var(--ink-primary)]">
                        Tên hiển thị
                      </label>
                      <input
                        id="host-name"
                        type="text"
                        value={hostDisplayName}
                        onChange={(e) => setHostDisplayName(e.target.value)}
                        placeholder="Nhập tên của bạn"
                        className="w-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] rounded-xl px-3.5 py-2.5 type-body text-[var(--ink-primary)] focus:bg-[var(--surface-primary)] focus:border-[var(--accent-primary)] transition-colors duration-150 ease-out"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <span className="block type-sm font-semibold text-[var(--ink-primary)]">
                        Số thành viên
                      </span>
                      <div className="flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--surface-subtle)] rounded-xl p-1.5">
                        <button
                          type="button"
                          onClick={() => setRoomMaxPlayers((prev) => Math.max(2, prev - 1))}
                          aria-label="Giảm số người"
                          className="w-8 h-8 rounded-lg bg-[var(--surface-primary)] border border-[var(--border-hairline)] flex items-center justify-center text-[var(--ink-primary)] hover:bg-[var(--surface-hover)] transition-colors duration-150 ease-out"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="type-body font-semibold text-[var(--ink-primary)] tabular-nums">
                          {roomMaxPlayers}
                        </span>
                        <button
                          type="button"
                          onClick={() => setRoomMaxPlayers((prev) => Math.min(10, prev + 1))}
                          aria-label="Tăng số người"
                          className="w-8 h-8 rounded-lg bg-[var(--surface-primary)] border border-[var(--border-hairline)] flex items-center justify-center text-[var(--ink-primary)] hover:bg-[var(--surface-hover)] transition-colors duration-150 ease-out"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Avatar Selector */}
                  <div className="space-y-2">
                    <span className="block type-sm font-semibold text-[var(--ink-primary)]">
                      Biểu tượng đại diện
                    </span>
                    <div className="grid grid-cols-6 gap-2">
                      {AVATAR_OPTIONS.map((emoji) => {
                        const isSelected = selectedAvatar === emoji;
                        return (
                          <button
                            key={emoji}
                            type="button"
                            onClick={() => setSelectedAvatar(emoji)}
                            aria-pressed={isSelected}
                            className={`text-2xl h-11 rounded-xl flex items-center justify-center border transition-[background-color,border-color,transform] duration-150 ease-out ${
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

                  {/* Time Limit Segmented Control */}
                  <div className="space-y-2">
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
                        const isSelected = roomTimeLimitMinutes === item.m;
                        return (
                          <button
                            key={item.m}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            onClick={() => setRoomTimeLimitMinutes(item.m)}
                            className={`py-2 px-2 rounded-lg type-sm font-semibold whitespace-nowrap tabular-nums transition-colors duration-150 ease-out ${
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

                  {/* Privacy Mode Segmented Control */}
                  <div className="space-y-2">
                    <span className="block type-sm font-semibold text-[var(--ink-primary)]">
                      Quyền truy cập phòng
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Quyền truy cập phòng"
                      className="grid grid-cols-2 p-1 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-hairline)]"
                    >
                      <button
                        type="button"
                        role="radio"
                        aria-checked={roomMode === 'private'}
                        onClick={() => setRoomMode('private')}
                        className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg type-sm font-semibold transition-colors duration-150 ease-out ${
                          roomMode === 'private'
                            ? 'bg-[var(--surface-primary)] text-[var(--ink-primary)] shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                            : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>Riêng tư</span>
                      </button>
                      <button
                        type="button"
                        role="radio"
                        aria-checked={roomMode === 'public'}
                        onClick={() => setRoomMode('public')}
                        className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg type-sm font-semibold transition-colors duration-150 ease-out ${
                          roomMode === 'public'
                            ? 'bg-[var(--surface-primary)] text-[var(--ink-primary)] shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                            : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        <Globe className="w-3.5 h-3.5" />
                        <span>Công khai</span>
                      </button>
                    </div>
                    <p className="type-sm text-[var(--ink-muted)]">
                      {roomMode === 'private'
                        ? 'Chỉ người có liên kết mời hoặc mã phòng mới tham gia được.'
                        : 'Hiển thị trong danh sách công khai để mọi học viên có thể vào thi cùng.'}
                    </p>
                  </div>

                  {/* Question Source */}
                  <div className="space-y-2 pt-5 border-t border-[var(--border-hairline)]">
                    <label
                      htmlFor="room-source-select"
                      className="block type-sm font-semibold text-[var(--ink-primary)]"
                    >
                      Nguồn câu hỏi
                    </label>
                    <select
                      id="room-source-select"
                      value={roomQuestionSource}
                      onChange={(e) => setRoomQuestionSource(e.target.value as typeof roomQuestionSource)}
                      className="w-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] rounded-xl px-3.5 py-2.5 type-body text-[var(--ink-primary)] focus:bg-[var(--surface-primary)] focus:border-[var(--accent-primary)] transition-colors duration-150 ease-out"
                    >
                      {sourceOptions.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Question Types & Counts */}
                  <div className="space-y-2.5 pt-5 border-t border-[var(--border-hairline)]">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="type-body font-semibold text-[var(--ink-primary)] font-body">
                        Dạng câu hỏi và số lượng
                      </h3>
                      <span className="type-sm text-[var(--ink-muted)] tabular-nums">
                        Tổng {totalRoomQuestions} câu
                      </span>
                    </div>

                    <div className="divide-y divide-[var(--border-hairline)]">
                      {[
                        { id: 'cloze' as QuestionType, label: 'Điền từ / Viết lại', max: 20 },
                        { id: 'multiple_choice' as QuestionType, label: 'Trắc nghiệm / Chọn từ', max: 15 },
                        { id: 'true_false' as QuestionType, label: 'Đúng / Sai (✓)', max: 7 },
                      ].map((item) => {
                        const isEnabled = roomSelectedTypes.includes(item.id);
                        const count = roomPerTypeCounts[item.id] ?? 0;
                        return (
                          <div
                            key={item.id}
                            className={`py-3 flex items-center justify-between gap-4 transition-opacity duration-150 ${
                              isEnabled ? 'opacity-100' : 'opacity-55'
                            }`}
                          >
                            <label className="flex items-center gap-3 cursor-pointer select-none">
                              <input
                                type="checkbox"
                                checked={isEnabled}
                                onChange={() => toggleRoomType(item.id)}
                                className="w-4 h-4 rounded border-[var(--border-strong)] text-[var(--accent-primary)] focus:ring-[var(--accent-primary)]"
                              />
                              <span className="type-body font-medium text-[var(--ink-primary)]">
                                {item.label}
                              </span>
                            </label>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                disabled={!isEnabled || count <= 0}
                                onClick={() =>
                                  setRoomPerTypeCounts((prev) => ({
                                    ...prev,
                                    [item.id]: Math.max(0, count - 1),
                                  }))
                                }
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
                                onChange={(e) => {
                                  const val = Math.max(0, Math.min(item.max, parseInt(e.target.value, 10) || 0));
                                  setRoomPerTypeCounts((prev) => ({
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
                                  setRoomPerTypeCounts((prev) => ({
                                    ...prev,
                                    [item.id]: Math.min(item.max, count + 1),
                                  }))
                                }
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

                  {/* Chapters */}
                  <div className="space-y-2.5 pt-5 border-t border-[var(--border-hairline)]">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="type-body font-semibold text-[var(--ink-primary)] font-body">
                        Phạm vi chương
                      </h3>
                      <span className="type-sm text-[var(--ink-muted)] tabular-nums">
                        {roomSelectedChapters.length}/{currentChapters.length} chương
                      </span>
                    </div>
                    <div className="divide-y divide-[var(--border-hairline)]">
                      {currentChapters.map((chap) => {
                        const isChecked = roomSelectedChapters.includes(chap.id);
                        const chapCount = currentQuestions.filter((q) => q.chapterId === chap.id).length;
                        return (
                          <label
                            key={chap.id}
                            className="flex items-center justify-between gap-3 py-2.5 cursor-pointer"
                          >
                            <span className="flex items-center gap-3 min-w-0">
                              <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={() => toggleRoomChapter(chap.id)}
                                className="w-4 h-4 rounded border-[var(--border-strong)] text-[var(--accent-primary)] focus:ring-[var(--accent-primary)] shrink-0"
                              />
                              <span
                                className={`type-sm truncate ${
                                  isChecked ? 'text-[var(--ink-primary)] font-medium' : 'text-[var(--ink-muted)]'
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

                  {/* Single Primary CTA */}
                  <div className="pt-4 border-t border-[var(--border-hairline)]">
                    <button
                      type="button"
                      onClick={handleCreateRoom}
                      className="w-full py-3 px-6 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white type-body font-semibold transition-colors duration-150 ease-out"
                    >
                      Tạo phòng học
                    </button>
                  </div>
                </div>

                {/* Right Column: Join Room & Public Rooms */}
                <div className="lg:col-span-5 p-6 sm:p-8 space-y-7">
                  {/* Join by Code / Link */}
                  <div className="space-y-3">
                    <h2 className="type-heading text-[var(--ink-primary)]">Tham gia phòng có sẵn</h2>
                    <div className="space-y-2.5">
                      <label htmlFor="join-link-input" className="block type-sm font-medium text-[var(--ink-muted)]">
                        Nhập mã phòng hoặc dán liên kết mời
                      </label>
                      <input
                        id="join-link-input"
                        type="text"
                        value={joinLinkInput}
                        onChange={(e) => setJoinLinkInput(e.target.value)}
                        placeholder="Ví dụ: ABCD12 hoặc đường dẫn phòng..."
                        className="w-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] rounded-xl px-3.5 py-2.5 type-body text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:bg-[var(--surface-primary)] focus:border-[var(--accent-primary)] transition-colors duration-150 ease-out"
                      />
                      <button
                        type="button"
                        onClick={() => handleJoinRoom(joinLinkInput)}
                        disabled={!joinLinkInput.trim()}
                        className="w-full py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-primary)] hover:bg-[var(--surface-subtle)] text-[var(--ink-primary)] font-semibold type-sm transition-colors duration-150 ease-out disabled:opacity-45"
                      >
                        Vào phòng
                      </button>
                    </div>
                  </div>

                  {/* Public Rooms Waiting */}
                  <div className="pt-6 border-t border-[var(--border-hairline)] space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="type-body font-semibold text-[var(--ink-primary)] font-body">
                        Phòng công khai đang mở
                      </h3>
                      <button
                        type="button"
                        onClick={fetchPublicRooms}
                        className="inline-flex items-center gap-1.5 type-sm font-medium text-[var(--accent-primary)] hover:underline"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Làm mới</span>
                      </button>
                    </div>

                    {publicRooms.length === 0 ? (
                      <p className="type-sm text-[var(--ink-muted)] py-2">
                        Hiện chưa có phòng công khai nào đang chờ. Bạn có thể tạo phòng mới ở cột bên trái.
                      </p>
                    ) : (
                      <div className="divide-y divide-[var(--border-hairline)]">
                        {publicRooms.map((r) => (
                          <div
                            key={r.id}
                            className="py-3.5 flex items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <div className="type-body font-semibold text-[var(--ink-primary)] truncate">
                                {r.name}
                              </div>
                              <div className="type-sm text-[var(--ink-muted)] tabular-nums">
                                Mã #{r.code} · {r.playerCount}/{r.maxPlayers} người
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleJoinRoom(r.code)}
                              className="px-3.5 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-primary)] hover:bg-[var(--surface-subtle)] text-[var(--ink-primary)] font-semibold type-sm transition-colors duration-150 ease-out shrink-0"
                            >
                              Vào
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Recent Room */}
                  {recentRoomCode && (
                    <div className="pt-6 border-t border-[var(--border-hairline)] space-y-2.5">
                      <h3 className="type-body font-semibold text-[var(--ink-primary)] font-body">
                        Phòng vừa tham gia
                      </h3>
                      <button
                        type="button"
                        onClick={() => handleJoinRoom(recentRoomCode)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] type-sm font-semibold text-[var(--ink-primary)] tabular-nums transition-colors duration-150 ease-out"
                      >
                        <span>Mở lại phòng #{recentRoomCode}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= 2. ROOM WAITING VIEW ================= */}
        {activeView === 'room_waiting' && currentRoom && (
          <div className="max-w-4xl mx-auto bg-[var(--surface-primary)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[var(--border-hairline)]">
              <div className="space-y-1">
                <h1 className="type-page-title text-[var(--ink-primary)]">
                  {currentRoom.config.roomName}
                </h1>
                <p className="type-sm text-[var(--ink-muted)] tabular-nums">
                  Lượt thi {currentRoom.roundNumber} · Mã phòng #{currentRoom.code} ·{' '}
                  {currentRoom.config.questionCount} câu
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyRoomLink}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-primary)] hover:bg-[var(--surface-subtle)] type-sm font-semibold text-[var(--ink-primary)] transition-colors duration-150 ease-out"
                >
                  {copiedCode ? (
                    <CheckCheck className="w-4 h-4 text-[var(--semantic-success)]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  <span>{copiedCode ? 'Đã sao chép liên kết' : 'Sao chép liên kết'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleLeaveRoom}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-[var(--semantic-danger)] hover:bg-[var(--semantic-danger-bg)] type-sm font-semibold transition-colors duration-150 ease-out"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Rời phòng</span>
                </button>
              </div>
            </div>

            {/* Players Roster */}
            <div className="space-y-3">
              <h2 className="type-body font-semibold text-[var(--ink-primary)] font-body tabular-nums">
                Thành viên trong phòng ({Object.keys(currentRoom.players).length} / {currentRoom.config.maxPlayers})
              </h2>

              <div className="divide-y divide-[var(--border-hairline)]">
                {Object.values(currentRoom.players).map((p) => {
                  const isMe = p.id === myPlayerId;
                  return (
                    <div
                      key={p.id}
                      className="py-3.5 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-2xl leading-none" aria-hidden="true">
                          {p.avatar}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="type-body font-semibold text-[var(--ink-primary)] truncate">
                              {p.name}
                            </span>
                            {p.isHost && <Crown className="w-4 h-4 text-[var(--semantic-warn)] shrink-0" />}
                          </div>
                          <span className="type-sm text-[var(--ink-muted)]">
                            {isMe ? 'Bạn' : 'Thành viên'}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`type-sm font-semibold shrink-0 ${
                          p.isReady || p.isHost
                            ? 'text-[var(--semantic-success)]'
                            : 'text-[var(--ink-muted)]'
                        }`}
                      >
                        {p.isHost ? 'Chủ phòng' : p.isReady ? 'Đã sẵn sàng' : 'Chờ sẵn sàng'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-5 border-t border-[var(--border-hairline)] flex justify-end">
              {!isHost ? (
                <button
                  type="button"
                  onClick={handleToggleReady}
                  className={`px-6 py-2.5 rounded-xl font-semibold type-body transition-colors duration-150 ease-out ${
                    myPlayer?.isReady
                      ? 'bg-[var(--surface-subtle)] text-[var(--ink-primary)] hover:bg-[var(--surface-hover)]'
                      : 'bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white'
                  }`}
                >
                  {myPlayer?.isReady ? 'Hủy trạng thái sẵn sàng' : 'Sẵn sàng thi đấu'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleStartExam}
                  disabled={!allReady}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] disabled:opacity-45 text-white font-semibold type-body transition-colors duration-150 ease-out"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Bắt đầu bài thi cả phòng</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* ================= 3. IN EXAM (SYNCHRONIZED) ================= */}
        {activeView === 'in_exam' && currentRoom && currentQ && (
          <div className="max-w-4xl mx-auto space-y-5">
            {/* Synchronized Header + Live Peer Progress */}
            <div className="bg-[var(--surface-primary)] border border-[var(--border-hairline)] rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="type-sm text-[var(--ink-muted)] tabular-nums">
                  <strong className="text-[var(--ink-primary)] font-semibold">
                    Câu {currentQIdx + 1} / {currentRoom.questions.length}
                  </strong>
                  {currentQ.lawReference ? ` · ${currentQ.lawReference}` : ''}
                </div>

                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--surface-subtle)] font-semibold type-sm text-[var(--ink-primary)] tabular-nums">
                    <Clock className="w-4 h-4 text-[var(--accent-primary)]" />
                    <span>{formatTimer(roomTimeLeftSeconds)}</span>
                    {!currentRoom.endsAt && (
                      <span className="text-[var(--ink-muted)] font-normal ml-1">Không giới hạn</span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={handleSubmitExam}
                    className="px-4 py-2 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white font-semibold type-sm transition-colors duration-150 ease-out"
                  >
                    Nộp bài
                  </button>
                </div>
              </div>

              {/* Peer Progress Strip */}
              <div className="pt-4 border-t border-[var(--border-hairline)] space-y-2.5">
                <div className="type-sm font-medium text-[var(--ink-muted)]">
                  Tiến độ thành viên trong phòng
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {Object.values(currentRoom.players).map((p) => {
                    const pct = Math.round((p.progress / (currentRoom.questions.length || 1)) * 100);
                    const isMe = p.id === myPlayerId;
                    return (
                      <div key={p.id} className="space-y-1.5">
                        <div className="flex justify-between items-center gap-2 type-sm">
                          <span className="font-medium text-[var(--ink-primary)] truncate">
                            {p.avatar} {p.name} {isMe ? '(Bạn)' : ''}
                          </span>
                          <span className="font-semibold text-[var(--accent-primary)] tabular-nums shrink-0">
                            {p.submitted ? 'Đã nộp' : `${p.progress}/${currentRoom.questions.length}`}
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-[var(--surface-subtle)] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[var(--accent-primary)] transition-[width] duration-300 ease-out"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Active Question Workspace */}
            <div className="bg-[var(--surface-primary)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-9 space-y-6">
              <h2 className="type-heading text-[var(--ink-primary)] whitespace-pre-line">
                {stripQuestionNumberPrefix(currentQ.title)}
              </h2>

              {currentQ.content && !isContentDuplicatedInTitle(currentQ.title, currentQ.content) && (
                <p className="type-body text-[var(--ink-secondary)] max-w-[65ch]">{currentQ.content}</p>
              )}

              {currentQ.type !== 'essay' && (
                <ExerciseBody
                  question={currentQ}
                  clozeInputs={localAnswers[currentQ.id]?.clozeAnswers || {}}
                  onChangeCloze={(blankId, val) => {
                    const prev = localAnswers[currentQ.id]?.clozeAnswers || {};
                    handleAnswerQuestion(currentQ.id, {
                      clozeAnswers: { ...prev, [blankId]: val },
                    });
                  }}
                  subOptionAnswers={localAnswers[currentQ.id]?.subOptionAnswers || {}}
                  onSelectSubOption={(itemId, optIdx) => {
                    const prev = localAnswers[currentQ.id]?.subOptionAnswers || {};
                    handleAnswerQuestion(currentQ.id, {
                      subOptionAnswers: { ...prev, [itemId]: optIdx },
                    });
                  }}
                  subBoolAnswers={localAnswers[currentQ.id]?.subBoolAnswers || {}}
                  onSelectSubBool={(itemId, val) => {
                    const prev = localAnswers[currentQ.id]?.subBoolAnswers || {};
                    handleAnswerQuestion(currentQ.id, {
                      subBoolAnswers: { ...prev, [itemId]: val },
                    });
                  }}
                />
              )}

              {/* ESSAY */}
              {currentQ.type === 'essay' && (
                <textarea
                  rows={8}
                  value={localAnswers[currentQ.id]?.essayText || ''}
                  onChange={(e) => handleAnswerQuestion(currentQ.id, { essayText: e.target.value })}
                  placeholder="Nhập bài phân tích tự luận của bạn..."
                  className="w-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] rounded-xl p-4 type-body text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:bg-[var(--surface-primary)] focus:border-[var(--accent-primary)] transition-colors duration-150 ease-out"
                />
              )}

              {/* Navigation */}
              <div className="flex items-center justify-between pt-5 border-t border-[var(--border-hairline)]">
                <button
                  type="button"
                  onClick={() => setCurrentQIdx((prev) => Math.max(0, prev - 1))}
                  disabled={currentQIdx === 0}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-primary)] hover:bg-[var(--surface-subtle)] type-sm font-semibold text-[var(--ink-primary)] disabled:opacity-40 transition-colors duration-150 ease-out"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Câu trước</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setCurrentQIdx((prev) => Math.min(currentRoom.questions.length - 1, prev + 1))
                  }
                  disabled={currentQIdx === currentRoom.questions.length - 1}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-primary)] hover:bg-[var(--surface-subtle)] type-sm font-semibold text-[var(--ink-primary)] disabled:opacity-40 transition-colors duration-150 ease-out"
                >
                  <span>Câu sau</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= 4. GRADING VIEW ================= */}
        {activeView === 'grading' && (
          <div className="max-w-md mx-auto bg-[var(--surface-primary)] border border-[var(--border-hairline)] rounded-2xl p-10 text-center space-y-3">
            <Loader2 className="w-7 h-7 text-[var(--accent-primary)] animate-spin mx-auto" />
            <h2 className="type-heading text-[var(--ink-primary)]">Đang chấm bài tự luận</h2>
            <p className="type-sm text-[var(--ink-muted)]">
              Hệ thống đang thẩm định căn cứ pháp lý và chuẩn bị bảng đối chiếu cho cả phòng.
            </p>
          </div>
        )}

        {/* ================= 5. REVIEW & REMATCH VIEW ================= */}
        {activeView === 'review' && currentRoom && (
          <div className="space-y-6">
            {/* Summary Header */}
            <div className="bg-[var(--surface-primary)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[var(--border-hairline)]">
                <div className="space-y-1">
                  <h1 className="type-page-title text-[var(--ink-primary)]">
                    Bảng xếp hạng và đối chiếu chéo
                  </h1>
                  <p className="type-sm text-[var(--ink-muted)] tabular-nums">
                    Lượt thi {currentRoom.roundNumber} · Phòng #{currentRoom.code}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {isHost ? (
                    <>
                      <button
                        type="button"
                        onClick={() => handleInitiateRematch()}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white font-semibold type-sm transition-colors duration-150 ease-out"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>Thi tiếp lượt mới</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowRematchConfigModal(true)}
                        className="w-10 h-10 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-primary)] hover:bg-[var(--surface-subtle)] text-[var(--ink-primary)] flex items-center justify-center transition-colors duration-150 ease-out"
                        title="Đổi cấu hình lượt mới"
                        aria-label="Đổi cấu hình lượt mới"
                      >
                        <SlidersHorizontal className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <span className="type-sm text-[var(--ink-muted)]">
                      Chờ chủ phòng mở lượt mới
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={handleLeaveRoom}
                    className="px-4 py-2.5 rounded-xl type-sm font-semibold text-[var(--semantic-danger)] hover:bg-[var(--semantic-danger-bg)] transition-colors duration-150 ease-out"
                  >
                    Rời phòng
                  </button>
                </div>
              </div>

              {/* Leaderboard Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-hairline)]">
                {sortedLeaderboard.map((p, idx) => (
                  <div key={p.id} className="px-4 py-3 first:pl-0 text-left space-y-1">
                    <div className="type-sm text-[var(--ink-muted)] tabular-nums">
                      Hạng {idx + 1}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xl leading-none" aria-hidden="true">
                        {p.avatar}
                      </span>
                      <span className="type-body font-semibold text-[var(--ink-primary)] truncate">
                        {p.name}
                      </span>
                    </div>
                    <div className="type-heading text-[var(--accent-primary)] tabular-nums">
                      {p.totalScore} điểm
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cross-Comparison Table */}
            <div className="bg-[var(--surface-primary)] border border-[var(--border-hairline)] rounded-2xl overflow-hidden">
              <div className="p-6 border-b border-[var(--border-hairline)]">
                <h2 className="type-heading text-[var(--ink-primary)]">Đối chiếu từng câu hỏi</h2>
              </div>

              <div className="divide-y divide-[var(--border-hairline)]">
                {currentRoom.questions.map((q, qIndex) => {
                  const myAns = myPlayer?.answers?.[q.id];
                  return (
                    <div key={q.id} className="p-6 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                        <h3 className="type-body font-semibold text-[var(--ink-primary)] font-body whitespace-pre-line">
                          Câu {qIndex + 1}. {stripQuestionNumberPrefix(q.title)}
                        </h3>
                        <span className="type-sm text-[var(--ink-muted)] shrink-0">
                          {q.lawReference}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-3 border-t border-[var(--border-hairline)]/70">
                        {/* Standard Answer */}
                        <div className="space-y-1.5">
                          <div className="type-sm font-semibold text-[var(--ink-muted)]">
                            Answer Key
                          </div>
                          <p className="type-sm text-[var(--ink-secondary)]">{q.explanation}</p>
                          <p className="type-sm text-[var(--semantic-success)] font-medium">
                            {q.legalGround}
                          </p>
                        </div>

                        {/* My Answer */}
                        <div className="space-y-1.5">
                          <div className="type-sm font-semibold text-[var(--accent-primary)]">
                            Bài làm của bạn ({myPlayer?.name})
                          </div>
                          {myAns?.score !== undefined && (
                            <p className="type-sm font-semibold text-[var(--ink-primary)] tabular-nums">
                              Điểm bài này: {myAns.score} / 1.0
                            </p>
                          )}
                          {q.type === 'multiple_choice' && q.mcqItems && (
                            <div className="type-sm text-[var(--ink-secondary)] space-y-0.5 max-h-40 overflow-y-auto">
                              {q.mcqItems.map((item) => {
                                const chosen = myAns?.subOptionAnswers?.[item.id];
                                return (
                                  <div key={item.id}>
                                    {item.id}. {chosen !== undefined ? item.options[chosen] : '(trống)'}
                                  </div>
                                );
                              })}
                            </div>
                          )}
                          {q.type === 'true_false' && q.tfItems && (
                            <div className="type-sm text-[var(--ink-secondary)] space-y-0.5 max-h-40 overflow-y-auto">
                              {q.tfItems.map((item) => {
                                const chosen = myAns?.subBoolAnswers?.[item.id];
                                return (
                                  <div key={item.id}>
                                    {item.id}. {chosen === undefined ? '(trống)' : chosen ? 'Đúng (✓)' : 'Sai (✗)'}
                                  </div>
                                );
                              })}
                            </div>
                          )}
                          {q.type === 'cloze' && (
                            <div className="type-sm text-[var(--ink-secondary)] space-y-0.5 max-h-40 overflow-y-auto">
                              {q.clozeBlanks?.map((b) => (
                                <div key={b.id}>
                                  {b.itemLabel || b.id}: {myAns?.clozeAnswers?.[b.id] || '(trống)'}
                                </div>
                              ))}
                            </div>
                          )}
                          {q.type === 'essay' && (
                            <div className="space-y-2">
                              <p className="type-sm text-[var(--ink-primary)] whitespace-pre-line">
                                {myAns?.essayText || '(Chưa làm)'}
                              </p>
                              {myAns?.geminiReview && (
                                <p className="type-sm text-[var(--semantic-warn)] font-medium tabular-nums">
                                  Điểm đánh giá: {myAns.geminiReview.score}/10 · {myAns.geminiReview.feedback}
                                </p>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Peers */}
                        <div className="space-y-2">
                          <div className="type-sm font-semibold text-[var(--ink-muted)]">
                            Bạn cùng phòng
                          </div>
                          {playersList.filter((p) => p.id !== myPlayerId).length === 0 ? (
                            <p className="type-sm text-[var(--ink-muted)]">Chưa có thí sinh khác.</p>
                          ) : (
                            <div className="space-y-2">
                              {playersList
                                .filter((p) => p.id !== myPlayerId)
                                .map((peer) => {
                                  const peerAns = peer.answers?.[q.id];
                                  return (
                                    <div key={peer.id} className="type-sm space-y-0.5">
                                      <div className="flex justify-between font-semibold text-[var(--ink-primary)] tabular-nums">
                                        <span>
                                          {peer.avatar} {peer.name}
                                        </span>
                                        <span>
                                          {peerAns?.score !== undefined ? `${peerAns.score}đ` : ''}
                                        </span>
                                      </div>
                                      {q.type === 'essay' && peerAns?.essayText && (
                                        <p className="text-[var(--ink-muted)] line-clamp-2">
                                          "{peerAns.essayText}"
                                        </p>
                                      )}
                                    </div>
                                  );
                                })}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Rematch Config Modal */}
        {showRematchConfigModal &&
          currentRoom &&
          (typeof document !== 'undefined' ? createPortal : (node: React.ReactNode) => node)(
            <div
              className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/35 backdrop-blur-xs p-4 overscroll-contain"
              onClick={() => setShowRematchConfigModal(false)}
            >
              <div
                role="dialog"
                aria-modal="true"
                className="bg-[var(--surface-primary)] rounded-2xl max-w-sm w-full p-6 space-y-5 shadow-[0_20px_48px_rgba(15,23,42,0.16)] border border-[var(--border-hairline)]"
                onClick={(e) => e.stopPropagation()}
              >
                <h3 className="type-heading text-[var(--ink-primary)]">Cấu hình lượt thi mới</h3>
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label htmlFor="rematch-count" className="block type-sm font-semibold text-[var(--ink-primary)]">
                      Số câu hỏi
                    </label>
                    <select
                      defaultValue={currentRoom.config.questionCount}
                      id="rematch-count"
                      className="w-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] rounded-xl px-3.5 py-2.5 type-body text-[var(--ink-primary)]"
                    >
                      <option value={5}>5 câu</option>
                      <option value={10}>10 câu</option>
                      <option value={15}>15 câu</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="rematch-time" className="block type-sm font-semibold text-[var(--ink-primary)]">
                      Thời gian làm bài
                    </label>
                    <select
                      defaultValue={currentRoom.config.timeLimitMinutes || 15}
                      id="rematch-time"
                      className="w-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] rounded-xl px-3.5 py-2.5 type-body text-[var(--ink-primary)]"
                    >
                      <option value={15}>15 phút</option>
                      <option value={30}>30 phút</option>
                      <option value={60}>60 phút</option>
                      <option value={0}>Không giới hạn</option>
                    </select>
                  </div>
                </div>
                <div className="flex justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowRematchConfigModal(false)}
                    className="px-4 py-2 rounded-xl type-sm font-medium text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)] transition-colors duration-150 ease-out"
                  >
                    Hủy
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const elCount = document.getElementById('rematch-count') as HTMLSelectElement;
                      const elTime = document.getElementById('rematch-time') as HTMLSelectElement;
                      handleInitiateRematch(
                        parseInt(elCount?.value || '5', 10),
                        parseInt(elTime?.value || '15', 10)
                      );
                    }}
                    className="px-5 py-2 rounded-xl type-sm font-semibold bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white transition-colors duration-150 ease-out"
                  >
                    Xác nhận tái đấu
                  </button>
                </div>
              </div>
            </div>,
            document.body
          )}
      </div>
    </div>
  );
};
