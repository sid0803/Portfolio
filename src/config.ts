export const config = {
    developer: {
        name: "Sandipan",
        fullName: "Sandipan Chakraborty",
        title: "AI Engineer\nVoice AI, LLMs & Python Backends",
        description: "AI engineer who has built real-time voice agents, LLM pipelines, and Python backends."
    },
    social: {
        github: "sid0803",
        email: "chakrabortysandipan133@gmail.com",
        location: "Kolkata, India"
    },
    about: {
        title: "About Me",
        description: "AI engineer who has built real-time voice agents and Python backends at two voice AI companies. Cut response time by 60% (4.5s to under 1800ms) on a speech-to-speech hospital receptionist. Hands-on with LiveKit SIP, retrieval (RAG) and performance profiling."
    },
    experiences: [
        {
            position: "AI/ML Developer",
            company: "TechLadder.ai",
            period: "Sep 2026 – Dec 2026",
            location: "Remote",
            description: "Built two-way LiveKit SIP telephony, profiled voice-agent performance bottlenecks, and shipped CRM and speech-to-speech integrations.",
            responsibilities: [
                "Built LiveKit SIP inbound calling across services, taking the platform from outbound-only to two-way calling; wrote its PRD.",
                "Profiled voice-agent CPU with py-spy, ruling out resampling and tracing about 44% of CPU on a test call to shadow-mode VAD models.",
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
            description: "Promoted from AI & Automation Engineer to own product requirements, call visibility, and voice quality improvements.",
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
            description: "Built Asha, a speech-to-speech AI hospital receptionist over Exotel SIP telephony with sub-1800ms latency.",
            responsibilities: [
                "Built Asha, a speech-to-speech AI hospital receptionist (FastAPI, AsyncIO, AWS Bedrock Nova Sonic, Exotel SIP) with under 1800ms caller-perceived latency.",
                "Cut response time by 60% (4.5s to under 1800ms) by trimming the prompt from 8,300 to 3,200 tokens and tuning voice activity detection.",
                "Added FAISS retrieval and rule-based emergency triage with human handoff."
            ],
            technologies: ["FastAPI", "AsyncIO", "AWS Bedrock", "Nova Sonic", "Exotel SIP", "FAISS", "VAD"]
        }
    ],
    projects: [
        {
            id: 1,
            title: "Opportunity Intelligence Engine (OIE)",
            category: "AI Agent / LLM",
            technologies: "Python, FastAPI, AWS Bedrock, React",
            image: "/oie.webp",
            description: "Autonomous lead-discovery agent that scores prospects with LLMs on intent, urgency, and budget and drafts personalized outreach.",
            github: "https://github.com/sid0803/Opportunity-Intelligence-Engine-OIE-"
        },
        {
            id: 2,
            title: "U-MEM: Document Intelligence and Memory System",
            category: "RAG / Semantic Search",
            technologies: "Python, FAISS, HDBSCAN, OCR",
            image: "/umem.webp",
            description: "Semantic document retrieval (RAG) with OCR, topic clustering, and vector search, giving sub-second retrieval.",
            github: "https://github.com/sid0803/U-MEM-Universal-Document-Intelligence-Memory-System"
        },
        {
            id: 3,
            title: "Heartbeat: Personal Intelligence System",
            category: "AI / Personal Intelligence",
            technologies: "Python, SQLite, Chrome Extension",
            image: "/heartbeat.webp",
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
            description: "Real-time voice agents, RAG & LLM pipelines",
            details: "Specializing in two-way LiveKit SIP telephony, speech-to-speech agents (AWS Bedrock Nova Sonic, Gemini, Cartesia, Sarvam), VAD tuning, RAG (FAISS), and CPU profiling with py-spy.",
            tools: ["LiveKit", "SIP", "Speech-to-Speech", "Cartesia", "Sarvam", "VAD", "py-spy", "LLMs", "Prompt Engineering", "RAG", "FAISS", "AWS Bedrock", "Gemini"]
        },
        design: {
            title: "PYTHON BACKENDS & CLOUD",
            description: "Async Python APIs, testing & AWS infrastructure",
            details: "Building FastAPI and AsyncIO services, REST APIs, query optimizations, OAuth/CRM adapters, Pytest suites, and AWS deployments across EC2, S3, and CloudWatch.",
            tools: ["Python", "FastAPI", "AsyncIO", "REST APIs", "MongoDB", "TypeScript", "SQLite", "React", "AWS (EC2, S3, CloudWatch)", "Git", "Pytest"]
        }
    }
};
