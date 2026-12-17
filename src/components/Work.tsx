import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { config } from "../config";
import { CaseStudy, caseStudies } from "../data/caseStudies";
import ArchitectureModal from "./ArchitectureModal";

gsap.registerPlugin(ScrollTrigger);

const Work = () => {
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);

  useEffect(() => {
    // Disable pinning on mobile to allow scrolling
    if (window.innerWidth <= 768) return;

    let translateX = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      if (box.length === 0) return;
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      const padding = parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`,
        scrub: 1,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        id: "work",
        invalidateOnRefresh: true,
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    // Refresh ScrollTrigger after layout settles
    ScrollTrigger.refresh();

    // Clean up
    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {config.projects.slice(0, 5).map((project, index) => {
            const study = caseStudies[`project-${project.id}`];
            return (
              <div className="work-box" key={project.id}>
                <div className="work-info">
                  <div className="work-title">
                    <h3>0{index + 1}</h3>

                    <div>
                      <h4>{project.title}</h4>
                      <p>{project.category}</p>
                    </div>
                  </div>
                  <h4>Tools and features</h4>
                  <p>{project.technologies}</p>
                  <p
                    style={{
                      marginTop: "10px",
                      fontSize: "13px",
                      lineHeight: "1.45",
                      color: "rgba(255, 255, 255, 0.78)",
                    }}
                  >
                    {project.description}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "10px",
                      marginTop: "16px",
                    }}
                  >
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="disable"
                        style={{
                          display: "inline-block",
                          color: "#ffffff",
                          backgroundColor: "rgba(196, 129, 255, 0.2)",
                          padding: "8px 14px",
                          borderRadius: "4px",
                          textDecoration: "none",
                          fontSize: "13px",
                          fontWeight: 500,
                          border: "1px solid rgba(196, 129, 255, 0.4)",
                          transition: "all 0.3s ease",
                        }}
                      >
                        View on GitHub ↗
                      </a>
                    )}
                    {study && (
                      <button
                        type="button"
                        onClick={() => setActiveStudy(study)}
                        data-cursor="disable"
                        style={{
                          color: "#c2a4ff",
                          backgroundColor: "rgba(255, 255, 255, 0.05)",
                          padding: "8px 14px",
                          borderRadius: "4px",
                          fontSize: "13px",
                          fontWeight: 500,
                          border: "1px solid rgba(255, 255, 255, 0.2)",
                          cursor: "pointer",
                          fontFamily: "inherit",
                        }}
                      >
                        Case Study &amp; PRD ↗
                      </button>
                    )}
                  </div>
                </div>
                <WorkImage image={project.image} alt={project.title} />
              </div>
            );
          })}
          {/* See All Works Button */}
          <div className="work-box work-box-cta">
            <div className="see-all-works">
              <h3>Want to see more?</h3>
              <p>Explore full breakdowns, architecture, and repositories</p>
              <Link to="/myworks" className="see-all-btn" data-cursor="disable">
                See All Works →
              </Link>
              <a
                href={config.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
                style={{
                  fontSize: "13px",
                  color: "rgba(255, 255, 255, 0.7)",
                  textDecoration: "underline",
                  marginTop: "6px",
                }}
              >
                Explore GitHub Profile ↗
              </a>
            </div>
          </div>
        </div>
      </div>
      <ArchitectureModal
        study={activeStudy}
        onClose={() => setActiveStudy(null)}
      />
    </div>
  );
};

export default Work;
