import { useEffect, useRef, useState } from "react";
import "./styles/Loading.css";
import { useLoading } from "../context/loadingContext";
import { config } from "../config";
import Marquee from "react-fast-marquee";

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [loaded, setLoaded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [clicked, setClicked] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (percent >= 100) {
      timerRef.current = setTimeout(() => {
        setLoaded(true);
        timerRef.current = setTimeout(() => {
          setIsLoaded(true);
        }, 400);
      }, 250);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [percent]);

  useEffect(() => {
    if (!isLoaded) return;
    let cleanup: ReturnType<typeof setTimeout>;
    import("./utils/initialFX").then((module) => {
      setClicked(true);
      cleanup = setTimeout(() => {
        if (module.initialFX) {
          module.initialFX();
        }
        setIsLoading(false);
      }, 450);
    });
    return () => {
      if (cleanup) clearTimeout(cleanup);
    };
  }, [isLoaded, setIsLoading]);

  const handleSkip = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setLoaded(true);
    setClicked(true);
    import("./utils/initialFX").then((module) => {
      if (module.initialFX) {
        module.initialFX();
      }
      setIsLoading(false);
    });
  };

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const { currentTarget: target } = e;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty("--mouse-x", `${x}px`);
    target.style.setProperty("--mouse-y", `${y}px`);
  }

  return (
    <>
      <div className="loading-header">
        <a href="/#" className="loader-title" data-cursor="disable">
          {config.developer.name.toUpperCase()}
        </a>
        <div className={`loaderGame ${clicked && "loader-out"}`}>
          <div className="loaderGame-container">
            <div className="loaderGame-in">
              {[...Array(27)].map((_, index) => (
                <div className="loaderGame-line" key={index}></div>
              ))}
            </div>
            <div className="loaderGame-ball"></div>
          </div>
        </div>
      </div>
      <div className="loading-screen">
        <div className="loading-marquee">
          <Marquee>
            <span>&nbsp; AI Product Analyst &nbsp;</span>{" "}
            <span>&nbsp; Voice AI &amp; Agentic Workflows &nbsp;</span>
            <span>&nbsp; 0→1 Products &amp; PRDs &nbsp;</span>{" "}
            <span>&nbsp; UAT &amp; Unit Economics &nbsp;</span>
          </Marquee>
        </div>
        <div
          className={`loading-wrap ${clicked && "loading-clicked"}`}
          onMouseMove={(e) => handleMouseMove(e)}
        >
          <div className="loading-hover"></div>
          <div className={`loading-button ${loaded && "loading-complete"}`}>
            <div className="loading-container">
              <div className="loading-content">
                <div className="loading-content-in">
                  Loading <span>{percent}%</span>
                </div>
              </div>
              <div className="loading-box"></div>
            </div>
            <div className="loading-content2">
              <span>Welcome</span>
            </div>
          </div>
        </div>
        {!clicked && (
          <button
            type="button"
            className="loading-skip-btn"
            onClick={handleSkip}
            data-cursor="disable"
          >
            Skip Intro →
          </button>
        )}
      </div>
    </>
  );
};

export default Loading;
