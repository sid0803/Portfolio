import { useState } from "react";
import { Link } from "react-router-dom";
import { config } from "../config";
import { CaseStudy, caseStudies } from "../data/caseStudies";
import ArchitectureModal from "../components/ArchitectureModal";
import "./MyWorks.css";

const MyWorks = () => {
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);

  return (
    <div className="myworks-page">
      <div className="myworks-header">
        <Link to="/" className="back-button" data-cursor="disable">
          ← Back to Home
        </Link>
        <h1>
          All <span>Works</span>
        </h1>
        <p>A collection of my Voice AI, LLM, and backend systems</p>
      </div>

      <div className="myworks-grid">
        {config.projects.map((project, index) => {
          const study = caseStudies[`project-${project.id}`];
          return (
            <div className="myworks-card" key={project.id} data-cursor="disable">
              <div className="myworks-card-number">0{index + 1}</div>
              <div className="myworks-card-image">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="myworks-card-info">
                <h3>{project.title}</h3>
                <p className="myworks-card-category">{project.category}</p>
                <p className="myworks-card-description">{project.description}</p>
                <p className="myworks-card-tech">{project.technologies}</p>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "10px",
                    marginTop: "14px",
                  }}
                >
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-block",
                        color: "#ffffff",
                        backgroundColor: "rgba(196, 129, 255, 0.2)",
                        padding: "8px 14px",
                        borderRadius: "6px",
                        textDecoration: "none",
                        fontSize: "13px",
                        fontWeight: 500,
                        border: "1px solid rgba(196, 129, 255, 0.4)",
                      }}
                    >
                      View on GitHub ↗
                    </a>
                  )}
                  {study && (
                    <button
                      type="button"
                      onClick={() => setActiveStudy(study)}
                      style={{
                        color: "#c2a4ff",
                        backgroundColor: "rgba(255, 255, 255, 0.05)",
                        padding: "8px 14px",
                        borderRadius: "6px",
                        fontSize: "13px",
                        fontWeight: 500,
                        border: "1px solid rgba(255, 255, 255, 0.2)",
                        cursor: "pointer",
                        fontFamily: "inherit",
                      }}
                    >
                      Architecture & Metrics ↗
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <ArchitectureModal
        study={activeStudy}
        onClose={() => setActiveStudy(null)}
      />
    </div>
  );
};

export default MyWorks;
