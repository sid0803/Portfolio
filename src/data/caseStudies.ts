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
    title: "TechLadder.ai — PRDs, Call Disposition RCA & Two-Way SIP",
    subtitle: "AI Developer (Product & Engineering Scope) • Sep 2026 – Dec 2026 (Remote)",
    pipeline: [
      "PRD & Requirements",
      "Two-Way LiveKit SIP",
      "Consent-Gated CRM",
      "Call Disposition RCA",
      "Concurrency Fix",
    ],
    metrics: [
      { label: "Disposition RCA", value: "73% → 30% Gap" },
      { label: "Shadow VAD CPU", value: "~44% Traced" },
      { label: "Batch Query Fix", value: "51 → 1" },
      { label: "CRM Consent Tests", value: "246 Passing" },
    ],
    highlights: [
      "Wrote the PRD and built inbound calling across services, translating product requirements into a feature that took the platform from outbound-only to two-way calling.",
      "Performed root-cause analysis on a customer-facing AI agent where ~73% of calls connected but only ~30% were properly dispositioned, and implemented fixes.",
      "Delivered Shopify and Zoho CRM integrations with customer consent controls and automatic CRM write-back, backed by 246 passing tests.",
      "Investigated a scalability blocker below the target of 5 concurrent calls (~44% CPU traced to shadow-mode voice detection models); fixed analytics OOM crashes and cut batch-listing queries from 51 to 1.",
    ],
  },
  "indiiserve-product-analyst": {
    id: "indiiserve-product-analyst",
    title: "InDiiServe — Asha Product Delivery, UAT & Adoption",
    subtitle: "Product Analyst (Promoted) • Aug 2026 – Sep 2026 (Kolkata, India)",
    pipeline: [
      "Client Requirements",
      "Tech Team Delivery",
      "Client Call Portal",
      "End-User UAT",
      "6,000 Min/Mo Live",
    ],
    metrics: [
      { label: "Customer Traction", value: "3 Customers" },
      { label: "Monthly Volume", value: "~6,000 Call Min" },
      { label: "QA Method", value: "End-User UAT" },
      { label: "Call Visibility", value: "Client Web Portal" },
    ],
    highlights: [
      "Gathered and validated requirements for Asha, a production AI hospital receptionist, and delivered them with the tech team; gained 3 customers with ~6,000 call minutes per month.",
      "Built a client-facing website showing every call's details for transparency and stakeholder review.",
      "Conducted user acceptance testing (UAT) by calling agents as an end user, improving latency, barge-in handling, call handling, and responses from call feedback.",
    ],
  },
  "indiiserve-asha-voice": {
    id: "indiiserve-asha-voice",
    title: "InDiiServe — Asha Journeys, Guardrails & Unit Economics",
    subtitle: "AI & Automation Engineer • Feb 2026 – Jul 2026 (Kolkata, India)",
    pipeline: [
      "5 Patient Journeys",
      "Symptom Safety Guardrail",
      "Prompt (3.2K tok) + Turn-Taking",
      "RAG (~2K Entries / 15 Specialties)",
      "Human Operator Handoff",
    ],
    metrics: [
      { label: "Latency Reduction", value: "60%" },
      { label: "Caller Latency", value: "4.5s → 1.8s" },
      { label: "Unit Economics", value: "~INR 10 / 5-min" },
      { label: "Multilingual RAG", value: "3 Langs • ~2K Entries" },
    ],
    latency: {
      beforeLabel: "Before (8,300-token prompt + untuned turn-taking)",
      beforeValue: "4.5s",
      beforePercent: 100,
      afterLabel: "After (3,200-token prompt + turn-taking improvements)",
      afterValue: "1.8s",
      afterPercent: 40,
      summary: "60% faster caller-perceived response time across 5 production patient journeys.",
    },
    highlights: [
      "Developed 5 end-to-end user journeys for patients: appointments, doctor availability, FAQs, report tracking, and emergency escalation.",
      "Designed a safety guardrail that screens for high-risk symptoms before the LLM responds and hands the caller to a human operator.",
      "Enabled English, Hindi, and Hinglish conversations with retrieval over ~2,000 entries across 15 medical specialties.",
      "Modeled unit economics at ~INR 10 per 5-minute call and authored integration documentation for client rollout.",
    ],
  },
  "project-1": {
    id: "project-1",
    title: "Opportunity Intelligence Engine (OIE)",
    subtitle: "AI Lead-Discovery & Prospect Scoring Product",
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
    subtitle: "Semantic Document Search Product (OCR + RAG)",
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
      "Lets users search their documents by meaning using OCR and RAG.",
      "Groups related knowledge automatically via HDBSCAN topic clustering.",
      "Indexes embeddings in FAISS for sub-second semantic retrieval.",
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
      "Turns Slack, Gmail, GitHub, Notion, and Calendar signals into one local SQLite store.",
      "Delivers one prioritized daily action brief directly inside a Chrome Extension.",
    ],
    github: "https://github.com/sid0803/heartbeat-system",
  },
};
