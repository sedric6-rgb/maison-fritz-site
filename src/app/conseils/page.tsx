import type { Metadata } from "next";
import { Cta, PageHead } from "@/components/Blocks";
import { FAQ, TIPS, VIDEOS, VIDEO_TOPICS } from "@/data/advice";
import { whatsappLink } from "@/data/site";

export const metadata: Metadata = { title: "Vidéos, astuces et questions", description: "Conseils pour construire et rénover au Congo : terrain, devis, saison, air marin, paiements." };
export default function Page() {
  return (
    <>
      <PageHead title="Vidéos, astuces et questions" intro="De quoi préparer votre chantier et éviter les erreurs qui coûtent cher.">
        <nav className="jump" aria-label="Sur cette page"><a href="#videos">Vidéos</a><a href="#astuces">Astuces</a><a href="#questions">Questions</a></nav>
      </PageHead>
      <section className="band" id="videos"><div className="wrap">
        <h2>Astuces en vidéo</h2>
        {VIDEOS.length ? <div className="videos">{VIDEOS.map((v) => (
          <article key={v.youtubeId}><iframe src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}`} title={v.title} loading="lazy" allowFullScreen /><h3>{v.title}</h3><p>{v.summary}</p></article>))}</div>
        : <div className="soon"><p>Les premières vidéos sont en préparation. Au programme :</p><ul>{VIDEO_TOPICS.map((t) => <li key={t}>{t}</li>)}</ul></div>}
      </div></section>
      <section className="band grey" id="astuces"><div className="wrap split top"><h2>Les bons réflexes</h2>
        <div className="tips">{TIPS.map((t) => <article key={t.title}><h3>{t.title}</h3>{t.text.map((p) => <p key={p}>{p}</p>)}</article>)}</div>
      </div></section>
      <section className="band" id="questions"><div className="wrap split top">
        <div><h2>Vos questions</h2><p>Vous ne trouvez pas la réponse ?</p><a className="btn btn-dark" href={whatsappLink("Bonjour Maisons Fritz, j'ai une question : ")} target="_blank" rel="noopener noreferrer">Poser ma question</a></div>
        <div className="faq">{FAQ.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
      </div></section>
      <Cta />
    </>
  );
}
