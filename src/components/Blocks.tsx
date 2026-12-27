import Image from "next/image";
import Link from "next/link";
import { whatsappLink } from "@/data/site";
import { TEAM } from "@/data/team";
import { SERVICES } from "@/data/services";
import { BeforeAfter } from "./BeforeAfter";

export function Cta({ title = "Parlons de votre projet", project }: { title?: string; project?: string }) {
  return (
    <section className="cta">
      <div className="wrap cta-in">
        <div>
          <h2>{title}</h2>
          <p>Décrivez votre besoin, même en quelques mots. Nous convenons ensuite d&apos;une visite ou d&apos;un appel.</p>
        </div>
        <div className="actions">
          <Link className="btn btn-dark" href={project ? `/devis?projet=${encodeURIComponent(project)}` : "/devis"}>Demander un devis</Link>
          <a className="btn btn-line" href={whatsappLink(`Bonjour Maisons Fritz, je vous contacte pour : ${project || "un projet"}.`)} target="_blank" rel="noopener noreferrer">Écrire sur WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

export function PageHead({ title, intro, children }: { title: string; intro: string; children?: React.ReactNode }) {
  return (
    <section className="page-head"><div className="wrap"><h1>{title}</h1><p>{intro}</p>{children}</div></section>
  );
}

export function TeamList() {
  return (
    <ul className="team">
      {TEAM.map((m) => (
        <li key={m.name}>
          <div className="portrait">
            {m.photo ? <Image src={m.photo} alt={`${m.name}, ${m.role}`} fill sizes="(max-width:700px) 80vw, 33vw" /> : (
              <svg viewBox="0 0 200 200" aria-hidden="true">
                <path d="M34 200c4-42 30-60 66-60s62 18 66 60z" fill="#15202b" />
                <path d="M72 144l18 56M128 144l-18 56" stroke="#ffc21a" strokeWidth="10" />
                <path d="M66 86h68v18c0 24-14 40-34 40s-34-16-34-40z" fill="#8a5a3c" />
                <path d="M56 88c0-30 18-48 44-48s44 18 44 48z" fill="#ffc21a" /><path d="M48 84h104v10H48z" fill="#e0a500" /><path d="M94 38h12v46H94z" fill="#e0a500" />
              </svg>
            )}
          </div>
          <h3>{m.name}</h3><p className="role">{m.role}</p><p>{m.does}</p>
        </li>
      ))}
    </ul>
  );
}

const ROOMS = [
  { id: "salon", title: "Le salon", text: "Murs repris et repeints, faux plafond avec spots, nouveau carrelage." },
  { id: "couloir", title: "Le couloir", text: "Encadrements de portes refaits, murs lissés, éclairage encastré et sol neuf." },
];

/** Projections (images de synthèse) sur de vraies pièces. Ce ne sont pas des chantiers livrés : garder la mention. */
export function RenovationCompare() {
  return (
    <div className="rooms">
      {ROOMS.map((r) => (
        <figure key={r.id}>
          <BeforeAfter
            tall label={`${r.title}, état actuel et projet`} tags={["Aujourd'hui", "Le projet"]}
            before={<Image src={`/photos/${r.id}-actuel.jpg`} alt={`${r.title} avant travaux, peinture verte abîmée`} fill sizes="100vw" />}
            after={<Image src={`/photos/${r.id}-projet.jpg`} alt={`${r.title}, projection après rénovation, murs blancs et sol effet marbre`} fill sizes="100vw" />}
          />
          <figcaption><strong>{r.title}</strong>{r.text} Photo actuelle et image de synthèse du projet.</figcaption>
        </figure>
      ))}
    </div>
  );
}

/** Projection (image de synthèse) sur un vrai terrain. Ce n'est pas un chantier livré : garder la mention. */
export function ProjectCompare() {
  return (
    <figure className="example">
      <BeforeAfter
        label="terrain actuel et maison en projet" tags={["Le terrain", "Le projet"]}
        before={<Image src="/photos/terrain.jpg" alt="Terrain herbeux dans un quartier d'habitation" fill sizes="100vw" />}
        after={<Image src="/photos/projet-villa.jpg" alt="Projection d'une villa moderne de plain-pied avec clôture et portail" fill sizes="100vw" />}
      />
      <figcaption>Photo du terrain et image de synthèse du projet. Faites glisser pour comparer.</figcaption>
    </figure>
  );
}

export function ServicePage({ id }: { id: keyof typeof SERVICES }) {
  const s = SERVICES[id];
  return (
    <>
      <PageHead title={s.title} intro={s.intro}>
        <div className="actions"><Link className="btn btn-yellow" href={`/devis?projet=${encodeURIComponent(s.project)}`}>Demander un devis</Link></div>
      </PageHead>
      <section className="band"><div className="wrap">
        <h2>Ce que nous prenons en charge</h2>
        <dl className="included">{s.included.map((i) => <div key={i.title}><dt>{i.title}</dt><dd>{i.text}</dd></div>)}</dl>
      </div></section>
      {id === "renovation" && <section className="band grey"><div className="wrap"><h2>Voyez le résultat avant de commencer</h2><p className="lead">Un exemple de projet sur de vraies pièces à rénover. Faites glisser la barre jaune.</p><RenovationCompare /></div></section>}
      <section className={`band${id === "renovation" ? "" : " grey"}`}><div className="wrap">
        <h2>{s.stepsTitle}</h2>
        <ol className="steps">{s.steps.map((i) => <li key={i.title}><h3>{i.title}</h3><p>{i.text}</p></li>)}</ol>
        {s.note && <aside className="note"><h3>{s.note.title}</h3><p>{s.note.text}</p></aside>}
      </div></section>
      <Cta project={s.project} />
    </>
  );
}
