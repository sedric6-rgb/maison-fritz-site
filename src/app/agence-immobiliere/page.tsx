import type { Metadata } from "next";
import { Cta, PageHead } from "@/components/Blocks";
import { VirtualTour } from "@/components/Corridor";
import { OwnerForm, SeekerForm } from "@/components/AgencyForms";
import { SITE } from "@/data/site";
import { GUARD, MANAGEMENT, OWNER_BENEFITS, OWNER_STEPS, SEEKER_STEPS, TOUR_PRICES } from "@/data/agency";

export const metadata: Metadata = { title: "Agence immobilière", description: "Vente, location et gestion à Pointe-Noire et Brazzaville. Visite 360° avant de vous déplacer et aucun frais de visite." };

const Steps = ({ items }: { items: { title: string; text: string }[] }) => <ol className="steps">{items.map((i) => <li key={i.title}><h3>{i.title}</h3><p>{i.text}</p></li>)}</ol>;
const Included = ({ items }: { items: { title: string; text: string }[] }) => <dl className="included">{items.map((i) => <div key={i.title}><dt>{i.title}</dt><dd>{i.text}</dd></div>)}</dl>;

export default function Page() {
  return (
    <>
      <PageHead title="Visitez d'abord sur votre téléphone" intro="Vente, location et gestion à Pointe-Noire et à Brazzaville. La visite 360° vous montre chaque pièce avant le déplacement, et vous ne payez jamais pour visiter.">
        <div className="actions"><a className="btn btn-yellow" href="#proprietaire">Confier mon bien</a><a className="btn btn-line" href="#recherche">Chercher un bien</a></div>
      </PageHead>

      <section className="band visite"><div className="wrap split">
        <div><h2>Essayez la visite 3D, ici même</h2><p>Avancez dans ce couloir comme si vous y étiez. Touchez « Voir avant travaux » pour découvrir son état actuel.</p><p className="small">Démonstration avec une image de projet. Pour votre bien, la visite est faite à partir de vraies prises de vue.</p></div>
        <VirtualTour />
      </div></section>
      <section className="band" id="proprietaire"><div className="wrap">
        <h2>Propriétaire&nbsp;: moins de passage chez vous</h2>
        <p className="lead">Nous venons une seule fois filmer votre bien en 360°. Les curieux visitent en ligne, et seules les personnes vraiment intéressées se déplacent.</p>
        <Included items={OWNER_BENEFITS} />
        <Steps items={OWNER_STEPS} />
      </div></section>
      <section className="band grey"><div className="wrap">
        <h2>Le prix de la visite 360°</h2>
        <p className="lead">Le propriétaire paie une seule fois, selon la taille du bien. Le locataire ou l&apos;acheteur ne paie rien pour visiter.</p>
        <dl className="prices">{TOUR_PRICES.map((p) => <div key={p.title}><dt>{p.title}<span>{p.text}</span></dt><dd>{p.price}</dd></div>)}</dl>
        <aside className="note"><h3>Déduit avec un mandat exclusif</h3><p>Si vous confiez votre bien uniquement à Maisons Fritz, ce montant est déduit de nos honoraires à la signature. Sans exclusivité, il n&apos;est pas déduit.</p></aside>
      </div></section>
      <section className="band"><div className="wrap split top">
        <div><h2>Confiez-nous votre bien</h2><p>Répondez à ces questions, nous vous rappelons pour fixer le passage. Un reçu vous est remis à chaque paiement.</p></div>
        <OwnerForm />
      </div></section>

      <section className="band grey" id="recherche"><div className="wrap">
        <h2>Locataire ou acheteur&nbsp;: zéro frais de visite</h2>
        <Steps items={SEEKER_STEPS} />
        <aside className="note"><h3>{GUARD.title}</h3><p>{GUARD.text} <a href={`tel:${SITE.phone}`}>{SITE.phoneLabel}</a></p></aside>
      </div></section>
      <section className="band"><div className="wrap split top">
        <div><h2>Dites-nous ce que vous cherchez</h2>
          {SITE.congotoit
            ? <><p>Nos biens sont publiés sur CongoToit. Si vous n&apos;y trouvez pas le vôtre, laissez-nous vos critères.</p><a className="btn btn-dark" href={SITE.congotoit} target="_blank" rel="noopener noreferrer">Voir les annonces</a></>
            : <p>Nos biens seront publiés sur CongoToit. En attendant, laissez vos critères : nous vous écrivons quand un bien correspond.</p>}
        </div>
        <SeekerForm />
      </div></section>

      <section className="band grey"><div className="wrap">
        <h2>Après la signature, nous gérons aussi votre bien</h2>
        <p className="lead">Pour les propriétaires qui vivent à l&apos;étranger ou qui veulent être tranquilles.</p>
        <Included items={MANAGEMENT} />
      </div></section>
      <Cta title="Des travaux avant de louer ou de vendre ?" project="Rénovation" />
    </>
  );
}
