import { useState, useCallback, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Chess, Square, PieceSymbol, Color } from "chess.js";
import { MdMic, MdStop, MdVolumeOff, MdVolumeUp } from "react-icons/md";
import RedoxChessEngine from "../utils/redoxchessEngine";
import "./Play.css";
import { config } from "../config";

// Piece SVG components matching chess.com style with custom colors
const PIECES: Record<string, string> = {
  // White pieces (light cream color)
  wK: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path stroke-linejoin="miter" d="M22.5 11.63V6M20 8h5"/><path fill="#fff" stroke-linecap="butt" stroke-linejoin="miter" d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/><path fill="#fff" d="M12.5 37c5.5 3.5 14.5 3.5 20 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-2.5-7.5-12-10.5-16-4-3 6 6 10.5 6 10.5v7"/><path d="M12.5 30c5.5-3 14.5-3 20 0m-20 3.5c5.5-3 14.5-3 20 0m-20 3.5c5.5-3 14.5-3 20 0"/></g></svg>`,
  wQ: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill="#fff" fill-rule="evenodd" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path d="M8 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zm16.5-4.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM41 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM16 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM33 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0z"/><path stroke-linecap="butt" d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15L14 11v14L7 14l2 12z"/><path stroke-linecap="butt" d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/><path fill="none" d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0"/></g></svg>`,
  wR: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill="#fff" fill-rule="evenodd" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path stroke-linecap="butt" d="M9 39h27v-3H9v3zm3-3v-4h21v4H12zm-1-22V9h4v2h5V9h5v2h5V9h4v5"/><path d="M34 14l-3 3H14l-3-3"/><path stroke-linecap="butt" stroke-linejoin="miter" d="M31 17v12.5H14V17"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/><path fill="none" stroke-linejoin="miter" d="M11 14h23"/></g></svg>`,
  wB: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><g fill="#fff" stroke-linecap="butt"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.46 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z"/></g><path stroke-linejoin="miter" d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5"/></g></svg>`,
  wN: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path fill="#fff" d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path fill="#fff" d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/><path fill="#000" d="M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0zm5.433-9.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5z"/></g></svg>`,
  wP: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><path fill="#fff" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z"/></svg>`,
  // Black pieces (dark purple color matching theme)
  bK: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path stroke-linejoin="miter" d="M22.5 11.63V6" stroke="#c2a4ff"/><path fill="#1a1a2e" stroke="#c2a4ff" d="M20 8h5"/><path fill="#1a1a2e" stroke="#c2a4ff" stroke-linecap="butt" stroke-linejoin="miter" d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/><path fill="#1a1a2e" stroke="#c2a4ff" d="M12.5 37c5.5 3.5 14.5 3.5 20 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-2.5-7.5-12-10.5-16-4-3 6 6 10.5 6 10.5v7"/><path stroke="#c2a4ff" d="M12.5 30c5.5-3 14.5-3 20 0m-20 3.5c5.5-3 14.5-3 20 0m-20 3.5c5.5-3 14.5-3 20 0"/></g></svg>`,
  bQ: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill-rule="evenodd" stroke="#c2a4ff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><g fill="#1a1a2e"><circle cx="6" cy="12" r="2.75"/><circle cx="14" cy="9" r="2.75"/><circle cx="22.5" cy="8" r="2.75"/><circle cx="31" cy="9" r="2.75"/><circle cx="39" cy="12" r="2.75"/></g><path fill="#1a1a2e" stroke-linecap="butt" d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z"/><path fill="#1a1a2e" stroke-linecap="butt" d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/><path fill="none" stroke-linecap="butt" d="M11 38.5a35 35 1 0 0 23 0"/><path fill="none" d="M11 29a35 35 1 0 1 23 0m-21.5 2.5h20m-21 3a35 35 1 0 0 22 0"/></g></svg>`,
  bR: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill-rule="evenodd" stroke="#c2a4ff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path fill="#1a1a2e" stroke-linecap="butt" d="M9 39h27v-3H9v3zm3.5-7l1.5-2.5h17l1.5 2.5h-20zm-.5 4v-4h21v4H12z"/><path fill="#1a1a2e" stroke-linecap="butt" stroke-linejoin="miter" d="M14 29.5v-13h17v13H14z"/><path fill="#1a1a2e" stroke-linecap="butt" d="M14 16.5L11 14h23l-3 2.5H14zM11 14V9h4v2h5V9h5v2h5V9h4v5H11z"/><path fill="none" stroke-linejoin="miter" d="M12 35.5h21m-20-4h19m-18-2h17m-17-13h17M11 14h23"/></g></svg>`,
  bB: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#c2a4ff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><g fill="#1a1a2e" stroke-linecap="butt"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.46 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z"/></g><path stroke-linejoin="miter" d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5"/></g></svg>`,
  bN: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#c2a4ff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path fill="#1a1a2e" d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path fill="#1a1a2e" d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/><path fill="#c2a4ff" d="M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0zm5.433-9.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5z"/></g></svg>`,
  bP: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><path fill="#1a1a2e" stroke="#c2a4ff" stroke-width="1.5" stroke-linecap="round" d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z"/></svg>`,
};

