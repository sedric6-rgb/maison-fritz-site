"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { couloir } from "@/lib/couloir3d";

function useCorridor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? couloir(ref.current) : undefined), []);
  return ref;
}
const Photos = () => (
  <>
    <Image src="/photos/couloir-actuel.webp" alt="Couloir avant travaux, peinture verte et encadrements de portes abîmés" fill sizes="100vw" />
    <Image src="/photos/couloir-projet.webp" alt="Le même couloir après rénovation, image de projet" fill sizes="100vw" />
    <canvas aria-hidden="true" />
  </>
);

/** La rénovation avance avec le défilement. Le résultat est une image de synthèse : garder la mention. */
export function ScrollRenovation() {
  const ref = useCorridor();
  return (
    <section className="cl-defile" data-couloir="defile" ref={ref} aria-label="Un couloir avant et après rénovation">
      <div className="cl-scene">
        <div className="cl-photo"><Photos /><span className="cl-etiq">Avant</span></div>
        <div className="cl-textes">
          <h2 data-etape className="on">Votre maison est fatiguée ?</h2>
          <h2 data-etape>On reprend les murs.</h2>
          <h2 data-etape>Le sol, les portes, la lumière.</h2>
          <div data-etape><h2>Et voilà.</h2><Link className="btn btn-yellow" href="/devis?projet=Rénovation">Rénover chez moi</Link></div>
          <div className="cl-jauge" aria-hidden="true"><i /></div>
        </div>
      </div>
    </section>
  );
}

export function VirtualTour() {
  const ref = useCorridor();
  return (
    <div className="cl-visite" data-couloir="visite" ref={ref}>
      <div className="cl-photo"><Photos /><span className="cl-etiq apres">Visite 3D, démonstration</span><span className="cl-aide">Glissez pour regarder, touchez pour avancer</span></div>
      <div className="cl-boutons">
        <button type="button" className="btn btn-line">Reculer</button>
        <button type="button" className="btn btn-yellow">Avancer</button>
        <button type="button" className="textlink" aria-pressed="false">Voir avant travaux</button>
      </div>
    </div>
  );
}
