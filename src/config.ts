export const config = {
    developer: {
        name: "Sandipan",
        fullName: "Sandipan Chakraborty",
        title: "AI Engineer\nVoice AI & Python Backends",
        description: "AI engineer building real-time, voice-first agents, LiveKit SIP telephony, and Python backends."
    },
    social: {
        github: "sid0803",
        email: "chakrabortysandipan133@gmail.com",
        location: "Kolkata, India"
    },
    about: {
        title: "About Me",
        description: "AI engineer building real-time, voice-first agents and Python backends at two voice AI companies. Took a LiveKit platform from outbound-only to two-way SIP calling, and cut response time by 60% (4.5s to under 1800ms) on a speech-to-speech hospital receptionist. Experienced in profiling live call systems, testing fixes with Pytest, and building every project with AI coding assistants (Claude Code, ChatGPT, Gemini and others)."
    },
    experiences: [
        {
            position: "AI/ML Developer",
            company: "TechLadder.ai",
            period: "Sep 2026 – Dec 2026",
            location: "Remote",
            description: "Built two-way LiveKit SIP telephony, profiled live voice-agent bottlenecks, and shipped CRM and speech-to-speech integrations.",
            responsibilities: [
                "Built LiveKit SIP inbound calling across services, taking the platform from outbound-only to two-way calling; wrote its PRD.",
                "Investigated why concurrent calls stalled below the target of 5; profiled voice-agent CPU with py-spy, ruling out resampling and tracing about 44% of CPU on a test call to shadow-mode VAD models.",
                "Removed 105K–132K redundant events across three development calls using an observer proxy.",
                "Improved APIs in testing: cut batch-listing queries from 51 to 1, fixed analytics out-of-memory crashes, and added cursor pagination.",
                "Built Shopify and Zoho CRM adapters (OAuth 2.0, consent gating, CRM write-back) with 246 passing tests.",
                "Integrated Gemini speech-to-speech and Cartesia voices.",
                "Investigated a customer-facing agent with about 73% connectivity but only about 30% properly dispositioned calls, and implemented fixes."
            ],
            technologies: ["LiveKit", "SIP", "Python", "FastAPI", "py-spy", "Gemini", "Cartesia", "VAD", "OAuth 2.0", "Pytest"]
        },
        {
            position: "Product Analyst",
            company: "InDiiServe Solutions Pvt. Ltd.",
            period: "Aug 2026 – Sep 2026",
            location: "Kolkata, India",
            description: "Promoted from AI & Automation Engineer to lead requirements, call observability, and voice quality iteration.",
            responsibilities: [
                "Gathered and validated requirements for a production healthcare voice agent and delivered them with the tech team.",
                "Built a client-facing website showing the details of every call.",
                "Improved the voice agent's responses using call feedback."
            ],
            technologies: ["Voice AI", "Product Requirements", "Call Analytics", "Healthcare AI"]
        },
        {
            position: "AI & Automation Engineer",
            company: "InDiiServe Solutions Pvt. Ltd.",
            period: "Feb 2026 – Jul 2026",
            location: "Kolkata, India",
            description: "Engineered Asha, a multilingual speech-to-speech AI hospital receptionist over Exotel PSTN/SIP telephony.",
            responsibilities: [
                "Built Asha, a multilingual speech-to-speech AI hospital receptionist (FastAPI, AsyncIO, AWS Bedrock Nova Sonic, Exotel PSTN/SIP) with under 1800ms caller-perceived latency.",
                "Cut response time by 60% (4.5s to under 1800ms) by trimming the prompt from 8,300 to 3,200 tokens and tuning voice activity detection.",
                "Added FAISS retrieval and rule-based emergency triage with human handoff.",
                "Documented the architecture, per-call cost model, and phone-number integration guides for the client rollout."
            ],
            technologies: ["FastAPI", "AsyncIO", "AWS Bedrock", "Nova Sonic", "Exotel", "SIP", "FAISS", "VAD"]
        }
    ],
    projects: [
        {
            id: 1,
            title: "Opportunity Intelligence Engine (OIE)",
            category: "AI Agent / LLM",
            technologies: "Python, FastAPI, AWS Bedrock, React",
            image: "/oie.png",
            description: "Autonomous lead-discovery agent that scores prospects with LLMs on intent, urgency, and budget and drafts personalized outreach.",
            github: "https://github.com/sid0803/Opportunity-Intelligence-Engine-OIE-"
        },
        {
            id: 2,
            title: "U-MEM: Document Intelligence and Memory System",
            category: "RAG / Semantic Search",
            technologies: "Python, FAISS, HDBSCAN, OCR",
            image: "/umem.png",
            description: "Semantic document retrieval (RAG) with OCR, topic clustering, and vector search, giving sub-second retrieval.",
            github: "https://github.com/sid0803/U-MEM-Universal-Document-Intelligence-Memory-System"
        },
        {
            id: 3,
            title: "Heartbeat: Personal Intelligence System",
            category: "AI / Personal Intelligence",
            technologies: "Python, SQLite, Chrome Extension",
            image: "/heartbeat.png",
            description: "Aggregates Slack, Gmail, GitHub, Notion, and Calendar signals into one prioritized daily action brief.",
            github: "https://github.com/sid0803/heartbeat-system"
        }
    ],
    education: [
        {
            degree: "B.Tech, Computer Science and Business Systems",
            institution: "Techno International Newtown (MAKAUT)",
            period: "Aug 2022 – Jul 2026",
            location: "Kolkata, WB",
            details: "CGPA: 7.44 / 10"
        }
    ],
    contact: {
        email: "chakrabortysandipan133@gmail.com",
        github: "https://github.com/sid0803",
        linkedin: "https://linkedin.com/in/sandipan-chakraborty-",
        twitter: "https://x.com/",
        facebook: "https://facebook.com/",
        instagram: "https://instagram.com/"
    },
    skills: {
        develop: {
            title: "VOICE AI & LLMS",
            description: "Real-time speech agents & intelligent pipelines",
            details: "Specializing in two-way LiveKit SIP telephony, speech-to-speech agents (AWS Bedrock Nova Sonic, Gemini, Cartesia, Sarvam), VAD tuning, RAG (FAISS), and AI-assisted development.",
            tools: ["LiveKit", "SIP", "Exotel", "Speech-to-Speech", "Cartesia", "Sarvam", "VAD", "py-spy", "AWS Bedrock", "Gemini", "RAG", "FAISS"]
        },
        design: {
            title: "PYTHON BACKENDS & CLOUD",
            description: "Production APIs, profiling & AWS infrastructure",
            details: "Building async FastAPI backends, OAuth/CRM webhooks, cursor-paginated databases, Pytest test suites, and AWS deployments across EC2, S3, CloudWatch, and Docker.",
            tools: ["Python", "FastAPI", "AsyncIO", "REST APIs", "Webhooks", "PostgreSQL", "MongoDB", "TypeScript", "AWS (EC2, S3, CloudWatch)", "Docker", "Linux", "Pytest"]
        }
    }
};
