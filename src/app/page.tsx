import Image from "next/image";
import Link from "next/link";
import { ScrollRenovation, VirtualTour } from "@/components/Corridor";
import { Cta, Facade, ProjectCompare, TeamList } from "@/components/Blocks";
import { TRADE_GROUPS } from "@/data/trades";
import { FAQ } from "@/data/advice";

const DOORS = [
  { href: "/construction", title: "Construire", text: "Des fondations aux clés", photo: "/photos/sylvain.webp", alt: "Sylvain, chef ferrailleur, porte des barres d'acier" },
  { href: "/renovation", title: "Rénover", text: "Du sol au plafond", photo: "/photos/salon-projet.webp", alt: "Salon rénové, image de projet" },
  { href: "/agence-immobiliere", title: "Louer ou vendre", text: "Visite 3D, zéro frais de visite", photo: "/photos/villa-entree.webp", alt: "Entrée éclairée d'une villa, image de projet" },
];

export default function Home() {
  return (
    <>
      <section className="ouverture">
        <Image src="/photos/villa-soir.webp" alt="Villa moderne éclairée au coucher du soleil, image de projet" width={1672} height={941} priority />
        <div className="wrap">
          <h1><span>Aujourd&apos;hui, un terrain.</span> <span>Demain, chez vous.</span></h1>
          <p>On construit, on rénove, on loue et on vend à Pointe-Noire et à Brazzaville.</p>
          <div className="actions"><Link className="btn btn-yellow" href="/devis">Demander un devis</Link><Link className="btn btn-line" href="/devis?type=rdv">Prendre rendez-vous</Link></div>
        </div>
        <span className="mention">Image de projet</span>
      </section>

      <section className="band portes"><div className="wrap">
        <h2>De quoi avez-vous besoin ?</h2>
        <ul>{DOORS.map((o) => <li key={o.href}><Link href={o.href}><Image src={o.photo} alt={o.alt} fill sizes="(max-width:760px) 100vw, 33vw" /><strong>{o.title}</strong><span>{o.text}</span></Link></li>)}</ul>
        <p className="aussi">Nous faisons aussi les <Link href="/metiers">petits travaux</Link> et la <Link href="/vefa">vente sur plan</Link>.</p>
        <p className="small">Le salon et la villa sont des images de projet.</p>
      </div></section>

      <section className="band visite"><div className="wrap split">
        <div><h2>Du terrain vide à votre future maison</h2><p>Un vrai terrain, et la maison que nous imaginons dessus. Faites glisser la barre jaune. Et le vôtre, à quoi ressemblera-t-il ?</p><Link className="textlink" href="/construction">Comment nous construisons</Link></div>
        <ProjectCompare />
      </div></section>

      <Facade />

      <ScrollRenovation />

      <section className="band grey"><div className="wrap">
        <div className="row-head"><h2>Tous les métiers du bâtiment</h2><Link className="textlink" href="/metiers">Voir le détail des travaux</Link></div>
        <ul className="trade-strip" tabIndex={0} aria-label="Métiers du bâtiment">{TRADE_GROUPS.flatMap((g) => g.trades).map((t) => <li key={t.name}><strong>{t.name}</strong><span>{t.short}</span></li>)}</ul>
      </div></section>

      <section className="band visite"><div className="wrap split">
        <div><h2>Visitez avant de vous déplacer</h2><p>Avancez dans ce couloir avec votre doigt. C&apos;est ainsi que nos clients découvriront votre bien, sans défilé de curieux chez vous.</p><p className="small">Démonstration avec une image de projet.</p><Link className="btn btn-yellow" href="/agence-immobiliere">Louer ou vendre mon bien</Link></div>
        <VirtualTour />
      </div></section>

      <section className="band"><div className="wrap">
        <div className="row-head"><h2>L&apos;équipe qui vous accompagne</h2><Link className="textlink" href="/equipe">Découvrir l&apos;équipe</Link></div>
        <TeamList strip />
      </div></section>

      <section className="abroad"><div className="wrap split">
        <h2>Vous construisez au pays depuis l&apos;étranger ?</h2>
        <div><p>Vous recevez chaque semaine des photos et un point d&apos;avancement. Nous vous appelons en vidéo depuis le chantier pour valider les étapes importantes.</p><Link className="btn btn-yellow" href="/devis?type=rdv">Prévoir un appel</Link></div>
      </div></section>

      <section className="band"><div className="wrap split top">
        <div><h2>Vos questions</h2><Link className="textlink" href="/conseils">Tous nos conseils</Link></div>
        <div className="faq">{FAQ.slice(0, 4).map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
      </div></section>
      <Cta />
    </>
  );
}
