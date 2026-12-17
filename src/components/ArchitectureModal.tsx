import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CaseStudy } from "../data/caseStudies";
import { lenis } from "./Navbar";
import "./styles/ArchitectureModal.css";

export type ModalTab = "overview" | "prd";

interface ArchitectureModalProps {
  study: CaseStudy | null;
  initialTab?: ModalTab;
  onClose: () => void;
}

const ArchitectureModal = ({
  study,
  initialTab = "overview",
  onClose,
}: ArchitectureModalProps) => {
  const [activeTab, setActiveTab] = useState<ModalTab>(initialTab);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveTab(initialTab);
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [study, initialTab]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [activeTab]);

  useEffect(() => {
    if (!study) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      lenis?.start();
    };
  }, [study, onClose]);

  if (!study) return null;

  const handleSheetWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const bodyEl = bodyRef.current;
    if (!bodyEl) return;
    // If wheel occurs over header/tabs/backdrop (outside scrollable body), forward scroll to body
    if (!bodyEl.contains(e.target as Node)) {
      bodyEl.scrollTop += e.deltaY;
    }
  };

  return createPortal(
    <div
      className="pm-modal-backdrop"
      onClick={onClose}
      onWheel={handleSheetWheel}
      data-lenis-prevent
      data-lenis-prevent-wheel
      role="dialog"
      aria-modal="true"
      aria-label={study.title}
      data-cursor="disable"
    >
      <div
        className="pm-modal-sheet"
        onClick={(e) => e.stopPropagation()}
        onWheel={handleSheetWheel}
        data-lenis-prevent
        data-lenis-prevent-wheel
      >
        <header className="pm-modal-header">
          <div className="pm-header-text">
            <span className="pm-badge">{study.badge}</span>
            <h3>{study.title}</h3>
            <p className="pm-subtitle">{study.subtitle}</p>
          </div>
          <button
            type="button"
            className="pm-close-btn"
            onClick={onClose}
            aria-label="Close modal"
            data-cursor="disable"
          >
            ✕
          </button>
        </header>

        <nav className="pm-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "overview"}
            className={`pm-tab ${activeTab === "overview" ? "active" : ""}`}
            onClick={() => setActiveTab("overview")}
            data-cursor="disable"
          >
            Case Study &amp; Decisions
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "prd"}
            className={`pm-tab ${activeTab === "prd" ? "active" : ""}`}
            onClick={() => setActiveTab("prd")}
            data-cursor="disable"
          >
            PRD Spec &amp; Acceptance
          </button>
        </nav>

        <div
          ref={bodyRef}
          className="pm-modal-body"
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
          data-lenis-prevent
          data-lenis-prevent-wheel
        >
          {activeTab === "overview" ? (
            <>
              <div className="pm-tldr">
                <span className="pm-kicker">Outcome</span>
                <p>{study.tlDr}</p>
              </div>

              <div className="pm-kpi-strip">
                {study.kpis.map((kpi) => (
                  <div key={kpi.label} className="pm-kpi-cell">
                    <div className="pm-kpi-val">{kpi.value}</div>
                    <div className="pm-kpi-label">{kpi.label}</div>
                    {kpi.sub && <div className="pm-kpi-sub">{kpi.sub}</div>}
                  </div>
                ))}
              </div>

              {study.comparison && (
                <section className="pm-section">
                  <h4>{study.comparison.title}</h4>
                  <div className="pm-comparison-card">
                    {study.comparison.rows.map((row) => (
                      <div key={row.label} className="pm-bar-row">
                        <div className="pm-bar-meta">
                          <span>{row.label}</span>
                          <strong className={`tone-${row.tone}`}>
                            {row.value}
                          </strong>
                        </div>
                        <div className="pm-bar-track">
                          <div
                            className={`pm-bar-fill tone-${row.tone}`}
                            style={{ width: `${row.percent}%` }}
                          />
                        </div>
                      </div>
                    ))}
                    <p className="pm-comparison-note">
                      {study.comparison.takeaway}
                    </p>
                  </div>
                </section>
              )}

              <section className="pm-section">
                <h4>Key Product Decision &amp; Tradeoff</h4>
                <div className="pm-decision-grid">
                  <div className="pm-decision-box">
                    <div className="pm-box-title">What I Decided</div>
                    <p className="pm-decision-lead">{study.decision.decision}</p>
                    <p className="pm-decision-why">{study.decision.rationale}</p>
                  </div>
                  <div className="pm-nongoals-box">
                    <div className="pm-box-title">Explicitly Cut (Non-Goals)</div>
                    <ul>
                      {study.decision.nonGoals.map((ng) => (
                        <li key={ng}>{ng}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              <section className="pm-section">
                <h4>End-to-End Flow</h4>
                <div className="pm-flow">
                  {study.flow.map((step, idx) => (
                    <span key={step} className="pm-flow-item">
                      <span className="pm-flow-pill">{step}</span>
                      {idx < study.flow.length - 1 && (
                        <span className="pm-flow-sep">→</span>
                      )}
                    </span>
                  ))}
                </div>
              </section>
            </>
          ) : (
            <>
              <section className="pm-prd-brief">
                <div>
                  <span className="pm-kicker">Problem</span>
                  <p>{study.prdSummary.problem}</p>
                </div>
                <div className="pm-prd-meta-grid">
                  <div>
                    <span className="pm-kicker">Target Users</span>
                    <p>{study.prdSummary.targetUsers}</p>
                  </div>
                  <div>
                    <span className="pm-kicker">Success Bar</span>
                    <p>{study.prdSummary.successTarget}</p>
                  </div>
                </div>
              </section>

              <section className="pm-section">
                <h4>PRD Requirements &amp; Verification</h4>
                <div className="pm-table-wrap">
                  <table className="pm-prd-table">
                    <thead>
                      <tr>
                        <th>Pri</th>
                        <th>Capability</th>
                        <th>Specification</th>
                        <th>Acceptance / Proof</th>
                      </tr>
                    </thead>
                    <tbody>
                      {study.prdRows.map((row) => (
                        <tr key={row.capability}>
                          <td>
                            <span
                              className={`pm-pri ${row.priority.toLowerCase()}`}
                            >
                              {row.priority}
                            </span>
                          </td>
                          <td className="pm-td-cap">{row.capability}</td>
                          <td>{row.spec}</td>
                          <td className="pm-td-acc">{row.acceptance}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          )}

          {study.github && (
            <div className="pm-modal-footer">
              <a
                href={study.github}
                target="_blank"
                rel="noopener noreferrer"
                className="pm-github-link"
                data-cursor="disable"
              >
                Inspect Repository on GitHub ↗
              </a>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ArchitectureModal;
