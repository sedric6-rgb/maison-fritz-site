import type { Metadata } from "next";
import Image from "next/image";
import { Cta, ProjectCompare, PageHead, RenovationCompare } from "@/components/Blocks";
import { BeforeAfter } from "@/components/BeforeAfter";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = { title: "Projets et travaux, avant et après", description: "Nos projets de construction et de rénovation, de l'état actuel au résultat prévu." };
export default function Page() {
  return (
    <>
      <PageHead title="Projets et travaux, avant et après" intro="Faites glisser la barre jaune pour passer d'un état à l'autre." />
      <section className="band"><div className="wrap">
        {PROJECTS.length ? <div className="projects">{PROJECTS.map((p) => (
          <article key={p.title}>
            <BeforeAfter label={p.title} before={<Image src={p.before} alt={`${p.title}, avant`} fill sizes="(max-width:900px) 100vw, 50vw" />} after={<Image src={p.after} alt={`${p.title}, après`} fill sizes="(max-width:900px) 100vw, 50vw" />} />
            <h2>{p.title}</h2><p>{p.place}. {p.work}</p>
          </article>))}</div>
        : <div className="split"><ProjectCompare /><div><h2>Un projet de villa, du terrain à la maison</h2><p>À gauche, le terrain tel qu&apos;il est. À droite, la maison en projet : plain-pied, terrasse couverte, clôture et portail.</p></div></div>}
      </div></section>
      <section className="band grey"><div className="wrap">
        <h2>Un projet de rénovation intérieure</h2>
        <RenovationCompare />
      </div></section>
      <Cta title="Votre chantier pourrait être le prochain" project="Rénovation" />
    </>
  );
}
