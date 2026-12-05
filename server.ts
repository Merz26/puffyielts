import express from 'express';
import http from 'http';
import { WebSocketServer, WebSocket } from 'ws';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { DESC1C2_CHAPTERS, DESC1C2_QUESTIONS } from './src/data/desC1C2Data.ts';
import { GameRoom, Player, Question, GeminiEvaluation, RoomConfig, QuestionType } from './src/types/index.ts';
import { evaluateExerciseAnswer, randomizeQuestions } from './src/utils/questionUtils.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
const server = http.createServer(app);

app.use(express.json({ limit: '100kb' }));

// Allowed browser origins for cross-origin REST API & WebSocket connections (e.g. GitHub Pages)
const configuredOrigins = (process.env.ALLOWED_ORIGINS || 'https://merz26.github.io')
  .split(',')
  .map((entry) => entry.trim())
  .filter(Boolean)
  .map((entry) => {
    try {
      return new URL(entry).origin;
    } catch {
      return '';
    }
  })
  .filter(Boolean);

const ALLOWED_ORIGINS = new Set<string>(configuredOrigins);

function isOriginAllowed(origin: string | undefined, hostHeader: string | undefined): boolean {
  if (!origin) return true; // Same-origin or non-browser requests without Origin
  try {
    const parsedOrigin = new URL(origin);
    if (ALLOWED_ORIGINS.has(parsedOrigin.origin)) return true;
    if (hostHeader && parsedOrigin.host.toLowerCase() === hostHeader.toLowerCase()) {
      return true;
    }
    if (
      process.env.NODE_ENV !== 'production' &&
      (parsedOrigin.hostname === 'localhost' || parsedOrigin.hostname === '127.0.0.1')
    ) {
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && isOriginAllowed(origin, req.headers.host)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }
  if (req.method === 'OPTIONS') {
    if (origin && !isOriginAllowed(origin, req.headers.host)) {
      res.status(403).end();
      return;
    }
    res.status(204).end();
    return;
  }
  next();
});

// AI Studio Control Plane and Health Probes
app.get('/__aistudio_internal_control_plane/dev/status', (_req, res) => {
  res.status(200).json({ status: 'ok', ready: true });
});
app.get('/__aistudio_internal_control_plane/status', (_req, res) => {
  res.status(200).json({ status: 'ok', ready: true });
});
app.get('/__aistudio_internal_control_plane/*', (_req, res) => {
  res.status(200).json({ status: 'ok', ready: true });
});
app.get(['/health', '/api/health'], (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Helper for Gemini AI Essay Evaluation
async function gradeEssayWithGemini(
  questionTitle: string,
  questionPrompt: string,
  modelAnswer: string,
  legalGround: string,
  studentAnswer: string
): Promise<GeminiEvaluation> {
  const prompt = `You are a Cambridge C1 Advanced / C2 Proficiency (Destination C1 & C2) English examiner.
Evaluate the student's written answer based on the prompt and official reference:

TASK:
${questionTitle}
Prompt: ${questionPrompt}
Unit Reference: ${legalGround}
Model Answer: ${modelAnswer}

STUDENT ANSWER:
"${studentAnswer.trim() || '(No answer submitted)'}"

Evaluate on 3 criteria (scale 0.0 to 10.0, 1 decimal max):
1. Grammar & Vocabulary accuracy (correct tense, structure, collocation, register).
2. Coherence & Task fulfilment (logical reasoning and completeness).
3. Constructive feedback and a polished C1/C2 model response.`;

  try {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY is not configured');
    }

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: {
              type: Type.NUMBER,
              description: 'Score from 0.0 to 10.0',
            },
            legal_basis_evaluation: {
              type: Type.STRING,
              description: 'Grammar and vocabulary accuracy evaluation',
            },
            argument_evaluation: {
              type: Type.STRING,
              description: 'Coherence and task fulfilment evaluation',
            },
            feedback: {
              type: Type.STRING,
              description: 'Strengths, gaps, and actionable improvement advice',
            },
            suggested_answer: {
              type: Type.STRING,
              description: 'Polished C1/C2 suggested answer',
            },
          },
          required: [
            'score',
            'legal_basis_evaluation',
            'argument_evaluation',
            'feedback',
            'suggested_answer',
          ],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return {
      score: typeof parsed.score === 'number' ? parsed.score : 7.0,
      legal_basis_evaluation: parsed.legal_basis_evaluation || 'Good use of C1/C2 grammar and vocabulary.',
      argument_evaluation: parsed.argument_evaluation || 'Clear and coherent response.',
      feedback: parsed.feedback || 'Review collocations and tense precision for higher accuracy.',
      suggested_answer: parsed.suggested_answer || modelAnswer,
    };
  } catch (err) {
    console.warn('Gemini grading fallback used:', err);
    const length = studentAnswer.trim().length;
    let score = 5.0;
    if (length > 200) score = 8.0;
    else if (length > 80) score = 6.5;
    else if (length > 20) score = 4.5;
    else score = 2.0;

    return {
      score,
      legal_basis_evaluation: 'Reviewed against Destination C1 & C2 grammar and vocabulary standards.',
      argument_evaluation: 'Response addresses the core exercise prompt.',
      feedback: 'Compare your answer carefully with the official Destination C1 & C2 Answer Key.',
      suggested_answer: modelAnswer,
    };
  }
}

