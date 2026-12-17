export interface KpiStat {
  value: string;
  label: string;
  sub?: string;
}

export interface ComparisonBar {
  title: string;
  rows: {
    label: string;
    value: string;
    percent: number;
    tone: "warn" | "good" | "neutral";
  }[];
  takeaway: string;
}

export interface DecisionBlock {
  decision: string;
  rationale: string;
  nonGoals: string[];
}

export interface PrdRow {
  priority: "P0" | "P1";
  capability: string;
  spec: string;
  acceptance: string;
}

export interface CaseStudy {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  tlDr: string;
  kpis: KpiStat[];
  comparison?: ComparisonBar;
  decision: DecisionBlock;
  flow: string[];
  prdSummary: {
    problem: string;
    targetUsers: string;
    successTarget: string;
  };
  prdRows: PrdRow[];
  github?: string;
}

export const caseStudies: Record<string, CaseStudy> = {
  "techladder-ai-ml-developer": {
    id: "techladder-ai-ml-developer",
    badge: "PRD • RCA • Integrations",
    title: "Two-Way SIP Calling & Call Disposition Fix",
    subtitle: "TechLadder.ai • AI Developer (Product & Engineering Scope) • Sep–Dec 2026",
    tlDr:
      "Authored the PRD and shipped inbound LiveKit SIP calling to make the platform two-way, closed a 43-point call disposition drop-off via root-cause analysis, and unblocked concurrency below 5 calls.",
    kpis: [
      { value: "1 → 2-Way", label: "Calling Mode", sub: "Inbound + Outbound SIP" },
      { value: "73% → 30%", label: "Disposition Gap", sub: "Diagnosed & fixed" },
      { value: "51 → 1", label: "Batch DB Queries", sub: "+ analytics OOM fix" },
      { value: "246", label: "Passing Tests", sub: "Shopify + Zoho CRM" },
    ],
    comparison: {
      title: "Root-Cause Diagnostic: Call Connectivity vs. Dispositioning",
      rows: [
        {
          label: "Calls Connected to Agent",
          value: "~73%",
          percent: 73,
          tone: "neutral",
        },
        {
          label: "Calls Properly Dispositioned (Pre-Fix)",
          value: "~30%",
          percent: 30,
          tone: "warn",
        },
      ],
      takeaway:
        "73% connectivity wasn't a telephony problem—calls were failing clean outcome logging at teardown. Fixing disposition handling closed the reporting blind spot without touching dialer spend.",
    },
    decision: {
      decision:
        "Fix root-cause CPU & query bottlenecks (shadow VAD models + 51→1 queries) and gate CRM write-backs on explicit consent, instead of scaling up server instances.",
      rationale:
        "Profiling with py-spy showed ~44% of CPU on a single test call went to shadow-mode voice detection models. Adding compute would have hidden the bug and inflated unit cost; removing the bottleneck unblocked the 5-call concurrency target directly.",
      nonGoals: [
        "Silent CRM write-back without logged caller consent",
        "Horizontal scaling before fixing analytics OOM crashes",
      ],
    },
    flow: [
      "Inbound SIP Trunk",
      "LiveKit Agent Session",
      "Consent Check",
      "Shopify / Zoho Write-Back",
      "Call Disposition Log",
    ],
    prdSummary: {
      problem:
        "Enterprise clients needed inbound support callbacks alongside outbound campaigns, deterministic call outcome tracking, and compliant CRM syncing.",
      targetUsers: "Customer support ops teams using Shopify & Zoho CRM",
      successTarget: "2-way SIP calling live, 5+ concurrent calls unblocked, verified consent audit trail",
    },
    prdRows: [
      {
        priority: "P0",
        capability: "Inbound SIP Calling",
        spec: "Provision inbound SIP routing across services so callers reach the same voice-agent stack as outbound calls.",
        acceptance: "PRD signed off; two-way inbound + outbound calls verified end-to-end.",
      },
      {
        priority: "P0",
        capability: "Call Disposition Reliability",
        spec: "Ensure connected calls (~73%) reliably record final disposition instead of dropping (~30% baseline).",
        acceptance: "Root causes isolated on live customer agent and fixes shipped.",
      },
      {
        priority: "P0",
        capability: "Consent-Gated CRM Sync",
        spec: "Integrate Shopify and Zoho CRM with explicit customer consent checks before automatic write-back.",
        acceptance: "246 automated tests passing across consent and write-back paths.",
      },
      {
        priority: "P1",
        capability: "Concurrency & API Stability",
        spec: "Resolve CPU contention below 5 concurrent calls, eliminate analytics OOM crashes, and optimize batch listing.",
        acceptance: "~44% CPU traced to shadow VAD; batch DB queries cut from 51 to 1.",
      },
    ],
  },
  "indiiserve-product-analyst": {
    id: "indiiserve-product-analyst",
    badge: "Requirements • UAT • Rollout",
    title: "Asha Production Rollout & Call Visibility Portal",
    subtitle: "InDiiServe Solutions • Product Analyst (Promoted) • Aug–Sep 2026",
    tlDr:
      "Took Asha from initial build to 3 paying hospital clients generating ~6,000 call minutes/month by running end-user UAT and giving clients per-call transparency.",
    kpis: [
      { value: "3", label: "Hospital Customers", sub: "Production rollout" },
      { value: "~6,000", label: "Call Min / Month", sub: "Live patient traffic" },
      { value: "100%", label: "Per-Call Visibility", sub: "Client web portal" },
      { value: "End-User", label: "UAT Protocol", sub: "Live phone testing" },
    ],
    decision: {
      decision:
        "Ship a client-facing website showing every call's details and run manual end-user UAT phone calls instead of relying on offline transcript spot-checks.",
      rationale:
        "Hospital administrators won't trust an opaque voice bot with patients. Showing every call's details built client trust to close 3 customers, while calling the agent like a real patient exposed barge-in and latency issues that logs alone missed.",
      nonGoals: [
        "Fully automated QA scoring without human ear-testing on real PSTN/SIP lines",
        "Hiding failed or escalated calls from client dashboards",
      ],
    },
    flow: [
      "Hospital Stakeholder Discovery",
      "Eng Spec & Delivery",
      "Live End-User Phone UAT",
      "Barge-In & Prompt Tuning",
      "Client Call Portal",
    ],
    prdSummary: {
      problem:
        "Clients needed proof of call quality before trusting an AI receptionist with live patients, plus a fast feedback loop to fix awkward barge-in and phrasing.",
      targetUsers: "Hospital clinic managers & operations leads",
      successTarget: "Validate production requirements, win client trust, sustain live monthly call volume",
    },
    prdRows: [
      {
        priority: "P0",
        capability: "Requirements Validation",
        spec: "Gather hospital front-desk edge cases from clients, write specs, and deliver with engineering.",
        acceptance: "Onboarded 3 customers running ~6,000 call minutes per month.",
      },
      {
        priority: "P0",
        capability: "Client Call Details Website",
        spec: "Provide a client-facing portal displaying every call's details for operational oversight.",
        acceptance: "Shipped live portal used by clients to inspect call outcomes.",
      },
      {
        priority: "P0",
        capability: "End-User UAT & Barge-In Tuning",
        spec: "Call agents directly as an end user; feed latency, barge-in, and phrasing bugs back into fixes.",
        acceptance: "Measured improvements in latency, barge-in handling, and response quality.",
      },
    ],
  },
  "indiiserve-asha-voice": {
    id: "indiiserve-asha-voice",
    badge: "0→1 Product • Guardrails • Unit Economics",
    title: "Asha: Multilingual AI Hospital Receptionist",
    subtitle: "InDiiServe Solutions • AI & Automation Engineer • Feb–Jul 2026",
    tlDr:
      "Designed 5 patient user journeys, cut caller-perceived latency 60% (4.5s → 1.8s), built a deterministic pre-LLM emergency guardrail, and modeled unit economics at ~INR 10 per 5-min call.",
    kpis: [
      { value: "4.5s → 1.8s", label: "Caller Latency", sub: "60% faster response" },
      { value: "~INR 10", label: "Per 5-Min Call", sub: "Unit economics" },
      { value: "5", label: "Patient Journeys", sub: "End-to-end flows" },
      { value: "~2,000", label: "RAG Entries", sub: "15 specialties • 3 langs" },
    ],
    comparison: {
      title: "Latency Optimization: Prompt Redesign + Turn-Taking",
      rows: [
        {
          label: "Before (8,300-token prompt + default turn-taking)",
          value: "4.5s",
          percent: 100,
          tone: "warn",
        },
        {
          label: "After (3,200-token prompt + tuned turn-taking)",
          value: "1.8s",
          percent: 40,
          tone: "good",
        },
      ],
      takeaway:
        "Cutting 5,100 prompt tokens (8.3K → 3.2K) alongside turn-taking tuning shaved 2.7s off every turn—bringing conversational pacing into natural phone-call territory.",
    },
    decision: {
      decision:
        "Put a deterministic symptom-screening guardrail in front of the LLM with direct human handoff, rather than asking the LLM in the prompt to decide medical urgency.",
      rationale:
        "Prompt-only safety rules can drift or hallucinate under Hinglish/noisy audio and add reasoning latency. Pre-LLM screening guarantees high-risk symptoms escalate to a human operator every time.",
      nonGoals: [
        "AI medical diagnosis or triage advice beyond deterministic escalation",
        "Keeping complex multi-page policy dumps inside the live system prompt",
      ],
    },
    flow: [
      "Caller (EN / HI / Hinglish)",
      "Pre-LLM Symptom Guardrail",
      "Human Escalation (if high-risk)",
      "3.2K-Tok Prompt + 2K-Entry RAG",
      "Appointment / FAQ / Report Flow",
    ],
    prdSummary: {
      problem:
        "Hospital front desks dropped calls during peak hours, 4.5s AI latency broke conversation flow, and medical safety + per-call cost needed hard guarantees before rollout.",
      targetUsers: "Patients calling in English, Hindi, or Hinglish + hospital reception staff",
      successTarget: "Sub-2s latency, zero unescalated high-risk symptoms, viable per-call cost",
    },
    prdRows: [
      {
        priority: "P0",
        capability: "5 Core Patient Journeys",
        spec: "Support appointments, doctor availability, FAQs, report tracking, and emergency escalation.",
        acceptance: "All 5 journeys shipped across 15 medical specialties (~2,000 entries).",
      },
      {
        priority: "P0",
        capability: "Pre-LLM Safety Guardrail",
        spec: "Screen utterances for high-risk symptoms before LLM generation and transfer to a human operator.",
        acceptance: "Verified deterministic handoff prior to model response.",
      },
      {
        priority: "P0",
        capability: "Latency Budget (< 2.0s)",
        spec: "Trim prompt 8,300 → 3,200 tokens and refine voice turn-taking.",
        acceptance: "Caller-perceived latency reduced 60% from 4.5s to 1.8s.",
      },
      {
        priority: "P1",
        capability: "Unit Economics & Rollout Docs",
        spec: "Model per-call cost and document telephony integration for client onboarding.",
        acceptance: "Modeled at ~INR 10 per 5-minute call with rollout integration guide.",
      },
    ],
  },
  "project-1": {
    id: "project-1",
    badge: "0→1 AI Product",
    title: "Opportunity Intelligence Engine (OIE)",
    subtitle: "Lead Discovery & Prospect Scoring Agent • Python, FastAPI, AWS Bedrock, React",
    tlDr:
      "Turns raw market signals into ranked sales prospects scored on intent, urgency, and budget, paired with editable outreach drafts.",
    kpis: [
      { value: "3 Axes", label: "Scoring Rubric", sub: "Intent • Urgency • Budget" },
      { value: "Bedrock", label: "LLM Scoring", sub: "FastAPI backend" },
      { value: "React", label: "Review UI", sub: "Human-approved drafts" },
    ],
    decision: {
      decision:
        "Force a 3-axis qualification score (intent, urgency, budget) + human draft review instead of blind auto-sending cold emails.",
      rationale:
        "Sales teams distrust black-box 'hot lead' scores and won't risk domain reputation on unreviewed AI emails. Explicit scoring criteria make prioritization explainable.",
      nonGoals: [
        "Autonomous unattended email blasting without human sign-off",
      ],
    },
    flow: [
      "Public Signals",
      "FastAPI Pipeline",
      "Bedrock 3-Axis Score",
      "Outreach Draft",
      "React Review Queue",
    ],
    prdSummary: {
      problem: "Outbound teams waste time researching unqualified leads manually.",
      targetUsers: "Founders & B2B growth teams",
      successTarget: "Ranked prospect queue with transparent intent/urgency/budget rationale",
    },
    prdRows: [
      {
        priority: "P0",
        capability: "3-Axis Prospect Scoring",
        spec: "Score discovered accounts on intent, urgency, and budget using AWS Bedrock.",
        acceptance: "Every surfaced lead includes structured scores + personalized draft.",
      },
      {
        priority: "P1",
        capability: "Human-in-the-Loop Outreach UI",
        spec: "Surface ranked leads and editable drafts in a React workspace.",
        acceptance: "End-to-end FastAPI → Bedrock → React workflow live.",
      },
    ],
    github: "https://github.com/sid0803/Opportunity-Intelligence-Engine-OIE-",
  },
  "project-2": {
    id: "project-2",
    badge: "Search & RAG Product",
    title: "U-MEM: Document Intelligence and Memory System",
    subtitle: "Semantic Document Search • Python, FAISS, HDBSCAN, OCR",
    tlDr:
      "Lets users search scanned and unstructured documents by meaning rather than exact keywords, returning matches in under a second.",
    kpis: [
      { value: "< 1s", label: "Query Latency", sub: "FAISS vector search" },
      { value: "OCR", label: "Scanned Docs", sub: "Unstructured ingestion" },
      { value: "HDBSCAN", label: "Auto-Clustering", sub: "Topic grouping" },
    ],
    decision: {
      decision:
        "Pair HDBSCAN unsupervised clustering with FAISS indexing instead of flat chunk search alone.",
      rationale:
        "Users don't always know what folders or keywords exist in large document dumps; automatic topic clusters make corpus exploration fast alongside sub-second semantic lookup.",
      nonGoals: [
        "Manual folder tagging required before search works",
      ],
    },
    flow: [
      "PDF / Scan Upload",
      "OCR Text Extraction",
      "Embeddings",
      "HDBSCAN Clusters",
      "FAISS Search (<1s)",
    ],
    prdSummary: {
      problem: "Keyword search misses relevant context across scanned PDFs and messy doc archives.",
      targetUsers: "Researchers, analysts & knowledge workers",
      successTarget: "Sub-second meaning-based retrieval across OCR-processed files",
    },
    prdRows: [
      {
        priority: "P0",
        capability: "OCR + Semantic RAG Retrieval",
        spec: "Extract text via OCR, embed chunks, and index in FAISS for natural-language search.",
        acceptance: "Sub-second semantic retrieval across indexed documents.",
      },
      {
        priority: "P1",
        capability: "Unsupervised Topic Grouping",
        spec: "Cluster document embeddings automatically via HDBSCAN.",
        acceptance: "Related documents grouped into coherent topic clusters.",
      },
    ],
    github: "https://github.com/sid0803/U-MEM-Universal-Document-Intelligence-Memory-System",
  },
  "project-3": {
    id: "project-3",
    badge: "Productivity Product",
    title: "Heartbeat: Personal Intelligence System",
    subtitle: "Multi-Workspace Daily Action Brief • Python, SQLite, Chrome Extension",
    tlDr:
      "Pulls noisy signals across 5 daily work tools into one local prioritized action brief inside a Chrome Extension.",
    kpis: [
      { value: "5", label: "Workspaces", sub: "Slack, Gmail, GH, Notion, Cal" },
      { value: "1", label: "Daily Brief", sub: "Prioritized actions" },
      { value: "SQLite", label: "Local Storage", sub: "Fast & private" },
    ],
    decision: {
      decision:
        "Store aggregated signals locally in SQLite and deliver a single Chrome Extension brief instead of adding yet another web dashboard tab.",
      rationale:
        "Busy builders ignore separate inbox apps. Living in a Chrome Extension with local SQLite keeps latency instant and reduces notification fatigue.",
      nonGoals: [
        "Real-time push alert spam mirroring existing Slack/email pings",
      ],
    },
    flow: [
      "Slack + Gmail + GitHub",
      "Notion + Calendar",
      "Python Aggregator",
      "Local SQLite",
      "Chrome Extension Brief",
    ],
    prdSummary: {
      problem: "Important action items get buried across 5 fragmented communication tools.",
      targetUsers: "Founders, PMs & engineers managing multiple streams",
      successTarget: "Consolidate 5 signal sources into 1 daily prioritized brief",
    },
    prdRows: [
      {
        priority: "P0",
        capability: "5-Source Signal Aggregation",
        spec: "Ingest Slack, Gmail, GitHub, Notion, and Calendar activity into SQLite.",
        acceptance: "All 5 sources consolidated into one prioritized daily brief.",
      },
      {
        priority: "P1",
        capability: "Chrome Extension Surface",
        spec: "Display the prioritized action brief directly in the browser.",
        acceptance: "Lightweight extension rendering daily action items.",
      },
    ],
    github: "https://github.com/sid0803/heartbeat-system",
  },
};
