export interface CaseStudyMetric {
  label: string;
  value: string;
}

export interface LatencyComparison {
  beforeLabel: string;
  beforeValue: string;
  beforePercent: number;
  afterLabel: string;
  afterValue: string;
  afterPercent: number;
  summary: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  pipeline: string[];
  metrics: CaseStudyMetric[];
  highlights: string[];
  latency?: LatencyComparison;
  github?: string;
}

export const caseStudies: Record<string, CaseStudy> = {
  "techladder-ai-ml-developer": {
    id: "techladder-ai-ml-developer",
    title: "TechLadder.ai — Two-Way LiveKit SIP & Profiling",
    subtitle: "AI/ML Developer • Sep 2026 – Dec 2026 (Remote)",
    pipeline: [
      "LiveKit SIP Inbound",
      "Voice Agent",
      "Gemini S2S + Cartesia",
      "Observer Proxy",
      "Shopify & Zoho CRM",
    ],
    metrics: [
      { label: "Shadow VAD CPU Traced", value: "~44%" },
      { label: "Redundant Events Cut", value: "105K–132K" },
      { label: "Batch Queries Reduced", value: "51 → 1" },
      { label: "CRM Adapter Tests", value: "246 Passing" },
    ],
    highlights: [
      "Built LiveKit SIP inbound calling across services, moving the platform from outbound-only to two-way calling, and authored its PRD.",
      "Profiled live voice-agent CPU with py-spy, ruling out resampling and tracing ~44% of CPU on a test call to shadow-mode VAD models.",
      "Eliminated 105K–132K redundant events across three development calls via an observer proxy.",
      "Fixed analytics OOM crashes, added cursor pagination, and shipped OAuth 2.0 Shopify & Zoho CRM adapters with consent gating and write-back.",
    ],
  },
  "indiiserve-asha-voice": {
    id: "indiiserve-asha-voice",
    title: "InDiiServe — Asha Speech-to-Speech Receptionist",
    subtitle: "AI & Automation Engineer • Feb 2026 – Jul 2026 (Kolkata, India)",
    pipeline: [
      "Exotel SIP Call",
      "FastAPI + AsyncIO",
      "VAD + Prompt (3.2K tok)",
      "Bedrock Nova Sonic + FAISS",
      "Emergency Triage Handoff",
    ],
    metrics: [
      { label: "Latency Reduction", value: "60%" },
      { label: "Caller Latency", value: "< 1800ms" },
      { label: "Prompt Trimmed", value: "8.3K → 3.2K tok" },
      { label: "Safety Routing", value: "Human Handoff" },
    ],
    latency: {
      beforeLabel: "Before (8,300-token prompt + untuned VAD)",
      beforeValue: "4,500ms",
      beforePercent: 100,
      afterLabel: "After (3,200-token prompt + tuned VAD)",
      afterValue: "< 1,800ms",
      afterPercent: 40,
      summary: "60% faster caller-perceived response time in production healthcare calls.",
    },
    highlights: [
      "Built Asha end-to-end with FastAPI, AsyncIO, AWS Bedrock Nova Sonic, and Exotel SIP.",
      "Cut response time from 4.5s to under 1800ms by trimming the prompt from 8,300 to 3,200 tokens and tuning voice activity detection.",
      "Added FAISS knowledge retrieval and rule-based emergency triage with human handoff.",
    ],
  },
  "project-1": {
    id: "project-1",
    title: "Opportunity Intelligence Engine (OIE)",
    subtitle: "Autonomous Lead Discovery & LLM Prospect Scoring",
    pipeline: [
      "Signal Ingestion",
      "FastAPI Backend",
      "AWS Bedrock LLM Scorer",
      "Intent / Urgency / Budget",
      "React Outreach Studio",
    ],
    metrics: [
      { label: "Backend", value: "Python + FastAPI" },
      { label: "Inference", value: "AWS Bedrock" },
      { label: "Frontend", value: "React" },
      { label: "Output", value: "Scored Leads + Drafts" },
    ],
    highlights: [
      "Discovers high-signal B2B prospects autonomously from live public signals.",
      "Scores each prospect with LLMs across three dimensions: intent, urgency, and budget.",
      "Generates tailored, context-aware outreach drafts ready for review in React.",
    ],
    github: "https://github.com/sid0803/Opportunity-Intelligence-Engine-OIE-",
  },
  "project-2": {
    id: "project-2",
    title: "U-MEM: Document Intelligence and Memory System",
    subtitle: "Semantic Document Retrieval (RAG) with Topic Clustering",
    pipeline: [
      "Document Ingestion",
      "OCR Pipeline",
      "Vector Embeddings",
      "HDBSCAN Clustering",
      "FAISS Sub-Second Search",
    ],
    metrics: [
      { label: "Retrieval Speed", value: "Sub-second" },
      { label: "Vector Index", value: "FAISS" },
      { label: "Clustering", value: "HDBSCAN" },
      { label: "Extraction", value: "OCR" },
    ],
    highlights: [
      "Extracts text from unstructured documents using OCR into clean searchable chunks.",
      "Groups related knowledge automatically via HDBSCAN topic clustering.",
      "Indexes embeddings in FAISS for sub-second semantic RAG retrieval.",
    ],
    github: "https://github.com/sid0803/U-MEM-Universal-Document-Intelligence-Memory-System",
  },
  "project-3": {
    id: "project-3",
    title: "Heartbeat: Personal Intelligence System",
    subtitle: "Cross-Workspace Signal Aggregator & Daily Action Brief",
    pipeline: [
      "Slack + Gmail",
      "GitHub + Notion",
      "Google Calendar",
      "SQLite Local Store",
      "Chrome Extension Brief",
    ],
    metrics: [
      { label: "Sources", value: "5 Integrations" },
      { label: "Storage", value: "SQLite" },
      { label: "Client", value: "Chrome Extension" },
      { label: "Output", value: "Daily Action Brief" },
    ],
    highlights: [
      "Aggregates signals across Slack, Gmail, GitHub, Notion, and Calendar into one local SQLite store.",
      "Prioritizes notifications and tasks into a single daily action brief inside a Chrome Extension.",
    ],
    github: "https://github.com/sid0803/heartbeat-system",
  },
};
