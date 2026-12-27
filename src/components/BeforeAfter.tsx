"use client";
import { useState, type ReactNode } from "react";

export function BeforeAfter({ before, after, label, tags = ["Avant", "Après"], tall }: { before: ReactNode; after: ReactNode; label: string; tags?: [string, string]; tall?: boolean }) {
  const [pos, setPos] = useState(50);
  return (
    <div className={tall ? "ba tall" : "ba"}>
      <div className="ba-layer">{after}</div>
      <div className="ba-layer" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>{before}</div>
      <span className="ba-tag left">{tags[0]}</span><span className="ba-tag right">{tags[1]}</span>
      <span className="ba-bar" style={{ left: `${pos}%` }} aria-hidden="true"><i /></span>
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label={`Comparer : ${label}`} />
    </div>
  );
}
