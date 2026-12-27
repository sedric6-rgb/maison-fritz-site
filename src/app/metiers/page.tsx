import type { Metadata } from "next";
import Link from "next/link";
import { Cta, PageHead } from "@/components/Blocks";
import { TRADE_GROUPS } from "@/data/trades";

export const metadata: Metadata = { title: "Travaux et métiers du bâtiment", description: "Maçonnerie, béton armé, toiture, plomberie, électricité, carrelage, peinture : tous les travaux du bâtiment au Congo." };
export default function Page() {
  return (
    <>
      <PageHead title="Un chantier complet ou un seul métier" intro="Nous réunissons les grands métiers du bâtiment. Faites-nous intervenir sur tout le projet ou seulement là où vous en avez besoin." />
      {TRADE_GROUPS.map((g, i) => (
        <section key={g.title} className={`band${i % 2 ? " grey" : ""}`}><div className="wrap split top trades">
          <h2>{g.title}</h2>
          <div>{g.trades.map((t, j) => (
            <details key={t.name} open={i === 0 && j === 0}><summary><strong>{t.name}</strong><span>{t.short}</span></summary>
              <ul>{t.tasks.map((x) => <li key={x}>{x}</li>)}</ul>
              <Link className="textlink" href="/devis?projet=Travaux%20ponctuels">Demander un devis pour ces travaux</Link>
            </details>))}
          </div>
        </div></section>
      ))}
      <Cta title="Vous ne savez pas quel métier appeler ?" project="Travaux ponctuels" />
    </>
  );
}
