import Link from "next/link";
import { House } from "@/components/House";
import { ScrollRenovation } from "@/components/Corridor";
import { Cta, ProjectCompare, TeamList } from "@/components/Blocks";
import { TRADE_GROUPS } from "@/data/trades";
import { FAQ } from "@/data/advice";

const OFFERS = [
  { href: "/construction", title: "Construire", text: "Maison, duplex ou petit immeuble, des fondations aux finitions." },
  { href: "/renovation", title: "Rénover", text: "Toiture, humidité, électricité, façade ou remise à neuf complète." },
  { href: "/metiers", title: "Faire des travaux", text: "Un seul corps de métier suffit ? Nous intervenons aussi pour ça." },
  { href: "/vefa", title: "Acheter sur plan", text: "Une maison neuve, payée par étapes pendant sa construction." },
  { href: "/agence-immobiliere", title: "Louer, vendre ou faire gérer", text: "Visite 360° sur téléphone et aucun frais de visite." },
];

export default function Home() {
  return (
    <>
      <section className="hero"><div className="wrap hero-in">
        <div className="hero-copy">
          <h1>On construit votre maison de A à Z</h1>
          <p>Construction, rénovation et travaux du bâtiment à Pointe-Noire et à Brazzaville. Une équipe, tous les métiers, un seul interlocuteur.</p>
          <div className="actions"><Link className="btn btn-yellow" href="/devis">Demander un devis</Link><Link className="btn btn-line" href="/devis?type=rdv">Prendre rendez-vous</Link></div>
        </div>
        <House />
      </div></section>

      <section className="band"><div className="wrap offers">
        <h2>De quoi avez-vous besoin ?</h2>
        <ul>{OFFERS.map((o) => <li key={o.href}><Link href={o.href}><strong>{o.title}</strong><span>{o.text}</span></Link></li>)}</ul>
      </div></section>

      <ScrollRenovation />

      <section className="band grey"><div className="wrap">
        <div className="row-head"><h2>Tous les métiers du bâtiment</h2><Link className="textlink" href="/metiers">Voir le détail des travaux</Link></div>
        <ul className="trade-strip" tabIndex={0} aria-label="Métiers du bâtiment">{TRADE_GROUPS.flatMap((g) => g.trades).map((t) => <li key={t.name}><strong>{t.name}</strong><span>{t.short}</span></li>)}</ul>
      </div></section>

      <section className="band"><div className="wrap split">
        <div><h2>Du terrain vide à votre future maison</h2><p>Voici un exemple de projet imaginé à partir d&apos;un vrai terrain. Et le vôtre, à quoi ressemblera-t-il ?</p><Link className="textlink" href="/realisations">Voir nos projets et travaux</Link></div>
        <ProjectCompare />
      </div></section>

      <section className="band grey"><div className="wrap">
        <div className="row-head"><h2>L&apos;équipe qui vous accompagne</h2><Link className="textlink" href="/equipe">Découvrir l&apos;équipe</Link></div>
        <TeamList />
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