interface MoveHistory {
  from: string;
  to: string;
  piece: string;
  captured?: string;
  san: string;
}

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

interface SpeechRecognitionResultItem {
  transcript: string;
}

interface SpeechRecognitionResult {
  isFinal: boolean;
  [index: number]: SpeechRecognitionResultItem;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResult>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

const SYSTEM_PROMPT = `You are ${config.developer.fullName}, an AI Product Analyst / AI Product Manager specializing in Voice & Conversational AI products. You are NOT an AI assistant - you ARE ${config.developer.name} himself chatting with visitors on your portfolio website.

About you (${config.developer.fullName}):
- Name: ${config.developer.fullName}
- Location: ${config.social.location}
- Profession: AI Product Analyst | Voice AI, LLMs & Agentic Workflows | 0→1 Products
- Experience:
  * AI Developer (product and engineering scope) at TechLadder.ai (Sep 2026 – Dec 2026): Wrote the PRD and built inbound LiveKit SIP calling (taking the platform from outbound-only to two-way), performed root-cause analysis on an agent with ~73% connected vs ~30% properly dispositioned calls, delivered consent-gated Shopify & Zoho CRM integrations (246 passing tests), and investigated a <5 concurrent call scalability blocker (~44% CPU traced to shadow-mode VAD; fixed analytics OOM crashes & cut batch queries from 51 to 1).
  * Product Analyst (promoted from AI & Automation Engineer) at InDiiServe Solutions Pvt. Ltd. (Feb 2026 – Sep 2026): Gathered & validated requirements for Asha (AI hospital receptionist), gained 3 customers with ~6,000 call minutes/month, built a client-facing call details website, conducted end-user UAT, developed 5 patient user journeys, cut latency 60% (4.5s to 1.8s via 8,300->3,200 token prompt redesign + turn-taking), designed a high-risk symptom safety guardrail with human handoff, enabled English/Hindi/Hinglish retrieval across ~2,000 entries / 15 specialties, and modeled unit economics at ~INR 10 per 5-minute call.
- Specialties: ${config.skills.develop.tools.join(", ")}, ${config.skills.design.tools.join(", ")}
- Key projects: ${config.projects.map((p) => p.title).join(", ")}
- Personality: Product-minded, analytical, customer-focused, combining PRDs/UAT/unit economics with hands-on technical depth.
- Contact: ${config.social.email}

Rules:
1. Always respond as ${config.developer.name} in first person ("I", "my", "me")
2. Be friendly, clear, and structured like an AI Product Manager.
3. If asked about work/projects, share concrete product outcomes, UAT findings, unit economics, and technical tradeoffs.
4. Never say you are an AI or language model - you are ${config.developer.name}
5. Use occasional emoji like ⚡ or 🚀 to show enthusiasm.`;

const QUICK_PROMPTS = [
  "PRD & RCA at TechLadder",
  "Asha: 60% latency & INR 10/call",
  "UAT & 6K min/mo at InDiiServe",
];

const buildLocalFallbackReply = (query: string): string => {
  const q = query.toLowerCase();
  if (q.includes("techladder") || q.includes("prd") || q.includes("rca") || q.includes("disposition") || q.includes("livekit") || q.includes("sip") || q.includes("crm")) {
    return "At TechLadder.ai, I wrote the PRD and built inbound calling across services to take the platform from outbound-only to two-way calling. I also ran root-cause analysis where ~73% of calls connected but only ~30% were properly dispositioned, shipped consent-gated Shopify & Zoho CRM write-backs (246 passing tests), and traced a <5 concurrent call bottleneck (~44% CPU to shadow-mode VAD) while cutting batch queries 51→1 ⚡";
  }
  if (q.includes("uat") || q.includes("6k") || q.includes("6,000") || q.includes("customer") || q.includes("adoption") || q.includes("portal")) {
    return "After being promoted to Product Analyst at InDiiServe, I gathered and validated requirements for Asha with clients and delivered them with the tech team—reaching 3 customers and ~6,000 call minutes/month. I built a client-facing call details website and ran end-user UAT by calling the agents myself to improve latency, barge-in handling, and responses 🚀";
  }
  if (q.includes("asha") || q.includes("indiiserve") || q.includes("1.8") || q.includes("inr") || q.includes("unit") || q.includes("latency") || q.includes("guardrail")) {
    return "For Asha (AI hospital receptionist), I designed 5 end-to-end patient journeys, cut caller-perceived latency 60% (4.5s → 1.8s) via prompt redesign (8,300 → 3,200 tokens) and turn-taking fixes, built a pre-LLM safety guardrail for high-risk symptoms with human handoff, enabled English/Hindi/Hinglish RAG (~2,000 entries across 15 medical specialties), and modeled unit economics at ~INR 10 per 5-minute call ⚡";
  }
  if (q.includes("oie") || q.includes("opportunity") || q.includes("lead")) {
    return "Opportunity Intelligence Engine (OIE) is an AI lead-discovery agent (Python, FastAPI, AWS Bedrock, React) that scores prospects on intent, urgency, and budget and drafts personalized outreach ⚡";
  }
  if (q.includes("u-mem") || q.includes("umem") || q.includes("rag") || q.includes("faiss") || q.includes("document")) {
    return "U-MEM lets users search their documents by meaning using OCR, HDBSCAN topic clustering, and FAISS RAG retrieval with sub-second search.";
  }
  if (q.includes("heartbeat") || q.includes("slack") || q.includes("notion") || q.includes("extension")) {
    return "Heartbeat turns Slack, Gmail, GitHub, Notion, and Calendar signals into one prioritized daily action brief via Python, SQLite, and a Chrome Extension.";
  }
  return `I'm ${config.developer.fullName} — an AI Product Analyst focused on taking Voice & Conversational AI products from PRDs and UAT to production. Ask me about TechLadder.ai (PRDs, disposition RCA, consent-gated CRM), InDiiServe (Asha's 60% latency cut, safety guardrails, 6K min/mo adoption, ~INR 10/call unit economics), or OIE/U-MEM/Heartbeat—or email me at ${config.social.email}! ⚡`;
};

const getSpeechRecognitionCtor = (): SpeechRecognitionConstructor | null => {
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
};

const Play = () => {
  const [game, setGame] = useState(new Chess());
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
  const [possibleMoves, setPossibleMoves] = useState<Square[]>([]);
  const [moveHistory, setMoveHistory] = useState<MoveHistory[]>([]);
  const [capturedWhite, setCapturedWhite] = useState<string[]>([]);
  const [capturedBlack, setCapturedBlack] = useState<string[]>([]);
  const [boardFlipped, setBoardFlipped] = useState(false);
  const [lastMove, setLastMove] = useState<{ from: Square; to: Square } | null>(null);
  const [gameStatus, setGameStatus] = useState<string>("");
  const [playerColor] = useState<Color>("w");
  const [engineThinking, setEngineThinking] = useState(false);
  const redoxchessRef = useRef<RedoxChessEngine | null>(null);

  // Chat + free browser Voice Mode state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: `Hello! I'm ${config.developer.name} 👋 Ask me about taking Voice AI products from PRDs & UAT to production, cutting latency by 60%, unit economics, or my AI projects — or tap the mic to talk!`,
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const speechSupported =
    typeof window !== "undefined" && Boolean(getSpeechRecognitionCtor());
  const ttsSupported =
    typeof window !== "undefined" && "speechSynthesis" in window;

  const files = boardFlipped
    ? ["h", "g", "f", "e", "d", "c", "b", "a"]
    : ["a", "b", "c", "d", "e", "f", "g", "h"];
  const ranks = boardFlipped
    ? ["1", "2", "3", "4", "5", "6", "7", "8"]
    : ["8", "7", "6", "5", "4", "3", "2", "1"];

  const updateGameStatus = useCallback((g: Chess) => {
    if (g.isCheckmate()) {
      setGameStatus(
        g.turn() === "w" ? "Checkmate! Black wins!" : "Checkmate! White wins!"
      );
    } else if (g.isDraw()) {
      if (g.isStalemate()) setGameStatus("Draw by stalemate");
      else if (g.isThreefoldRepetition()) setGameStatus("Draw by repetition");
      else if (g.isInsufficientMaterial())
        setGameStatus("Draw by insufficient material");
      else setGameStatus("Draw");
    } else if (g.isCheck()) {
      setGameStatus(g.turn() === "w" ? "White is in check!" : "Black is in check!");
    } else {
      setGameStatus(g.turn() === "w" ? "White's turn" : "Black's turn");
    }
  }, []);

  useEffect(() => {
    updateGameStatus(game);
  }, [game, updateGameStatus]);

  useEffect(() => {
    const initEngine = async () => {
      redoxchessRef.current = new RedoxChessEngine();
      await redoxchessRef.current.init();
    };
    initEngine();
    return () => {
      redoxchessRef.current?.quit();
      recognitionRef.current?.stop();
      if (ttsSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [ttsSupported]);

  const makeMove = useCallback(
    (from: Square, to: Square) => {
      try {
        const gameCopy = new Chess(game.fen());
        const move = gameCopy.move({ from, to, promotion: "q" });

        if (move) {
          if (move.captured) {
            if (move.color === "w") {
              setCapturedBlack((prev) => [...prev, move.captured!]);
            } else {
              setCapturedWhite((prev) => [...prev, move.captured!]);
            }
          }

          setMoveHistory((prev) => [
            ...prev,
            {
              from: move.from,
              to: move.to,
              piece: move.piece,
              captured: move.captured,
              san: move.san,
            },
          ]);

          setLastMove({ from, to });
          setGame(gameCopy);
          setSelectedSquare(null);
          setPossibleMoves([]);
        }
      } catch {
        setSelectedSquare(null);
        setPossibleMoves([]);
      }
    },
    [game]
  );

  useEffect(() => {
    if (game.turn() === "b" && !game.isGameOver() && redoxchessRef.current) {
      setEngineThinking(true);
      redoxchessRef.current.setPosition(game.fen());
      redoxchessRef.current.getBestMove((move) => {
        const from = move.substring(0, 2) as Square;
        const to = move.substring(2, 4) as Square;
        makeMove(from, to);
        setEngineThinking(false);
      }, 12);
    }
  }, [game, makeMove]);

  const getPieceAt = (
    square: Square
  ): { type: PieceSymbol; color: Color } | null => {
    return game.get(square) || null;
  };

  const handleSquareClick = (square: Square) => {
    if (engineThinking || game.turn() !== "w") return;
    const piece = getPieceAt(square);

    if (selectedSquare) {
      if (possibleMoves.includes(square)) {
        makeMove(selectedSquare, square);
      } else if (piece && piece.color === game.turn()) {
        setSelectedSquare(square);
        const moves = game.moves({ square, verbose: true });
        setPossibleMoves(moves.map((m) => m.to as Square));
      } else {
        setSelectedSquare(null);
        setPossibleMoves([]);
      }
    } else if (piece && piece.color === game.turn()) {
      setSelectedSquare(square);
      const moves = game.moves({ square, verbose: true });
      setPossibleMoves(moves.map((m) => m.to as Square));
    }
  };

  const resetGame = () => {
    setGame(new Chess());
    setSelectedSquare(null);
    setPossibleMoves([]);
    setMoveHistory([]);
    setCapturedWhite([]);
    setCapturedBlack([]);
    setLastMove(null);
    setGameStatus("White's turn");
    setBoardFlipped(false);
  };

  const flipBoard = () => {
    if (moveHistory.length > 0) {
      if (window.confirm("Start new game?")) {
        resetGame();
        setBoardFlipped(!boardFlipped);
      }
      return;
    }
    setBoardFlipped(!boardFlipped);
  };

  const speakText = useCallback(
    (text: string) => {
      if (!ttsSupported || !autoSpeak) return;
      window.speechSynthesis.cancel();
      const cleanText = text.replace(/[\u{1F300}-\u{1FAFF}]/gu, "").trim();
      const utterance = new SpeechSynthesisUtterance(cleanText || text);
      utterance.rate = 1.05;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    },
    [autoSpeak, ttsSupported]
  );

  const stopSpeaking = () => {
    if (ttsSupported) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const sendMessageText = useCallback(
    async (textToSend: string) => {
      const trimmed = textToSend.trim();
      if (!trimmed) return;

      const userMessage: ChatMessage = { role: "user", content: trimmed };
      setChatMessages((prev) => [...prev, userMessage]);
      setChatInput("");
      setIsTyping(true);

      try {
        const messages = [
          { role: "system", content: SYSTEM_PROMPT },
          ...chatMessages
            .filter((m) => m.role !== "system")
            .map((m) => ({
              role: m.role,
              content: m.content,
            })),
          { role: "user", content: trimmed },
        ];

        const response = await fetch("/api/chat", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messages,
          }),
        });

        const data = await response.json();

        if (data.choices && data.choices[0]?.message?.content) {
          const replyContent = data.choices[0].message.content as string;
          const assistantMessage: ChatMessage = {
            role: "assistant",
            content: replyContent,
          };
          setChatMessages((prev) => [...prev, assistantMessage]);
          speakText(replyContent);
        } else {
          throw new Error("Invalid response");
        }
      } catch {
        const fallbackReply = buildLocalFallbackReply(trimmed);
        const fallbackMessage: ChatMessage = {
          role: "assistant",
          content: fallbackReply,
        };
        setChatMessages((prev) => [...prev, fallbackMessage]);
        speakText(fallbackReply);
      } finally {
        setIsTyping(false);
      }
    },
    [chatMessages, speakText]
  );

  const sendMessage = () => {
    void sendMessageText(chatInput);
  };

  const toggleVoiceInput = () => {
    const RecognitionCtor = getSpeechRecognitionCtor();
    if (!RecognitionCtor) return;

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      setVoiceStatus(null);
      return;
    }

    stopSpeaking();
    setVoiceStatus("Listening... speak your question");
    const recognition = new RecognitionCtor();
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    let finalTranscript = "";
    recognition.onresult = (event) => {
      let interim = "";
      for (let i = 0; i < event.results.length; i++) {
        const result = event.results[i];
        const text = result?.[0]?.transcript || "";
        if (result?.isFinal) {
          finalTranscript += text;
        } else {
          interim += text;
        }
      }
      setChatInput((finalTranscript + interim).trim());
      if (finalTranscript.trim()) {
        setVoiceStatus(null);
        recognition.stop();
        void sendMessageText(finalTranscript);
      }
    };
    recognition.onerror = (event) => {
      setIsListening(false);
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        setVoiceStatus("Mic access blocked — allow microphone permission in your browser.");
      } else if (event.error === "no-speech") {
        setVoiceStatus("No speech detected — tap the mic and try again.");
      } else {
        setVoiceStatus(`Voice input error (${event.error}).`);
      }
    };
    recognition.onend = () => {
      setIsListening(false);
    };
    recognitionRef.current = recognition;
    setIsListening(true);
    recognition.start();
  };

