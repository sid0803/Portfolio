import { useEffect, useState } from "react";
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

  useEffect(() => {
    setActiveTab(initialTab);
  }, [study, initialTab]);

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

  return createPortal(
    <div
      className="arch-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={study.title}
      data-cursor="disable"
    >
      <div className="arch-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="arch-modal-header">
          <div>
            <h3>{study.title}</h3>
            <p>{study.subtitle}</p>
          </div>
          <button
            type="button"
            className="arch-modal-close"
            onClick={onClose}
            aria-label="Close modal"
            data-cursor="disable"
          >
            ✕
          </button>
        </div>

        <div className="arch-modal-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "overview"}
            className={`arch-tab-btn ${activeTab === "overview" ? "active" : ""}`}
            onClick={() => setActiveTab("overview")}
            data-cursor="disable"
          >
            Overview &amp; Flow
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "prd"}
            className={`arch-tab-btn ${activeTab === "prd" ? "active" : ""}`}
            onClick={() => setActiveTab("prd")}
            data-cursor="disable"
          >
            PRD &amp; Unit Economics
          </button>
        </div>

        <div className="arch-modal-body">
          {activeTab === "overview" ? (
            <>
              <div className="arch-section">
                <h4>Product &amp; System Flow</h4>
                <div className="arch-pipeline">
                  {study.pipeline.map((step, index) => (
                    <div key={step} className="arch-pipeline-step-wrap">
                      <div className="arch-pipeline-step">{step}</div>
                      {index < study.pipeline.length - 1 && (
                        <span className="arch-pipeline-arrow">→</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="arch-section">
                <h4>Key Metrics</h4>
                <div className="arch-metrics-grid">
                  {study.metrics.map((metric) => (
                    <div key={metric.label} className="arch-metric-box">
                      <span className="arch-metric-value">{metric.value}</span>
                      <span className="arch-metric-label">{metric.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {study.latency && (
                <div className="arch-section">
                  <h4>Latency Optimization Waterfall</h4>
                  <div className="arch-latency-box">
                    <div className="arch-latency-row">
                      <div className="arch-latency-meta">
                        <span>{study.latency.beforeLabel}</span>
                        <strong>{study.latency.beforeValue}</strong>
                      </div>
                      <div className="arch-latency-track">
                        <div
                          className="arch-latency-fill before"
                          style={{ width: `${study.latency.beforePercent}%` }}
                        />
                      </div>
                    </div>
                    <div className="arch-latency-row">
                      <div className="arch-latency-meta">
                        <span>{study.latency.afterLabel}</span>
                        <strong className="accent">
                          {study.latency.afterValue}
                        </strong>
                      </div>
                      <div className="arch-latency-track">
                        <div
                          className="arch-latency-fill after"
                          style={{ width: `${study.latency.afterPercent}%` }}
                        />
                      </div>
                    </div>
                    <p className="arch-latency-summary">
                      {study.latency.summary}
                    </p>
                  </div>
                </div>
              )}

              <div className="arch-section">
                <h4>Key Impact &amp; Highlights</h4>
                <ul className="arch-highlights">
                  {study.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </>
          ) : (
            <>
              <div className="arch-section">
                <h4>Problem Statement</h4>
                <div className="arch-prd-callout">{study.prd.problem}</div>
              </div>

              <div className="arch-section">
                <h4>Unit Economics &amp; Success Metrics</h4>
                <div className="arch-metrics-grid">
                  {study.prd.unitEconomicsOrSuccess.map((metric) => (
                    <div key={metric.label} className="arch-metric-box">
                      <span className="arch-metric-value">{metric.value}</span>
                      <span className="arch-metric-label">{metric.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="arch-section">
                <h4>User Journeys &amp; Functional Scope</h4>
                <ul className="arch-highlights">
                  {study.prd.userJourneys.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="arch-section">
                <h4>AI Guardrails &amp; Constraints</h4>
                <ul className="arch-highlights">
                  {study.prd.guardrailsAndConstraints.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="arch-section">
                <h4>UAT &amp; Acceptance Criteria</h4>
                <ul className="arch-highlights">
                  {study.prd.acceptanceAndUat.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {study.github && (
            <div className="arch-modal-footer">
              <a
                href={study.github}
                target="_blank"
                rel="noopener noreferrer"
                className="arch-github-btn"
                data-cursor="disable"
              >
                View Repository on GitHub ↗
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
