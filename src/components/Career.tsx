import { useState } from "react";
import "./styles/Career.css";
import { config } from "../config";
import { CaseStudy, caseStudies } from "../data/caseStudies";
import ArchitectureModal, { ModalTab } from "./ArchitectureModal";

const getDisplayYear = (period: string) => {
  if (period.includes("Present") || period.includes("NOW")) return "NOW";
  if (period.includes(" - ")) return period.split(" - ")[0].split(" ").pop();
  if (period.includes(" – ")) return period.split(" – ")[0].split(" ").pop();
  return period;
};

const getExperienceStudy = (company: string, position: string): CaseStudy | null => {
  if (company.includes("TechLadder")) {
    return caseStudies["techladder-ai-ml-developer"];
  }
  if (company.includes("InDiiServe") && position.includes("Product Analyst")) {
    return caseStudies["indiiserve-product-analyst"];
  }
  if (company.includes("InDiiServe") && position.includes("AI & Automation")) {
    return caseStudies["indiiserve-asha-voice"];
  }
  return null;
};

const Career = () => {
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);
  const [activeTab, setActiveTab] = useState<ModalTab>("overview");

  const openStudy = (study: CaseStudy, tab: ModalTab = "overview") => {
    setActiveTab(tab);
    setActiveStudy(study);
  };

  return (
    <div className="career-section section-container" id="experience">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {config.experiences.map((exp, index) => {
            const study = getExperienceStudy(exp.company, exp.position);
            return (
              <div key={index} className="career-info-box">
                <div className="career-info-in">
                  <div className="career-role">
                    <h4>{exp.position}</h4>
                    <h5>{exp.company}</h5>
                  </div>
                  <h3>{getDisplayYear(exp.period)}</h3>
                </div>
                <div className="career-details">
                  <p style={{ marginBottom: "15px" }}>{exp.description}</p>
                  {exp.responsibilities && (
                    <ul style={{ paddingLeft: "20px", margin: 0 }}>
                      {exp.responsibilities.map((resp, i) => (
                        <li
                          key={i}
                          style={{
                            fontSize: "13px",
                            fontWeight: 300,
                            lineHeight: "20px",
                            marginBottom: "8px",
                            opacity: 0.8,
                          }}
                        >
                          {resp}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginTop: "15px",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "12px",
                        color: "var(--accentColor)",
                        opacity: 0.9,
                      }}
                    >
                      {exp.period}
                      {exp.location ? ` • ${exp.location}` : ""}
                    </div>
                    {study && (
                      <button
                        type="button"
                        onClick={() => openStudy(study, "overview")}
                        data-cursor="disable"
                        style={{
                          fontSize: "12px",
                          padding: "6px 12px",
                          borderRadius: "6px",
                          backgroundColor: "rgba(194, 164, 255, 0.14)",
                          border: "1px solid rgba(194, 164, 255, 0.4)",
                          color: "#ffffff",
                          cursor: "pointer",
                          fontFamily: "inherit",
                        }}
                      >
                        Read Case Study &amp; PRD ↗
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <ArchitectureModal
        study={activeStudy}
        initialTab={activeTab}
        onClose={() => setActiveStudy(null)}
      />
    </div>
  );
};

export default Career;
