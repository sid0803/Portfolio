import { useEffect, useRef, useState } from "react";
import "./styles/TechStackNew.css";

interface TechItem {
  name: string;
  icon: string;
  url: string;
}

// Sandipan's exact tech stack from resume (pyramid: 7 -> 5 -> 4 -> 2)
const techStack: TechItem[][] = [
  // Row 1 - 7 items (Backend & Project Stack)
  [
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", url: "https://python.org" },
    { name: "FastAPI", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg", url: "https://fastapi.tiangolo.com" },
    { name: "AsyncIO", icon: "/icons/asyncio.svg", url: "https://docs.python.org/3/library/asyncio.html" },
    { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", url: "https://typescriptlang.org" },
    { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", url: "https://mongodb.com" },
    { name: "SQLite", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg", url: "https://sqlite.org" },
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", url: "https://react.dev" },
  ],
  // Row 2 - 5 items (Cloud & Tools)
  [
    { name: "AWS EC2", icon: "/icons/aws-ec2.svg", url: "https://aws.amazon.com/ec2/" },
    { name: "AWS S3", icon: "/icons/aws-s3.svg", url: "https://aws.amazon.com/s3/" },
    { name: "CloudWatch", icon: "/icons/cloudwatch.svg", url: "https://aws.amazon.com/cloudwatch/" },
    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", url: "https://git-scm.com" },
    { name: "Pytest", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytest/pytest-original.svg", url: "https://docs.pytest.org" },
  ],
  // Row 3 - 4 items (Voice AI & Profiling)
  [
    { name: "LiveKit", icon: "/icons/livekit.svg", url: "https://livekit.io" },
    { name: "SIP", icon: "/icons/sip.svg", url: "https://docs.livekit.io/sip/" },
    { name: "Cartesia", icon: "/icons/cartesia.svg", url: "https://cartesia.ai" },
    { name: "py-spy", icon: "/icons/pyspy.svg", url: "https://github.com/benfred/py-spy" },
  ],
  // Row 4 - 2 items (AI/ML & Retrieval)
  [
    { name: "AWS Bedrock", icon: "/icons/bedrock.svg", url: "https://aws.amazon.com/bedrock/" },
    { name: "Gemini & FAISS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg", url: "https://ai.google.dev" },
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
        <h2>Tech Stack</h2>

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
