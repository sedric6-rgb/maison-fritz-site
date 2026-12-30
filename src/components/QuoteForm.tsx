"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { PROJECT_TYPES, QUOTE_CHOICES, SITE, whatsappLink } from "@/data/site";

/** Question à laquelle on répond d'une touche. */
function Choice({ name, title, options, value, required }: { name: string; title: string; options: string[]; value?: string; required?: boolean }) {
  return (
    <fieldset className="choix"><legend>{title}</legend>
      {options.map((o) => <label key={o}><input type="radio" name={name} value={o} defaultChecked={o === value} required={required} /><span>{o}</span></label>)}
    </fieldset>
  );
}

export function QuoteForm() {
  const query = useSearchParams();
  const project = PROJECT_TYPES.find((p) => p === query.get("projet")) || "";
  const [kind, setKind] = useState<"devis" | "rdv">(query.get("type") === "rdv" ? "rdv" : "devis");
  const [message, setMessage] = useState("");

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) || "").trim();
    const when = get("date") ? new Date(`${get("date")}T12:00:00`).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }) : "";
    const lines: [string, string][] = [
      ["Projet", get("projet")], ["Ville et quartier", get("ville")], ["Surface", get("surface")], ["Budget", get("budget")], ["Délai", get("delai")],
      ["Date souhaitée", when], ["Moment", kind === "rdv" ? get("moment") : ""], ["Rendez-vous", kind === "rdv" ? get("lieu") : ""],
      ["Nom", get("nom")], ["Téléphone", get("tel")], ["Détails", get("details")],
    ];
    const text = [`Bonjour Maisons Fritz, je souhaite ${kind === "rdv" ? "un rendez-vous" : "un devis"}.`, "", ...lines.filter(([, v]) => v).map(([k, v]) => `${k} : ${v}`)].join("\n");
    setMessage(text);
    window.open(whatsappLink(text), "_blank", "noopener");
  }

  if (message) return (
    <div className="sent" role="status">
      <h2>Il reste une étape : envoyer le message</h2>
      <p>Votre demande est prête dans WhatsApp. Appuyez sur Envoyer pour qu&apos;elle nous parvienne.</p>
      <pre>{message}</pre>
      <div className="actions">
        <a className="btn btn-yellow" href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">Ouvrir WhatsApp</a>
        <a className="btn btn-line" href={`mailto:${SITE.email}?subject=${encodeURIComponent("Demande depuis le site")}&body=${encodeURIComponent(message)}`}>Envoyer par e-mail</a>
      </div>
      <button type="button" className="textlink" onClick={() => setMessage("")}>Faire une nouvelle demande</button>
    </div>
  );

  return (
    <form className="form" onSubmit={submit}>
      <fieldset className="switch">
        <legend>Vous souhaitez</legend>
        <label><input type="radio" name="kind" checked={kind === "devis"} onChange={() => setKind("devis")} /><span>Un devis</span></label>
        <label><input type="radio" name="kind" checked={kind === "rdv"} onChange={() => setKind("rdv")} /><span>Un rendez-vous</span></label>
      </fieldset>
      <Choice name="projet" title="Votre projet" options={PROJECT_TYPES} value={project} required />
      {kind === "devis" ? (
        <>
          <Choice name="surface" title="Surface" options={QUOTE_CHOICES.surface} />
          <Choice name="budget" title="Budget en FCFA" options={QUOTE_CHOICES.budget} />
          <Choice name="delai" title="Quand commencer ?" options={QUOTE_CHOICES.delai} />
        </>
      ) : (
        <>
          <label>Date souhaitée<input name="date" type="date" required /></label>
          <Choice name="moment" title="Moment" options={QUOTE_CHOICES.moment} value="Matin" />
          <Choice name="lieu" title="Où se voir ?" options={QUOTE_CHOICES.lieu} value="Sur le terrain ou le chantier" />
        </>
      )}
      <label>Ville et quartier du projet<input name="ville" required placeholder="Pointe-Noire, Tié-Tié" /></label>
      <div className="two">
        <label>Votre nom<input name="nom" required autoComplete="name" /></label>
        <label>Téléphone<input name="tel" type="tel" required autoComplete="tel" placeholder="+242" /></label>
      </div>
      <label>Un détail à ajouter ? (facultatif)<textarea name="details" rows={2} /></label>
      <button className="btn btn-yellow" type="submit">Continuer sur WhatsApp</button>
      <p className="small">Vous pourrez joindre des photos dans WhatsApp. Vos réponses partent uniquement dans votre message. Ce site ne les enregistre pas.</p>
    </form>
  );
}
