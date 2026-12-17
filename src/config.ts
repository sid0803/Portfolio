export const config = {
    developer: {
        name: "Sandipan",
        fullName: "Sandipan Chakraborty",
        title: "AI Product Analyst\nVoice AI, LLMs & 0→1 Products",
        description: "AI product professional taking production voice AI and LLM products from requirements gathering and PRDs to deployment."
    },
    social: {
        github: "sid0803",
        email: "chakrabortysandipan133@gmail.com",
        location: "Kolkata, India"
    },
    about: {
        title: "About Me",
        description: "AI product professional with about a year of experience taking production voice AI and LLM products from requirements gathering and PRDs to deployment. Reduced caller-perceived latency on a hospital AI agent by 60% (4.5s to 1.8s), designed human-in-the-loop escalation for medical emergencies, and built inbound calling to take a calling platform from outbound-only to two-way. Pairs product analysis, root-cause investigation and unit economics with hands-on engineering depth (Python, FastAPI, AWS, LiveKit), so requirements are grounded in what can actually be built."
    },
    experiences: [
        {
            position: "AI Developer (Product & Engineering Scope)",
            company: "TechLadder.ai",
            period: "Sep 2026 – Dec 2026",
            location: "Remote",
            description: "Owned PRD authoring, root-cause analysis, consent-gated CRM integrations, and concurrency scalability investigations.",
            responsibilities: [
                "Wrote the PRD and built inbound calling across services, translating product requirements into a feature that takes the platform from outbound-only to two-way calling.",
                "Performed root-cause analysis on a customer-facing AI agent where ~73% of calls connected but only ~30% were properly dispositioned, and implemented fixes.",
                "Delivered Shopify and Zoho CRM integrations with customer consent controls and automatic CRM write-back, backed by 246 passing tests.",
                "Investigated a scalability blocker below the target of 5 concurrent calls, tracing ~44% of CPU on a test call to shadow-mode voice detection models; in testing, fixed analytics out-of-memory crashes and cut batch-listing database queries from 51 to 1."
            ],
            technologies: ["PRD Authoring", "Root-Cause Analysis", "LiveKit SIP", "Shopify", "Zoho CRM", "Consent Controls", "Python", "FastAPI"]
        },
        {
            position: "Product Analyst",
            company: "InDiiServe Solutions Pvt. Ltd.",
            period: "Aug 2026 – Sep 2026",
            location: "Kolkata, India",
            description: "Promoted from AI & Automation Engineer to lead requirements, UAT, client visibility, and product adoption (~6,000 call min/month across 3 customers).",
            responsibilities: [
                "Gathered and validated requirements for Asha, a production AI hospital receptionist, and delivered them with the tech team; gained 3 customers, with ~6,000 call minutes per month.",
                "Built a client-facing website showing every call's details.",
                "Conducted user acceptance testing by calling agents as an end user, and improved latency, barge-in handling, call handling and responses using findings and call feedback."
            ],
            technologies: ["Requirements Gathering", "UAT", "Call Analytics", "Barge-in Handling", "Stakeholder Delivery"]
        },
        {
            position: "AI & Automation Engineer",
            company: "InDiiServe Solutions Pvt. Ltd.",
            period: "Feb 2026 – Jul 2026",
            location: "Kolkata, India",
            description: "Designed patient user journeys, AI safety guardrails, multilingual retrieval, and unit economics for Asha.",
            responsibilities: [
                "Developed 5 end-to-end user journeys for patients: appointments, doctor availability, FAQs, report tracking and emergency escalation.",
                "Cut caller-perceived response time 60%, from 4.5s to 1.8s, through prompt redesign (8,300 to 3,200 tokens) and turn-taking improvements.",
                "Designed a safety guardrail that screens for high-risk symptoms before the LLM responds and hands the caller to a human operator.",
                "Enabled English, Hindi and Hinglish conversations, with retrieval over ~2,000 entries across 15 medical specialties.",
                "Modeled unit economics at ~INR 10 per 5-minute call and wrote integration documentation for client rollout."
            ],
            technologies: ["User Journeys", "AI Guardrails", "Human-in-the-Loop", "Unit Economics", "Prompt Redesign", "AWS Bedrock", "Exotel"]
        }
    ],
    projects: [
        {
            id: 1,
            title: "Opportunity Intelligence Engine (OIE)",
            category: "AI Product / Lead Intelligence",
            technologies: "Python, FastAPI, AWS Bedrock, React",
            image: "/oie.webp",
            description: "AI lead-discovery agent that scores prospects on intent, urgency and budget and drafts personalized outreach.",
            github: "https://github.com/sid0803/Opportunity-Intelligence-Engine-OIE-"
        },
        {
            id: 2,
            title: "U-MEM: Document Intelligence and Memory System",
            category: "AI Product / Semantic Search",
            technologies: "Python, FAISS, HDBSCAN, OCR",
            image: "/umem.webp",
            description: "Lets users search their documents by meaning using OCR and RAG, with sub-second retrieval.",
            github: "https://github.com/sid0803/U-MEM-Universal-Document-Intelligence-Memory-System"
        },
        {
            id: 3,
            title: "Heartbeat: Personal Intelligence System",
            category: "AI Product / Signal Aggregation",
            technologies: "Python, SQLite, Chrome Extension",
            image: "/heartbeat.webp",
            description: "Turns Slack, Gmail, GitHub, Notion and Calendar signals into one prioritized daily action brief.",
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
            title: "PRODUCT & ANALYSIS",
            description: "Taking AI products from PRDs & UAT to adoption",
            details: "Leading requirements gathering, PRDs, user journeys, UAT, root-cause call analysis, disposition tracking, and unit economics across engineering, clients, and stakeholders.",
            tools: ["Requirements Gathering", "PRDs", "Product Delivery", "User Journeys", "UAT", "Root-Cause Analysis", "Call-Data Analysis", "Disposition Tracking", "Unit Economics", "Technical Docs"]
        },
        design: {
            title: "AI PRODUCT & TECH",
            description: "Voice AI, guardrails, RAG & platform integrations",
            details: "Designing human-in-the-loop safety guardrails, RAG retrieval, and latency optimizations backed by Python, FastAPI, PostgreSQL, DynamoDB, AWS, LiveKit SIP, and CRM integrations.",
            tools: ["Agentic AI", "Voice Agents", "AI Guardrails", "Human-in-the-Loop", "RAG", "Prompt Engineering", "Python", "FastAPI", "PostgreSQL", "DynamoDB", "AWS Bedrock", "LiveKit", "SIP", "Shopify", "Zoho CRM", "Exotel"]
        }
    }
};
