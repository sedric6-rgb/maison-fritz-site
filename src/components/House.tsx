"use client";
import { useEffect, useRef, useState } from "react";

const STAGES = [
  { label: "Fondations", text: "On prépare le terrain, puis on coule les semelles et la dalle qui porteront toute la maison." },
  { label: "Murs", text: "Poteaux, poutres et murs : la structure en béton armé prend sa forme." },
  { label: "Toit", text: "La charpente et la couverture mettent le chantier à l'abri de la pluie." },
  { label: "Eau et courant", text: "Les réseaux passent dans les murs avant les enduits, du réservoir au tableau électrique." },
  { label: "Ouvertures", text: "Portes, baies et fenêtres ferment la maison." },
  { label: "Finitions", text: "Enduits, carrelage, peinture et jardin : il ne reste qu'à emménager." },
];

export function House() {
  const last = STAGES.length - 1;
  const [stage, setStage] = useState(last);
  const [playing, setPlaying] = useState(false);
  const tabs = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      if (stage >= last) setPlaying(false);
      else setStage(stage + 1);
    }, 1300);
    return () => clearTimeout(t);
  }, [playing, stage, last]);

  useEffect(() => {
    if (!playing || !tabs.current) return;
    const el = tabs.current.children[stage] as HTMLElement | undefined;
    if (el) tabs.current.scrollTo({ left: el.offsetLeft - 60 });
  }, [playing, stage]);

  const on = (n: number) => `layer${stage >= n ? " is-built" : ""}${stage === n ? " is-now" : ""}`;

  return (
    <div className="house">
      <svg viewBox="0 0 640 470" role="img" aria-label={`Maison en coupe, étape ${stage + 1} sur 6 : ${STAGES[stage].label}`}>
        <path className="ground" d="M0 390H640" />
        <path className="hatch" d="M20 390l-14 16M70 390l-14 16M570 390l-14 16M620 390l-14 16" />

        <g className={on(5)}>
          <rect className="room a" x="146" y="272" width="174" height="106" />
          <rect className="room b" x="330" y="272" width="174" height="106" />
          <rect className="room c" x="146" y="156" width="174" height="104" />
          <rect className="room d" x="330" y="156" width="174" height="104" />
          <path className="solid" d="M166 350h70v28h-70zM160 340h12v38h-12zM230 340h12v38h-12z" />
          <path className="solid" d="M352 236h86v24h-86zM352 218h10v42h-10z" />
          <path className="solid" d="M410 340h72v38h-72z" />
          <path className="leaf" d="M572 390v-70M572 345c-34 0-42-24-38-46 24 0 38 16 38 46zM572 335c30-2 40-26 36-50-24 4-36 22-36 50z" />
          <path className="leaf" d="M56 390c-18-4-22-24-14-36 12 4 16 18 14 36zM60 390c0-22 10-34 24-36 4 18-6 34-24 36z" />
        </g>

        <g className={on(0)}>
          <rect className="mass" x="112" y="378" width="426" height="14" />
          <path className="mass" d="M128 392h34v44h-34zM308 392h34v44h-34zM488 392h34v44h-34z" />
        </g>

        <g className={on(1)}>
          <path className="mass" d="M134 146h12v232h-12zM504 146h12v232h-12zM320 156h10v222h-10z" />
          <rect className="mass" x="134" y="260" width="382" height="12" />
          <rect className="mass" x="134" y="144" width="382" height="12" />
        </g>

        <g className={on(2)}>
          <path className="roof" d="M104 146L325 40l221 106z" />
          <path className="line thick" d="M92 150L325 36l233 114" />
          <path className="line" d="M134 144h382M325 40v104M229 88v56M421 88v56M229 144l96-56 96 56" />
        </g>

        <g className={on(3)}>
          <path className="water" d="M600 436H286V180h-60M286 312h-40M286 436" />
          <path className="water" d="M212 180h28v16h-28zM232 312h28v14h-28z" />
          <path className="power" d="M494 366V166H416v14M416 166H238v10M494 282h-78v12M416 282H300" />
          <circle className="bulb" cx="416" cy="188" r="8" /><circle className="bulb" cx="416" cy="302" r="8" />
        </g>

        <g className={on(4)}>
          <path className="open" d="M130 180h20v52h-20zM500 180h20v52h-20z" />
          <path className="open" d="M130 298h20v80h-20zM500 298h20v52h-20z" />
          <path className="open" d="M316 312h18v66h-18z" />
        </g>
      </svg>

      <div className="house-panel">
        <div className="stages" ref={tabs} role="group" aria-label="Étapes de la construction">
          {STAGES.map((s, i) => (
            <button key={s.label} type="button" aria-pressed={stage === i} onClick={() => { setPlaying(false); setStage(i); }}>{s.label}</button>
          ))}
        </div>
        <p className="house-text" aria-live="polite">{STAGES[stage].text}</p>
        <button type="button" className="textlink" onClick={() => { if (playing) setPlaying(false); else { setStage(0); setPlaying(true); } }}>
          {playing ? "Mettre en pause" : "Voir la maison se construire"}
        </button>
      </div>
    </div>
  );
}