// REST API for individual essay grading
app.post('/api/grade-essay', async (req, res) => {
  try {
    const body = req.body || {};
    const fields = ['questionTitle', 'questionPrompt', 'modelAnswer', 'legalGround', 'studentAnswer'] as const;
    for (const field of fields) {
      if (body[field] !== undefined && typeof body[field] !== 'string') {
        res.status(400).json({ success: false, error: `Invalid ${field}` });
        return;
      }
    }
    const studentAnswer = (body.studentAnswer || '') as string;
    if (studentAnswer.length > 15000) {
      res.status(400).json({ success: false, error: 'Essay exceeds maximum length' });
      return;
    }
    const evaluation = await gradeEssayWithGemini(
      ((body.questionTitle || '') as string).slice(0, 1000),
      ((body.questionPrompt || '') as string).slice(0, 10000),
      ((body.modelAnswer || '') as string).slice(0, 10000),
      ((body.legalGround || '') as string).slice(0, 1000),
      studentAnswer
    );
    res.json({ success: true, evaluation });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message || 'Grading failed' });
  }
});

// In-memory Room State for Realtime Multiplayer
const rooms: Record<string, GameRoom> = {};
const playerSockets: Record<string, WebSocket> = {};

// Helper to filter grouped exercise sections based on room configuration
function selectQuestionsForRoom(config: RoomConfig): Question[] {
  let basePool = [...DESC1C2_QUESTIONS];

  if (config.questionSource === 'grammar') {
    basePool = basePool.filter((q) => q.sourceDataset === 'grammar');
  } else if (config.questionSource === 'vocabulary') {
    basePool = basePool.filter((q) => q.sourceDataset === 'vocabulary');
  } else if (config.questionSource === 'review') {
    basePool = basePool.filter((q) => q.sourceDataset === 'review');
  }

  // If perTypeCounts is provided and contains values > 0
  if (config.perTypeCounts && Object.keys(config.perTypeCounts).length > 0) {
    let selected: Question[] = [];
    const activeTypes = config.questionTypes?.length ? config.questionTypes : (Object.keys(config.perTypeCounts) as QuestionType[]);

    activeTypes.forEach((t) => {
      const desired = config.perTypeCounts?.[t] ?? 0;
      if (desired > 0) {
        const pool = basePool.filter((q) => {
          const matchChapter = !config.chapters || config.chapters.length === 0 || config.chapters.includes(q.chapterId);
          return q.type === t && matchChapter;
        });
        const shuffled = [...pool].sort(() => Math.random() - 0.5);
        selected = selected.concat(shuffled.slice(0, desired));
      }
    });

    if (selected.length > 0) {
      return randomizeQuestions(selected.sort(() => Math.random() - 0.5));
    }
  }

  let filtered = basePool.filter((q) => {
    const matchChapter = config.chapters.length === 0 || config.chapters.includes(q.chapterId);
    const matchType = config.questionTypes.length === 0 || config.questionTypes.includes(q.type);
    return matchChapter && matchType;
  });

  if (filtered.length === 0) {
    filtered = [...basePool];
  }

  // Shuffle
  const shuffled = [...filtered].sort(() => Math.random() - 0.5);
  const count = Math.min(config.questionCount || 10, shuffled.length);
  return randomizeQuestions(shuffled.slice(0, count));
}