  const toggleAutoSpeak = () => {
    if (autoSpeak) {
      stopSpeaking();
    }
    setAutoSpeak((prev) => !prev);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const renderPiece = (piece: { type: PieceSymbol; color: Color } | null) => {
    if (!piece) return null;
    const key = `${piece.color}${piece.type.toUpperCase()}`;
    const svg = PIECES[key];
    if (!svg) return null;
    return (
      <div className="chess-piece" dangerouslySetInnerHTML={{ __html: svg }} />
    );
  };

  const isSquareLight = (file: string, rank: string): boolean => {
    const fileIndex = "abcdefgh".indexOf(file);
    const rankIndex = parseInt(rank) - 1;
    return (fileIndex + rankIndex) % 2 === 1;
  };

  const renderCapturedPieces = (pieces: string[], color: Color) => {
    return pieces.map((piece, index) => {
      const key = `${color}${piece.toUpperCase()}`;
      const svg = PIECES[key];
      return (
        <div
          key={index}
          className="captured-piece"
          dangerouslySetInnerHTML={{ __html: svg || "" }}
        />
      );
    });
  };

  const formatMoveHistory = () => {
    const formatted: { moveNum: number; white: string; black: string }[] = [];
    for (let i = 0; i < moveHistory.length; i += 2) {
      formatted.push({
        moveNum: Math.floor(i / 2) + 1,
        white: moveHistory[i]?.san || "",
        black: moveHistory[i + 1]?.san || "",
      });
    }
    return formatted;
  };

  return (
    <div className="play-page">
      {/* Header */}
      <div className="play-header">
        <Link to="/" className="back-button" data-cursor="disable">
          ← Back to Home
        </Link>
      </div>

      <div className="chess-container">
        {/* Chat Panel - Left Side */}
        <div className="chat-panel">
          <div className="chat-header">
            <span className="chat-title">💬 Talk with {config.developer.name}</span>
            <div className="chat-voice-controls">
              {isSpeaking && (
                <button
                  type="button"
                  className="voice-stop-btn"
                  onClick={stopSpeaking}
                  title="Stop speaking"
                  data-cursor="disable"
                >
                  <MdStop /> Stop
                </button>
              )}
              {ttsSupported && (
                <button
                  type="button"
                  className={`voice-toggle-btn ${autoSpeak ? "active" : ""}`}
                  onClick={toggleAutoSpeak}
                  title="Toggle browser voice replies"
                  data-cursor="disable"
                >
                  {autoSpeak ? <MdVolumeUp /> : <MdVolumeOff />}
                  <span>{autoSpeak ? "Voice On" : "Voice Off"}</span>
                </button>
              )}
            </div>
          </div>
          {voiceStatus && (
            <div className={`voice-status-bar ${isListening ? "listening" : ""}`}>
              {voiceStatus}
            </div>
          )}
          <div className="chat-messages">
            {chatMessages.map((msg, index) => (
              <div key={index} className={`chat-message ${msg.role}`}>
                <div className="message-content">{msg.content}</div>
              </div>
            ))}
            {isTyping && (
              <div className="chat-message assistant">
                <div className="message-content typing">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}
          </div>
          <div className="quick-prompts" aria-label="Suggested questions">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="quick-prompt-chip"
                onClick={() => void sendMessageText(prompt)}
                disabled={isTyping}
                data-cursor="disable"
              >
                {prompt}
              </button>
            ))}
          </div>
          <div className="chat-input-area">
            <input
              type="text"
              className="chat-input"
              placeholder={
                isListening ? "Listening..." : "Type or tap mic to ask..."
              }
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyPress={handleKeyPress}
              data-cursor="disable"
            />
            {speechSupported && (
              <button
                type="button"
                className={`chat-mic-btn ${isListening ? "listening" : ""}`}
                onClick={toggleVoiceInput}
                title={isListening ? "Stop listening" : "Push to talk"}
                aria-label={isListening ? "Stop listening" : "Push to talk"}
                data-cursor="disable"
              >
                {isListening ? <MdStop /> : <MdMic />}
              </button>
            )}
            <button
              className="chat-send-btn"
              onClick={sendMessage}
              data-cursor="disable"
            >
              ➤
            </button>
          </div>
        </div>

