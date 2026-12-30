"use client";
import { whatsappLink } from "@/data/site";

/** Le nom de chaque champ devient sa ligne dans le message WhatsApp. data-intro est repris par la version en page unique. */
function LeadForm({ intro, children }: { intro: string; children: React.ReactNode }) {
  return (
    <form className="form" data-intro={intro} onSubmit={(e) => {
      e.preventDefault();
      const lines = [...new FormData(e.currentTarget)].filter(([, v]) => String(v).trim()).map(([k, v]) => `${k} : ${v}`);
      window.open(whatsappLink([intro, "", ...lines].join("\n")), "_blank", "noopener");
    }}>
      {children}
      <div className="two">
        <label>Votre nom<input name="Nom" required autoComplete="name" /></label>
        <label>Téléphone<input name="Téléphone" type="tel" required autoComplete="tel" placeholder="+242" /></label>
      </div>
      <button className="btn btn-yellow" type="submit">Continuer sur WhatsApp</button>
      <p className="small">Votre message s&apos;ouvre dans WhatsApp, il reste à appuyer sur Envoyer. Ce site n&apos;enregistre rien.</p>
    </form>
  );
}
const Kind = () => <label>Type de bien<select name="Type de bien"><option>Maison</option><option>Appartement</option><option>Studio</option><option>Terrain</option><option>Bureau ou local</option></select></label>;

export function OwnerForm() {
  return (
    <LeadForm intro="Bonjour Maisons Fritz, je souhaite vous confier un bien.">
      <div className="two">
        <label>Vous voulez<select name="Je veux"><option>Louer</option><option>Vendre</option><option>Faire gérer</option></select></label>
        <Kind />
      </div>
      <label>Ville et quartier<input name="Ville et quartier" required placeholder="Pointe-Noire, Tié-Tié" /></label>
      <div className="two">
        <label>Nombre de chambres (facultatif)<input name="Chambres" inputMode="numeric" /></label>
        <label>Prix souhaité en FCFA (facultatif)<input name="Prix souhaité" inputMode="numeric" /></label>
      </div>
    </LeadForm>
  );
}

export function SeekerForm() {
  return (
    <LeadForm intro="Bonjour Maisons Fritz, je cherche un bien.">
      <div className="two">
        <label>Vous voulez<select name="Je veux"><option>Louer</option><option>Acheter</option></select></label>
        <Kind />
      </div>
      <label>Ville et quartiers<input name="Ville et quartiers" required placeholder="Brazzaville, Moungali" /></label>
      <div className="two">
        <label>Budget en FCFA<input name="Budget" inputMode="numeric" required /></label>
        <label>Nombre de chambres (facultatif)<input name="Chambres" inputMode="numeric" /></label>
      </div>
      <label>Date d&apos;entrée souhaitée (facultatif)<input name="Date d'entrée" placeholder="Dès que possible" /></label>
    </LeadForm>
  );
}
