import { useEffect, useState } from "react";
import { ageGate } from "@/content/orbytz";
import { OrbytButton } from "./OrbytButton";
import { Starfield } from "./Starfield";
import { Wordmark } from "./Wordmark";

const STORAGE_KEY = "orbytz:age-verified";

export function AgeGate() {
  const [state, setState] = useState<"checking" | "open" | "declined" | "closed">("checking");

  useEffect(() => {
    const verified = sessionStorage.getItem(STORAGE_KEY) === "true";
    setState(verified ? "closed" : "open");
  }, []);

  useEffect(() => {
    const locked = state === "open" || state === "declined";
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [state]);

  if (state === "checking" || state === "closed") return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
      className="bg-midnight-deep fixed inset-0 z-100 flex items-center justify-center px-5"
    >
      <Starfield count={30} />
      <div
        aria-hidden
        className="animate-orbit-spin border-gold/15 pointer-events-none absolute h-[120vmin] w-[120vmin] rounded-full border"
      />
      <div className="glass-panel animate-rise relative w-full max-w-md rounded-sm px-7 py-12 text-center">
        <Wordmark className="text-xl" />
        {state === "open" ? (
          <>
            <h1 id="age-gate-title" className="mt-8 text-3xl">
              {ageGate.title}
            </h1>
            <p className="text-cream/70 mx-auto mt-4 max-w-xs text-sm leading-relaxed">
              {ageGate.question}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <OrbytButton
                autoFocus
                onClick={() => {
                  sessionStorage.setItem(STORAGE_KEY, "true");
                  setState("closed");
                }}
              >
                {ageGate.enterLabel}
              </OrbytButton>
              <OrbytButton variant="outline" onClick={() => setState("declined")}>
                {ageGate.leaveLabel}
              </OrbytButton>
            </div>
          </>
        ) : (
          <>
            <h1 id="age-gate-title" className="mt-8 text-2xl">
              Come back another time.
            </h1>
            <p className="text-cream/70 mx-auto mt-4 max-w-xs text-sm leading-relaxed">
              {ageGate.declineMessage}
            </p>
            <div className="mt-9 flex justify-center">
              <OrbytButton variant="outline" onClick={() => setState("open")}>
                Back
              </OrbytButton>
            </div>
          </>
        )}
        <p className="orbyt-eyebrow mt-10 text-[0.6rem]">{ageGate.note}</p>
      </div>
    </div>
  );
}