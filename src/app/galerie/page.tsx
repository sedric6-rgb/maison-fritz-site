import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cta, PageHead } from "@/components/Blocks";
import { PROJECT_IMAGES, SITE_PHOTOS, WORK_PHOTOS, type Photo } from "@/data/gallery";

export const metadata: Metadata = { title: "Galerie photos des chantiers", description: "Photos prises sur place et projets de construction et de rénovation de Maisons Fritz." };

function Grid({ photos, tag }: { photos: Photo[]; tag: string }) {
  return (
    <div className="gallery">
      {photos.map((p) => (
        <figure key={p.src} className={p.tall ? "tall" : undefined}>
          <div className="shot"><Image src={p.src} alt={`${p.title}. ${p.text}`} fill sizes="100vw" /><span className="ba-tag left">{tag}</span></div>
          <figcaption><strong>{p.title}</strong>{p.text}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <>
      <PageHead title="Galerie photos des chantiers" intro="Les chantiers en cours, les lieux tels qu'ils sont, puis les projets que nous préparons." />
      <section className="band"><div className="wrap">
        <h2>Nos chantiers en cours</h2>
        <Grid photos={WORK_PHOTOS} tag="Photo de chantier" />
        <Link className="btn btn-yellow" href="/devis?projet=Construction d'une maison">Parler de mon chantier</Link>
      </div></section>
      <section className="band grey"><div className="wrap">
        <h2>Avant travaux</h2>
        <Grid photos={SITE_PHOTOS} tag="Photo" />
      </div></section>
      <section className="band"><div className="wrap">
        <h2>Les projets</h2>
        <p className="lead">Images de synthèse du résultat prévu.</p>
        <Grid photos={PROJECT_IMAGES} tag="Image de projet" />
        <Link className="textlink" href="/realisations">Comparer avant et après</Link>
      </div></section>
      <Cta />
    </>
  );
}