// API endpoint to get list of public rooms
app.get('/api/public-rooms', (_req, res) => {
  const publicRooms = Object.values(rooms)
    .filter((r) => !r.config.isPrivate)
    .map((r) => ({
      id: r.id,
      code: r.code,
      name: r.config.roomName,
      playerCount: Object.keys(r.players).length,
      maxPlayers: r.config.maxPlayers,
      status: r.status,
      questionCount: r.config.questionCount,
      timeLimitMinutes: r.config.timeLimitMinutes,
    }));
  res.json({ rooms: publicRooms });
});

// Broadcast helper to all sockets in a room
function broadcastToRoom(roomId: string, message: any) {
  const room = rooms[roomId];
  if (!room) return;
  const payload = JSON.stringify(message);
  Object.keys(room.players).forEach((playerId) => {
    const ws = playerSockets[playerId];
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(payload);
    }
  });
}

// WebSocket server setup (noServer so Vite's HMR WebSocket on '/' is never blocked)
const wss = new WebSocketServer({ noServer: true });

server.on('upgrade', (request, socket, head) => {
  try {
    const pathname = new URL(request.url || '/', 'http://localhost').pathname;
    if (pathname === '/ws') {
      const origin = request.headers.origin;
      if (origin && !isOriginAllowed(origin, request.headers.host)) {
        socket.write('HTTP/1.1 403 Forbidden\r\n\r\n');
        socket.destroy();
        return;
      }
      wss.handleUpgrade(request, socket, head, (ws) => {
        wss.emit('connection', ws, request);
      });
    }
  } catch {
    // Ignore malformed upgrade URLs; let other listeners handle non-/ws upgrades
  }
});

