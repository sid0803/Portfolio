import { PropsWithChildren, useEffect, useState } from "react";
import Loading from "../components/Loading";
import { LoadingContext, LoadingType } from "./loadingContext";

const shouldSkipLoader = () => {
  if (typeof window === "undefined") return false;
  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  return window.innerWidth <= 768 || Boolean(reducedMotion);
};

export const LoadingProvider = ({ children }: PropsWithChildren) => {
  const [isLoading, setIsLoading] = useState(() => !shouldSkipLoader());
  const [loading, setLoading] = useState(0);

  const value: LoadingType = {
    isLoading,
    setIsLoading,
    setLoading,
  };

  useEffect(() => {
    // Auto-start animations on mobile or when user prefers reduced motion
    if (shouldSkipLoader()) {
      import("../components/utils/initialFX").then((module) => {
        if (module.initialFX) {
          setTimeout(() => {
            module.initialFX();
          }, 100);
        }
      });
    }
  }, []);

  return (
    <LoadingContext.Provider value={value}>
      {isLoading && <Loading percent={loading} />}
      <main className="main-body">{children}</main>
    </LoadingContext.Provider>
  );
};
