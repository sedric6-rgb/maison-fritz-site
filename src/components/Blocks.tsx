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

/** strip : bande à faire glisser sur l'accueil, uniquement les membres dont on a la photo. */
export function TeamList({ strip = false }: { strip?: boolean }) {
  return (
    <ul className={strip ? "team bande" : "team"} {...(strip ? { tabIndex: 0, "aria-label": "Membres de l'équipe" } : {})}>
      {TEAM.filter((m) => !strip || m.photo).map((m) => (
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
            tall label={`${r.title}, état actuel et projet`} project
            before={<Image src={`/photos/${r.id}-actuel.webp`} alt={`${r.title} avant travaux, peinture verte abîmée`} fill sizes="100vw" />}
            after={<Image src={`/photos/${r.id}-projet.webp`} alt={`${r.title}, projection après rénovation, murs blancs et sol effet marbre`} fill sizes="100vw" />}
          />
          <figcaption><strong>{r.title}</strong>{r.text} Le résultat montré est une image de synthèse.</figcaption>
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
        label="terrain actuel et maison en projet" project
        before={<Image src="/photos/terrain.webp" alt="Terrain herbeux dans un quartier d'habitation" fill sizes="100vw" />}
        after={<Image src="/photos/projet-villa.webp" alt="Projection d'une villa moderne de plain-pied avec clôture et portail" fill sizes="100vw" />}
      />
      <figcaption>Avant : photo du terrain. Après : image de synthèse du projet. Faites glisser pour comparer.</figcaption>
    </figure>
  );
}

const COATS = [
  { title: "Le mur en blocs", text: "Il est mouillé et nettoyé pour que le mortier accroche.", top: "11%" },
  { title: "La couche d'accroche", text: "Rugueuse exprès : c'est elle qui tient tout le reste.", top: "39%" },
  { title: "L'enduit dressé", text: "Lissé à la règle, il protège de la pluie et reçoit la peinture.", top: "73%" },
];

/** Photo réelle d'un chantier : les trois couches se voient sur le même mur. */
export function Facade() {
  return (
    <section className="band"><div className="wrap split facade">
      <div className="facade-photo"><Image src="/photos/chantier-facade.webp" alt="Façade en chantier : blocs en haut, couche d'accroche au milieu, enduit lissé en bas" fill sizes="(max-width:760px) 100vw, 45vw" />{COATS.map((c, i) => <b key={c.title} style={{ top: c.top }} aria-hidden="true">{i + 1}</b>)}</div>
      <div><h2>Un beau mur se joue avant la peinture</h2><p>Cette photo vient d&apos;un chantier en cours. On y voit les trois étapes d&apos;un enduit qui dure.</p>
        <ol className="couches">{COATS.map((c) => <li key={c.title}><h3>{c.title}</h3><p>{c.text}</p></li>)}</ol>
        <Link className="btn btn-dark" href="/galerie">Voir nos chantiers</Link></div>
    </div></section>
  );
}

const FINDINGS = [
  { photo: "dalle", title: "Une dalle fissurée", text: "On cherche d'abord pourquoi elle bouge, puis on reprend le sol." },
  { photo: "humidite", title: "Un bas de mur humide", text: "On traite l'eau avant de repeindre, sinon la tache revient." },
  { photo: "evier", title: "Un évier extérieur usé", text: "On contrôle l'évacuation, puis on refait le carrelage." },
  { photo: "mur", title: "Un mur de clôture noirci", text: "On nettoie, on reprend l'enduit et on protège." },
];

/** Vraies photos, prises pendant une visite. */
export function Findings() {
  return (
    <section className="band grey"><div className="wrap">
      <h2>Ce que nous repérons en visite</h2>
      <p className="lead">De vraies photos, prises dans une maison à rénover.</p>
      <ul className="constats">{FINDINGS.map((f) => <li key={f.photo}><div><Image src={`/photos/visite-${f.photo}.webp`} alt={f.title} fill sizes="(max-width:760px) 80vw, 25vw" /></div><h3>{f.title}</h3><p>{f.text}</p></li>)}</ul>
    </div></section>
  );
}

export function ServicePage({ id }: { id: keyof typeof SERVICES }) {
  const s = SERVICES[id];
  return (
    <>
      <PageHead title={s.title} intro={s.intro}>
        <div className="actions"><Link className="btn btn-yellow" href={`/devis?projet=${encodeURIComponent(s.project)}`}>Demander un devis</Link></div>
      </PageHead>
      {id === "construction" && <Facade />}
      {id === "construction" && <section className="band grey"><div className="wrap split"><div><h2>De votre terrain à votre maison</h2><p>Faites glisser la barre jaune pour voir le projet apparaître.</p></div><ProjectCompare /></div></section>}
      <section className="band"><div className="wrap">
        <h2>Ce que nous prenons en charge</h2>
        <dl className="included">{s.included.map((i) => <div key={i.title}><dt>{i.title}</dt><dd>{i.text}</dd></div>)}</dl>
      </div></section>
      {id === "renovation" && <Findings />}
      {id === "renovation" && <section className="band"><div className="wrap"><h2>Voyez le résultat avant de commencer</h2><p className="lead">Un exemple de projet sur de vraies pièces à rénover. Faites glisser la barre jaune.</p><RenovationCompare /></div></section>}
      <section className={"band grey"}><div className="wrap">
        <h2>{s.stepsTitle}</h2>
        <ol className="steps">{s.steps.map((i) => <li key={i.title}><h3>{i.title}</h3><p>{i.text}</p></li>)}</ol>
        {s.note && <aside className="note"><h3>{s.note.title}</h3><p>{s.note.text}</p></aside>}
      </div></section>
      <Cta project={s.project} />
    </>
  );
}