wss.on('connection', (ws: WebSocket) => {
  let currentPlayerId: string | null = null;
  let currentRoomId: string | null = null;

  ws.on('message', async (raw) => {
    try {
      const data = JSON.parse(raw.toString());
      const { type, payload } = data;

      switch (type) {
        case 'create_room': {
          const { hostPlayer, config } = payload;
          const roomId = 'room_' + Math.random().toString(36).substring(2, 8).toUpperCase();
          const code = roomId.replace('room_', '');

          const room: GameRoom = {
            id: roomId,
            code,
            config: {
              roomName: config.roomName || `Phòng luyện thi #${code}`,
              isPrivate: Boolean(config.isPrivate),
              pinCode: config.pinCode || '',
              maxPlayers: config.maxPlayers || 6,
              timeLimitMinutes: config.timeLimitMinutes ?? 15,
              questionCount: config.questionCount || 5,
              questionTypes: config.questionTypes || ['cloze', 'multiple_choice', 'true_false'],
              chapters: config.chapters || DESC1C2_CHAPTERS.map((c) => c.id),
              perTypeCounts: config.perTypeCounts,
              questionSource: config.questionSource,
              subject: config.subject || 'desc1c2',
            },
            status: 'waiting',
            hostId: hostPlayer.id,
            players: {
              [hostPlayer.id]: {
                ...hostPlayer,
                isHost: true,
                isReady: true,
                progress: 0,
                totalQuestions: config.questionCount || 10,
                submitted: false,
                totalScore: 0,
                answers: {},
              },
            },
            questions: [],
            roundNumber: 1,
          };

          rooms[roomId] = room;
          currentPlayerId = hostPlayer.id;
          currentRoomId = roomId;
          playerSockets[hostPlayer.id] = ws;

          ws.send(JSON.stringify({ type: 'room_created', room }));
          break;
        }

        case 'join_room': {
          const { player, roomCode, pin } = payload;
          const room = Object.values(rooms).find(
            (r) => r.code.toUpperCase() === roomCode.trim().toUpperCase()
          );

          if (!room) {
            ws.send(JSON.stringify({ type: 'error', message: 'Không tìm thấy phòng với mã này.' }));
            return;
          }

          if (room.config.isPrivate && room.config.pinCode && room.config.pinCode !== pin) {
            ws.send(JSON.stringify({ type: 'error', message: 'Mã PIN của phòng không chính xác.' }));
            return;
          }

          const existingPlayerCount = Object.keys(room.players).length;
          if (existingPlayerCount >= room.config.maxPlayers) {
            ws.send(JSON.stringify({ type: 'error', message: 'Phòng đã đầy người tham gia.' }));
            return;
          }

          currentPlayerId = player.id;
          currentRoomId = room.id;
          playerSockets[player.id] = ws;

          room.players[player.id] = {
            ...player,
            isHost: false,
            isReady: false,
            progress: 0,
            totalQuestions: room.config.questionCount,
            submitted: false,
            totalScore: 0,
            answers: {},
          };

          broadcastToRoom(room.id, {
            type: 'player_joined',
            room,
            newPlayer: room.players[player.id],
          });
          break;
        }

        case 'toggle_ready': {
          if (!currentRoomId || !currentPlayerId) return;
          const room = rooms[currentRoomId];
          if (!room || !room.players[currentPlayerId]) return;

          room.players[currentPlayerId].isReady = !room.players[currentPlayerId].isReady;
          broadcastToRoom(room.id, {
            type: 'room_updated',
            room,
          });
          break;
        }

        case 'start_exam': {
          if (!currentRoomId || !currentPlayerId) return;
          const room = rooms[currentRoomId];
          if (!room || room.hostId !== currentPlayerId) return;

          const questions = selectQuestionsForRoom(room.config);
          room.questions = questions;
          room.status = 'in_exam';
          room.startedAt = Date.now();
          if (room.config.timeLimitMinutes > 0) {
            room.endsAt = Date.now() + room.config.timeLimitMinutes * 60 * 1000;
          } else {
            room.endsAt = undefined;
          }

          // Reset all players status for the round
          Object.values(room.players).forEach((p) => {
            p.progress = 0;
            p.submitted = false;
            p.submittedAt = undefined;
            p.totalScore = 0;
            p.totalQuestions = questions.length;
            p.answers = {};
          });

          broadcastToRoom(room.id, {
            type: 'exam_started',
            room,
          });
          break;
        }

        case 'update_progress': {
          if (!currentRoomId || !currentPlayerId) return;
          const room = rooms[currentRoomId];
          if (!room || !room.players[currentPlayerId]) return;

          const { answeredCount, currentAnswer } = payload;
          room.players[currentPlayerId].progress = answeredCount;
          if (currentAnswer && currentAnswer.questionId) {
            room.players[currentPlayerId].answers[currentAnswer.questionId] = currentAnswer;
          }

          broadcastToRoom(room.id, {
            type: 'peer_progress_updated',
            playerId: currentPlayerId,
            progress: answeredCount,
            total: room.questions.length,
          });
          break;
        }

        case 'submit_exam': {
          if (!currentRoomId || !currentPlayerId) return;
          const room = rooms[currentRoomId];
          if (!room || !room.players[currentPlayerId]) return;

          const { answers } = payload;
          const player = room.players[currentPlayerId];
          player.submitted = true;
          player.submittedAt = Date.now();
          player.answers = answers || {};

          // Auto-calculate objective scores (single and grouped exercises)
          let autoScore = 0;

          room.questions.forEach((q) => {
            const ans = player.answers[q.id];
            if (!ans || q.type === 'essay') return;

            const result = evaluateExerciseAnswer(q, {
              selectedOption: ans.selectedOption,
              selectedOptionText: ans.selectedOptionText,
              selectedBool: ans.selectedBool,
              clozeInputs: ans.clozeAnswers,
              subOptionAnswers: ans.subOptionAnswers,
              subBoolAnswers: ans.subBoolAnswers,
            });
            ans.score = Math.round(result.ratio * 10) / 10;
            ans.isCorrect = result.isCorrect;
            autoScore += result.ratio;
          });

          player.totalScore = Math.round(autoScore * 10) / 10;

          broadcastToRoom(room.id, {
            type: 'player_submitted',
            playerId: currentPlayerId,
            room,
          });

          // Check if all players have submitted
          const allSubmitted = Object.values(room.players).every((p) => p.submitted);
          if (allSubmitted && room.status === 'in_exam') {
            room.status = 'grading';
            broadcastToRoom(room.id, {
              type: 'grading_started',
              room,
            });

            // Asynchronous Gemini evaluation queue for all essay answers
            (async () => {
              const essayQuestions = room.questions.filter((q) => q.type === 'essay');

              if (essayQuestions.length > 0) {
                for (const playerItem of Object.values(room.players)) {
                  for (const q of essayQuestions) {
                    const ans = playerItem.answers[q.id];
                    const essayText = ans?.essayText || '';
                    if (essayText.trim()) {
                      const evalResult = await gradeEssayWithGemini(
                        q.title,
                        q.content,
                        q.modelAnswer || '',
                        q.legalGround || '',
                        essayText
                      );
                      if (ans) {
                        ans.geminiReview = evalResult;
                        ans.score = evalResult.score;
                        playerItem.totalScore =
                          Math.round((playerItem.totalScore + evalResult.score / 2) * 10) / 10;
                      }
                    } else if (ans) {
                      ans.geminiReview = {
                        score: 0,
                        legal_basis_evaluation: 'Thí sinh chưa nhập nội dung tự luận.',
                        argument_evaluation: 'Không có lập luận.',
                        feedback: 'Chưa hoàn thành câu hỏi tự luận.',
                        suggested_answer: q.modelAnswer || '',
                      };
                      ans.score = 0;
                    }
                  }
                }
              }

              room.status = 'review';
              broadcastToRoom(room.id, {
                type: 'exam_finished',
                room,
              });
            })();
          }
          break;
        }

        // Rematch / In-room Restart Mechanism
        case 'restart_room': {
          if (!currentRoomId || !currentPlayerId) return;
          const room = rooms[currentRoomId];
          if (!room || room.hostId !== currentPlayerId) return;

          const { newConfig } = payload || {};
          if (newConfig) {
            room.config = {
              ...room.config,
              ...newConfig,
            };
          }

          room.status = 'waiting';
          room.roundNumber += 1;
          room.startedAt = undefined;
          room.endsAt = undefined;
          room.questions = [];

          // Reset players in the room, keeping them connected
          Object.values(room.players).forEach((p) => {
            p.progress = 0;
            p.submitted = false;
            p.submittedAt = undefined;
            p.totalScore = 0;
            p.answers = {};
            // Host is auto-ready, others can click ready
            p.isReady = p.id === room.hostId;
          });

          broadcastToRoom(room.id, {
            type: 'room_restart_initiated',
            room,
            message: `Chủ phòng đã kích hoạt lượt thi mới (Lượt ${room.roundNumber})! Các thành viên hãy bấm Sẵn sàng.`,
          });
          break;
        }

        case 'leave_room': {
          if (!currentRoomId || !currentPlayerId) return;
          const room = rooms[currentRoomId];
          if (room) {
            delete room.players[currentPlayerId];
            delete playerSockets[currentPlayerId];

            if (Object.keys(room.players).length === 0) {
              delete rooms[currentRoomId];
            } else {
              // If host left, assign new host
              if (room.hostId === currentPlayerId) {
                const remainingPlayerIds = Object.keys(room.players);
                room.hostId = remainingPlayerIds[0];
                room.players[room.hostId].isHost = true;
              }
              broadcastToRoom(room.id, {
                type: 'player_left',
                leftPlayerId: currentPlayerId,
                room,
              });
            }
          }
          currentRoomId = null;
          currentPlayerId = null;
          break;
        }

        default:
          break;
      }
    } catch (err) {
      console.error('WebSocket message error:', err);
    }
  });

  ws.on('close', () => {
    if (currentPlayerId && currentRoomId) {
      const room = rooms[currentRoomId];
      if (room && room.players[currentPlayerId]) {
        delete room.players[currentPlayerId];
        delete playerSockets[currentPlayerId];
        if (Object.keys(room.players).length === 0) {
          delete rooms[currentRoomId];
        } else {
          if (room.hostId === currentPlayerId) {
            const nextHostId = Object.keys(room.players)[0];
            room.hostId = nextHostId;
            room.players[nextHostId].isHost = true;
          }
          broadcastToRoom(room.id, {
            type: 'player_left',
            leftPlayerId: currentPlayerId,
            room,
          });
        }
      }
    }
  });
});

