import { useEffect, useRef, useState } from "react";
import "./styles/TechStackNew.css";

interface TechItem {
  name: string;
  icon: string;
  url: string;
}

// Sandipan's AI Product & Technical stack from resume (pyramid: 7 -> 5 -> 4 -> 2)
const techStack: TechItem[][] = [
  // Row 1 - 7 items (Technical & Cloud)
  [
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", url: "https://python.org" },
    { name: "FastAPI", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg", url: "https://fastapi.tiangolo.com" },
    { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg", url: "https://postgresql.org" },
    { name: "DynamoDB", icon: "/icons/dynamodb.svg", url: "https://aws.amazon.com/dynamodb/" },
    { name: "AWS Bedrock", icon: "/icons/bedrock.svg", url: "https://aws.amazon.com/bedrock/" },
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", url: "https://react.dev" },
    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", url: "https://git-scm.com" },
  ],
  // Row 2 - 5 items (Voice Infra & Observability)
  [
    { name: "LiveKit", icon: "/icons/livekit.svg", url: "https://livekit.io" },
    { name: "SIP", icon: "/icons/sip.svg", url: "https://docs.livekit.io/sip/" },
    { name: "Exotel", icon: "/icons/cartesia.svg", url: "https://exotel.com" },
    { name: "AWS S3", icon: "/icons/aws-s3.svg", url: "https://aws.amazon.com/s3/" },
    { name: "CloudWatch", icon: "/icons/cloudwatch.svg", url: "https://aws.amazon.com/cloudwatch/" },
  ],
  // Row 3 - 4 items (Integrations & AI Systems)
  [
    { name: "Shopify", icon: "/icons/shopify.svg", url: "https://shopify.com" },
    { name: "Zoho CRM", icon: "/icons/zoho.svg", url: "https://www.zoho.com/crm/" },
    { name: "RAG / FAISS", icon: "/icons/rag.svg", url: "https://faiss.ai" },
    { name: "AI Guardrails", icon: "/icons/guardrails.svg", url: "https://aws.amazon.com/bedrock/guardrails/" },
  ],
  // Row 4 - 2 items (Product Craft)
  [
    { name: "PRDs & UAT", icon: "/icons/asyncio.svg", url: "https://www.productplan.com/glossary/product-requirements-document/" },
    { name: "Unit Economics", icon: "/icons/pyspy.svg", url: "https://www.ycombinator.com/library" },
  ],
];

const TechStackNew = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [loadVideo, setLoadVideo] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setLoadVideo(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setLoadVideo(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="techstack-new" ref={sectionRef}>
      {/* Video Background */}
      <div className="techstack-video-container">
        {loadVideo && (
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="techstack-video"
          >
            <source src="/video/video.webm" type="video/webm" />
          </video>
        )}
        {/* Dark Overlay */}
        <div className="techstack-overlay"></div>
      </div>

      {/* Content */}
      <div className="techstack-content">
        <h2>Product &amp; Tech Stack</h2>

        <div className="techstack-pyramid">
          {techStack.map((row, rowIndex) => (
            <div key={rowIndex} className="techstack-row">
              {row.map((tech, techIndex) => (
                <a
                  key={techIndex}
                  href={tech.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="techstack-item"
                  title={tech.name}
                  data-cursor="disable"
                >
                  <img
                    src={tech.icon}
                    alt={tech.name}
                    loading="lazy"
                    decoding="async"
                  />
                  <span>{tech.name}</span>
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechStackNew;
