"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { PROJECT_TYPES, SITE, whatsappLink } from "@/data/site";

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
      ["Projet", get("projet")], ["Ville et quartier", get("ville")], ["Surface", get("surface")], ["Budget", get("budget")],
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
      <label>Votre projet<select name="projet" defaultValue={project} required><option value="" disabled>Choisir</option>{PROJECT_TYPES.map((p) => <option key={p}>{p}</option>)}</select></label>
      <label>Ville et quartier du projet<input name="ville" required placeholder="Pointe-Noire, Tié-Tié" /></label>
      {kind === "devis" ? (
        <div className="two">
          <label>Surface (facultatif)<input name="surface" placeholder="120 m²" /></label>
          <label>Budget en FCFA (facultatif)<input name="budget" inputMode="numeric" /></label>
        </div>
      ) : (
        <>
          <div className="two">
            <label>Date souhaitée<input name="date" type="date" required /></label>
            <label>Moment<select name="moment"><option>Matin</option><option>Après-midi</option><option>Fin de journée</option></select></label>
          </div>
          <label>Où se voir ?<select name="lieu"><option>Sur le terrain ou le chantier</option><option>Par téléphone</option><option>En appel vidéo</option></select></label>
        </>
      )}
      <div className="two">
        <label>Votre nom<input name="nom" required autoComplete="name" /></label>
        <label>Téléphone<input name="tel" type="tel" required autoComplete="tel" placeholder="+242" /></label>
      </div>
      <label>Décrivez vos travaux (facultatif)<textarea name="details" rows={4} /></label>
      <button className="btn btn-yellow" type="submit">Continuer sur WhatsApp</button>
      <p className="small">Vos réponses partent uniquement dans votre message. Ce site ne les enregistre pas.</p>
    </form>
  );
}