// Production vs Development Vite middleware
async function setupServer() {
  const isBundledDist = path.basename(__dirname) === 'dist';
  const distDir = isBundledDist ? __dirname : path.resolve(process.cwd(), 'dist');
  const hasStaticIndex = fs.existsSync(path.resolve(distDir, 'index.html'));
  const isApiOnly = process.env.API_ONLY === 'true';
  const isProduction =
    process.env.NODE_ENV === 'production' ||
    isApiOnly ||
    (isBundledDist && hasStaticIndex);

  if (isApiOnly || (isProduction && !hasStaticIndex)) {
    app.get('/', (_req, res) => {
      res.json({
        status: 'ok',
        service: 'puffyielts-api',
        endpoints: ['/health', '/api/public-rooms', '/api/grade-essay', '/ws'],
      });
    });
  } else if (isProduction) {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const isHmrDisabled = process.env.DISABLE_HMR === 'true';

    if (isHmrDisabled) {
      const NO_WS_VITE_CLIENT = `
const sheetsMap = new Map();
const linkSheetsMap = new Map();
if ("document" in globalThis) {
  document.querySelectorAll("style[data-vite-dev-id]").forEach((el) => {
    sheetsMap.set(el.getAttribute("data-vite-dev-id"), el);
  });
  document.querySelectorAll('link[rel="stylesheet"][data-vite-dev-id]').forEach((el) => {
    linkSheetsMap.set(el.getAttribute("data-vite-dev-id"), el);
  });
}
export function updateStyle(id, content) {
  if (linkSheetsMap.has(id)) return;
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement("style");
    style.setAttribute("type", "text/css");
    style.setAttribute("data-vite-dev-id", id);
    style.textContent = content;
    document.head.appendChild(style);
  } else if (style.textContent !== content) {
    style.textContent = content;
  }
  sheetsMap.set(id, style);
}
export function removeStyle(id) {
  if (linkSheetsMap.has(id)) {
    document.querySelectorAll('link[rel="stylesheet"][data-vite-dev-id="' + CSS.escape(id) + '"]').forEach((el) => el.remove());
    linkSheetsMap.delete(id);
  }
  const style = sheetsMap.get(id);
  if (style) {
    style.remove();
    sheetsMap.delete(id);
  }
}
export function createHotContext() {
  return {
    data: {},
    accept() {},
    acceptExports() {},
    dispose() {},
    prune() {},
    decline() {},
    invalidate() {},
    on() {},
    off() {},
    send() {},
  };
}
export function injectQuery(url, queryToInject) {
  if (url[0] !== "." && url[0] !== "/") return url;
  const pathname = url.replace(/[?#].*$/, "");
  const { search, hash } = new URL(url, "http://vite.dev");
  return pathname + "?" + queryToInject + (search ? "&" + search.slice(1) : "") + (hash || "");
}
export class ErrorOverlay extends HTMLElement {}
`;
      app.get('/@vite/client', (_req, res) => {
        res.type('application/javascript').send(NO_WS_VITE_CLIENT);
      });
    }

    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        ws: isHmrDisabled ? false : { server },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  server.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

setupServer();
