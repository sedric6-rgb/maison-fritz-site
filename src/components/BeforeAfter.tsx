"use client";
import { useState, type ReactNode } from "react";

export function BeforeAfter({ before, after, label, tags = ["Avant", "Après"] }: { before: ReactNode; after: ReactNode; label: string; tags?: [string, string] }) {
  const [pos, setPos] = useState(50);
  return (
    <div className="ba">
      <div className="ba-layer">{after}</div>
      <div className="ba-layer" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>{before}</div>
      <span className="ba-tag left">{tags[0]}</span><span className="ba-tag right">{tags[1]}</span>
      <span className="ba-bar" style={{ left: `${pos}%` }} aria-hidden="true"><i /></span>
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label={`Comparer : ${label}`} />
    </div>
  );
}

/** Dessin d'exemple, utilisé tant qu'aucun vrai chantier n'est publié. */
export function FacadeDrawing({ renovated }: { renovated: boolean }) {
  const r = renovated;
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="800" height="500" fill={r ? "#cfe3f2" : "#d5d8d8"} />
      <rect y="410" width="800" height="90" fill={r ? "#7f9f6c" : "#b09a80"} />
      <path d={r ? "M340 410h120l60 90H280z" : "M350 410h100l20 90H330z"} fill={r ? "#d9dcdc" : "#9c866c"} />
      <rect x="150" y="200" width="500" height="212" fill={r ? "#fff" : "#c3b8a4"} />
      {!r && <path d="M150 340c60-20 90 20 150 0s90 30 160 4 120 16 190-6v74H150z" fill="#a49982" />}
      {r && <rect x="150" y="376" width="500" height="36" fill="#54677a" />}
      <path d="M110 206L400 84l290 122z" fill={r ? "#17426f" : "#8a6350"} />
      {!r && <path d="M230 156l46-20 30 30-52 22zM470 114l40 17-12 26-44-14z" fill="#4b3a32" />}
      {!r && <path d="M300 206l14 40-16 30 20 44M560 412l-10-44 16-26-8-30" fill="none" stroke="#6b6152" strokeWidth="4" />}
      {[200, 510].map((x) => (
        <g key={x}>
          <rect x={x} y="256" width="90" height="84" fill={r ? "#a9cfe8" : "#4e5558"} stroke={r ? "#15202b" : "#75624f"} strokeWidth="8" />
          <path d={r ? `M${x + 45} 256v84` : `M${x} 256l90 84M${x + 90} 276l-90 40`} stroke={r ? "#15202b" : "#8c765f"} strokeWidth={r ? 6 : 10} />
        </g>
      ))}
      <rect x="362" y="262" width="76" height="150" fill={r ? "#ffc21a" : "#6f5a49"} />
      <circle cx="424" cy="340" r="5" fill="#15202b" />
      {r ? (
        <g fill="#47703d"><circle cx="90" cy="360" r="46" /><rect x="84" y="390" width="12" height="40" /><circle cx="712" cy="376" r="38" /><rect x="706" y="400" width="12" height="34" /></g>
      ) : (
        <path d="M80 420l10-40 8 40M700 430l12-54 10 54M120 430l8-26 8 26" stroke="#7c7350" strokeWidth="6" fill="none" />
      )}
    </svg>
  );
}
