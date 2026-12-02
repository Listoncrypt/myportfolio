import { useEffect, useState } from "react";

const names = ["Ebube", "David", "Liston"];

export default function GlitchingName() {
  const [nameIndex, setNameIndex] = useState(0);
  const [visibleName, setVisibleName] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [glitching, setGlitching] = useState(false);

  useEffect(() => {
    if (!glitching) return;
    const timeout = window.setTimeout(() => setGlitching(false), 420);
    return () => window.clearTimeout(timeout);
  }, [glitching]);

  useEffect(() => {
    const currentName = names[nameIndex];
    const isComplete = visibleName === currentName;
    const isEmpty = visibleName.length === 0;

    if (isComplete && !deleting) {
      const pause = window.setTimeout(() => setDeleting(true), 1450);
      return () => window.clearTimeout(pause);
    }

    if (isEmpty && deleting) {
      setNameIndex((index) => (index + 1) % names.length);
      setDeleting(false);
      setGlitching(true);
      return;
    }

    const typing = window.setTimeout(() => {
      setVisibleName((name) => deleting ? name.slice(0, -1) : currentName.slice(0, name.length + 1));
    }, deleting ? 55 : 115);

    return () => window.clearTimeout(typing);
  }, [deleting, nameIndex, visibleName]);

  return (
    <span
      aria-label={names[nameIndex]}
      className={`glitching-name ${glitching ? "is-glitching" : ""}`}
      data-text={visibleName || "\u00a0"}
      aria-live="polite"
    >
      {visibleName || "\u00a0"}
      <span aria-hidden="true" className="glitching-name__cursor">|</span>
    </span>
  );
}
