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

export interface PrdArtifact {
  problem: string;
  userJourneys: string[];
  guardrailsAndConstraints: string[];
  acceptanceAndUat: string[];
  unitEconomicsOrSuccess: CaseStudyMetric[];
}

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  pipeline: string[];
  metrics: CaseStudyMetric[];
  highlights: string[];
  latency?: LatencyComparison;
  prd: PrdArtifact;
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
    prd: {
      problem:
        "The calling platform supported outbound-only campaigns, blocking inbound customer support/callback workflows, while customer-facing agents suffered a large drop-off between connected calls (~73%) and properly dispositioned outcomes (~30%).",
      userJourneys: [
        "Inbound SIP Call Routing: External caller dials provisioned SIP number → LiveKit inbound trunk routes call to voice agent with context.",
        "Consent-Gated CRM Sync: Agent captures explicit customer consent before writing call outcomes back to Shopify or Zoho CRM.",
        "Reliable Call Dispositioning: Call teardown triggers deterministic outcome tagging instead of dropping un-dispositioned sessions.",
      ],
      guardrailsAndConstraints: [
        "Enforce explicit customer consent controls prior to CRM write-back (Shopify / Zoho CRM).",
        "Eliminate analytics OOM crashes and N+1 batch-listing database queries (51 → 1) before scaling concurrent calls.",
        "Profile CPU contention blocking the 5+ concurrent call target (~44% CPU traced to shadow-mode VAD models).",
      ],
      acceptanceAndUat: [
        "Verified Shopify & Zoho CRM consent flows and write-back logic across 246 automated tests.",
        "Audited live call telemetry (~73% connectivity vs. ~30% disposition rate) to isolate root causes and ship fixes.",
        "Validated two-way LiveKit SIP inbound & outbound call handoff across services.",
      ],
      unitEconomicsOrSuccess: [
        { label: "Platform Capability", value: "Outbound → 2-Way SIP" },
        { label: "CRM Test Coverage", value: "246 Passing Tests" },
        { label: "DB Query Efficiency", value: "51 → 1 Queries" },
        { label: "Concurrency Target", value: "5+ Calls Unblocked" },
      ],
    },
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
    prd: {
      problem:
        "Healthcare clients needed transparent visibility into every AI-handled patient call, validated clinical/operational requirements before rollout, and reliable conversational quality under real barge-in and noisy phone conditions.",
      userJourneys: [
        "Requirement Discovery & Scoping: Gather hospital front-desk workflows, validate edge cases with stakeholders, and hand off specs to engineering.",
        "Client Call Audit Portal: Hospital stakeholders inspect every call's transcript, status, and details via a client-facing web portal.",
        "Continuous UAT Feedback Loop: Call live voice agents as an end user to catch barge-in, latency, and phrasing issues before client sign-off.",
      ],
      guardrailsAndConstraints: [
        "Every production call must be logged and auditable on the client-facing website.",
        "Barge-in handling must allow callers to interrupt naturally without cutting off critical instructions.",
      ],
      acceptanceAndUat: [
        "Executed live end-user UAT test calls across real telephony lines to benchmark latency and barge-in recovery.",
        "Iterated agent response phrasing and call handling directly from recorded call feedback.",
        "Delivered validated client requirements with engineering to onboard 3 production healthcare customers.",
      ],
      unitEconomicsOrSuccess: [
        { label: "Live Customers", value: "3 Healthcare Clients" },
        { label: "Monthly Usage", value: "~6,000 Call Minutes" },
        { label: "Stakeholder Tool", value: "Per-Call Web Portal" },
        { label: "Quality Gate", value: "End-User Call UAT" },
      ],
    },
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
    prd: {
      problem:
        "Hospital phone lines faced high wait times and language barriers, while early AI prototypes had 4.5s response latency, lacked deterministic medical safety escalation, and needed predictable per-call unit economics for commercial rollout.",
      userJourneys: [
        "1. Appointment Booking: Patient books or confirms slot across 15 medical specialties.",
        "2. Doctor Availability: Real-time lookup over ~2,000 specialty/doctor entries.",
        "3. Hospital FAQs: Instant multilingual answers in English, Hindi, or Hinglish.",
        "4. Report Tracking: Guided status retrieval without waiting on front-desk staff.",
        "5. Emergency Escalation: High-risk symptom detection immediately hands off to a human operator.",
      ],
      guardrailsAndConstraints: [
        "Pre-LLM safety guardrail screens for high-risk emergency symptoms before generating any AI response.",
        "Mandatory human-in-the-loop warm handoff when emergency criteria trigger.",
        "Target caller-perceived latency under 2.0s (achieved 1.8s) and sustainable call cost (~INR 10 / 5-min call).",
      ],
      acceptanceAndUat: [
        "Redesigned prompt from 8,300 → 3,200 tokens and tuned turn-taking to verify 60% latency reduction (4.5s → 1.8s).",
        "Validated multilingual retrieval accuracy across English, Hindi, and Hinglish queries over ~2,000 entries.",
        "Authored phone-number integration documentation and unit-economics model for client rollout.",
      ],
      unitEconomicsOrSuccess: [
        { label: "Cost Per 5-Min Call", value: "~INR 10" },
        { label: "Response Latency", value: "1.8s (-60%)" },
        { label: "Prompt Budget", value: "8,300 → 3,200 tok" },
        { label: "Knowledge Coverage", value: "15 Specialties (~2K)" },
      ],
    },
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
    prd: {
      problem:
        "Outbound sales teams spend hours manually qualifying noisy internet signals without a structured way to rank buyer intent, urgency, and budget fit before writing outreach.",
      userJourneys: [
        "Automated Signal Collection: Ingest public hiring, funding, and product signals into FastAPI.",
        "Structured LLM Qualification: Score each lead across Intent, Urgency, and Budget via AWS Bedrock.",
        "Human-Reviewed Outreach: Review prioritized accounts and tailored outreach drafts inside the React dashboard.",
      ],
      guardrailsAndConstraints: [
        "Human review step before sending generated outreach drafts to avoid unverified automated emails.",
        "Structured scoring rubric (Intent / Urgency / Budget) for transparent prioritization.",
      ],
      acceptanceAndUat: [
        "Verified end-to-end pipeline from raw prospect signal → Bedrock scoring → rendered React brief.",
      ],
      unitEconomicsOrSuccess: [
        { label: "Scoring Dimensions", value: "Intent • Urgency • Budget" },
        { label: "LLM Engine", value: "AWS Bedrock" },
        { label: "UI Surface", value: "React Workspace" },
        { label: "API Layer", value: "Python / FastAPI" },
      ],
    },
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
    prd: {
      problem:
        "Teams store critical knowledge in scanned PDFs and unstructured files where keyword search fails to retrieve relevant context quickly.",
      userJourneys: [
        "OCR Ingestion: Upload unstructured/scanned documents and extract searchable text.",
        "Topic Discovery: Automatically cluster related documents with HDBSCAN.",
        "Semantic Search: Query in natural language and retrieve ranked matches in under a second.",
      ],
      guardrailsAndConstraints: [
        "Sub-second retrieval latency target via local FAISS vector indexing.",
        "Content-grounded retrieval (RAG) without fabricating unindexed claims.",
      ],
      acceptanceAndUat: [
        "Verified OCR → embedding → HDBSCAN clustering → FAISS query latency under 1 second.",
      ],
      unitEconomicsOrSuccess: [
        { label: "Search Latency", value: "Sub-second" },
        { label: "Search Mode", value: "Semantic RAG" },
        { label: "Clustering", value: "HDBSCAN Topics" },
        { label: "Input Support", value: "OCR + Text Docs" },
      ],
    },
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
    prd: {
      problem:
        "Product and engineering leads lose focus context-switching across Slack, Gmail, GitHub, Notion, and Calendar to figure out what actually needs attention today.",
      userJourneys: [
        "Multi-Channel Sync: Pull notifications and events from 5 productivity tools into SQLite.",
        "Daily Brief Triage: Surface one prioritized daily action brief inside a lightweight Chrome Extension.",
      ],
      guardrailsAndConstraints: [
        "Local-first SQLite storage for fast access and user data control.",
        "Single prioritized brief to minimize notification fatigue.",
      ],
      acceptanceAndUat: [
        "Verified signal ingestion across Slack, Gmail, GitHub, Notion, and Calendar into the Chrome Extension view.",
      ],
      unitEconomicsOrSuccess: [
        { label: "Connected Tools", value: "5 Workspaces" },
        { label: "Storage Footprint", value: "Local SQLite" },
        { label: "Delivery", value: "Chrome Extension" },
        { label: "UX Goal", value: "1 Daily Action Brief" },
      ],
    },
    github: "https://github.com/sid0803/heartbeat-system",
  },
};