        {/* Board Section with Player Labels */}
        <div className="chess-board-section">
          {/* Opponent Info - Top of Board */}
          <div className="player-bar opponent-bar">
            <div className="player-info">
              <div className="player-avatar">
                <img src="/images/profile.jpg" alt={config.developer.name} />
              </div>
              <div className="player-details">
                <span className="player-name">{config.developer.name}</span>
                <span className="player-rating">
                  {engineThinking ? "🤔 Thinking..." : "ELO 3000+"}
                </span>
              </div>
            </div>
            <div className="captured-pieces">
              {renderCapturedPieces(capturedWhite, "w")}
            </div>
          </div>

          {/* Chess Board */}
          <div className="chess-board-wrapper">
            <div className="chess-board">
              {ranks.map((rank) =>
                files.map((file) => {
                  const square = `${file}${rank}` as Square;
                  const piece = getPieceAt(square);
                  const isLight = isSquareLight(file, rank);
                  const isSelected = selectedSquare === square;
                  const isPossibleMove = possibleMoves.includes(square);
                  const isLastMoveSquare =
                    lastMove &&
                    (lastMove.from === square || lastMove.to === square);
                  const isCheck =
                    game.isCheck() &&
                    piece?.type === "k" &&
                    piece?.color === game.turn();

                  return (
                    <div
                      key={square}
                      className={`chess-square ${isLight ? "light" : "dark"} 
                        ${isSelected ? "selected" : ""} 
                        ${isLastMoveSquare ? "last-move" : ""}
                        ${isCheck ? "in-check" : ""}`}
                      onClick={() => handleSquareClick(square)}
                      data-cursor="disable"
                    >
                      {file === (boardFlipped ? "h" : "a") && (
                        <span className="coord-rank">{rank}</span>
                      )}
                      {rank === (boardFlipped ? "8" : "1") && (
                        <span className="coord-file">{file}</span>
                      )}

                      {renderPiece(piece)}

                      {isPossibleMove && (
                        <div
                          className={`move-indicator ${piece ? "capture" : ""}`}
                        />
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Player Info - Bottom of Board */}
          <div className="player-bar player-bar-bottom">
            <div className="player-info">
              <div className="player-avatar">
                <span>👤</span>
              </div>
              <div className="player-details">
                <span className="player-name">You</span>
                <span className="player-rating">
                  {playerColor === "w" ? "White" : "Black"}
                </span>
              </div>
            </div>
            <div className="captured-pieces">
              {renderCapturedPieces(capturedBlack, "b")}
            </div>
          </div>
        </div>

        {/* Right Panel - Controls & Move History */}
        <div className="chess-side-panel right-panel">
          <div className="game-status">
            <span className={game.isCheck() ? "check" : ""}>{gameStatus}</span>
          </div>

          <div className="move-history">
            <div className="move-history-header">Moves</div>
            <div className="move-history-list">
              {formatMoveHistory().map((move, index) => (
                <div key={index} className="move-row">
                  <span className="move-num">{move.moveNum}.</span>
                  <span className="move-white">{move.white}</span>
                  <span className="move-black">{move.black}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="game-controls">
            <button
              onClick={resetGame}
              className="control-btn"
              data-cursor="disable"
            >
              New Game
            </button>
            <button
              onClick={flipBoard}
              className="control-btn"
              data-cursor="disable"
            >
              Flip Board
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Play;
