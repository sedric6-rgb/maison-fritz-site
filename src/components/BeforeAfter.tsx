"use client";
import { useState, type CSSProperties, type ReactNode } from "react";

/** project : l'image « après » est une projection, l'étiquette le précise. */
export function BeforeAfter({ before, after, label, project, tall }: { before: ReactNode; after: ReactNode; label: string; project?: boolean; tall?: boolean }) {
  const [pos, setPos] = useState(50);
  return (
    <div className={tall ? "ba tall" : "ba"} style={{ "--p": `${pos}%` } as CSSProperties}>
      <div className="ba-layer">{after}</div>
      <div className="ba-layer ba-before">{before}</div>
      <span className="ba-tag follow-l">Avant</span>
      <span className="ba-tag follow-r">{project ? "Après (projet)" : "Après"}</span>
      <span className="ba-bar" aria-hidden="true"><i /></span>
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label={`Comparer avant et après : ${label}`} />
    </div>
  );
}
