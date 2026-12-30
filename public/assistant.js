/* Assistant du site : répond à partir des réponses ci-dessous, puis propose un rendez-vous sur WhatsApp.
   Pour ajouter une réponse : une ligne dans SUJETS (mots = mots ou débuts de mots, sans accents). */
(() => {
  if (window.__assistant) return;
  window.__assistant = true;
  const WA = "242065934379";
  const TEL = "+242 06 593 43 79";
  const SUJETS = [
    { id: "salut", mots: "bonjour bonsoir salut hello coucou", faible: 1, r: "Bonjour ! Dites-moi ce que vous voulez construire, rénover ou réparer, et je vous guide." },
    { id: "merci", mots: "merci super parfait daccord", faible: 1, r: "Avec plaisir. Voulez-vous qu'on fixe un rendez-vous pour avancer sur votre projet ?" },
    { id: "robot", mots: "robot ia automatique intelligence", r: "Je suis l'assistant automatique du site. Pour parler à une personne de l'équipe, choisissez le rendez-vous ou WhatsApp." },
    { id: "prix", poids: 1.8, mots: "prix cout coute couter combien tarif cher budget montant million millions fcfa estimation", r: "Le prix dépend du terrain, de la surface, de la structure et des finitions. Je préfère ne pas vous donner un chiffre au hasard : après une visite, vous recevez un devis détaillé, lot par lot.", page: ["devis", "Demander un devis"] },
    { id: "devis", mots: "devis chiffrer chiffrage", r: "Pour un devis, préparez la ville, la surface, le nombre de pièces et la date souhaitée. Des photos ou un croquis aident beaucoup. Le plus rapide est de fixer une visite.", page: ["devis", "Remplir la demande de devis"] },
    { id: "rdv", mots: "rdv rendez rencontrer visite visiter deplacer", action: "rdv" },
    { id: "delai", mots: "delai duree temps semaines longtemps rapide vite termine", phrases: ["combien de temps", "combien de mois", "quand est ce que"], r: "La durée dépend de la surface, du sol et de la saison. Le calendrier est écrit dans votre devis, étape par étape, et vous recevez un point d'avancement avec photos chaque semaine." },
    { id: "plans", mots: "plan plans architecte dessin croquis conception modele", r: "Vous n'avez pas besoin d'avoir déjà des plans. Nous partons de votre terrain, de vos besoins et de votre budget pour définir la maison avant le chiffrage." },
    { id: "terrain", mots: "terrain parcelle titre foncier cadastre notaire proprietaire acheter", r: "Avant de payer un terrain, faites contrôler les documents de propriété par un notaire et les services fonciers. Allez aussi le voir après une forte pluie : l'eau qui stagne annonce des fondations plus coûteuses. Nous pouvons visiter le terrain avec vous." },
    { id: "construire", poids: 1.3, mots: "construire construction batir villa duplex immeuble etage neuve logements", r: "Nous construisons de A à Z : étude, fondations, murs, toit, eau, électricité et finitions, avec un seul interlocuteur. Avez-vous déjà un terrain ? Une visite permet de voir ce qui est possible dessus.", page: ["construction", "Voir comment on construit"] },
    { id: "vefa", mots: "vefa achevement cle cles livraison", phrases: ["sur plan", "off plan"], r: "Avec la VEFA, vous choisissez votre maison sur plan et vous la payez par étapes pendant la construction. Le prix, le délai et les versements sont fixés dans le contrat avant la signature.", page: ["vefa", "Comprendre la VEFA"] },
    { id: "paiement", mots: "paiement payer versement acompte avance tranche echelonner credit banque pret financement mensualite", r: "Les versements suivent les étapes du chantier : fondations, murs, toit, finitions. Le calendrier est écrit dans le contrat. Gardez toujours un reçu à chaque paiement. Pour un crédit, voyez les conditions avec votre banque." },
    { id: "garantie", poids: 1.3, mots: "garantie garanties garanti assurance malfacon apres-vente sav", r: "Les garanties doivent être écrites noir sur blanc dans votre contrat. Demandez-les pendant le rendez-vous : l'équipe vous expliquera ce qui s'applique à votre projet." },
    { id: "confiance", poids: 1.3, mots: "confiance arnaque arnaquer serieux fiable peur escroc voler voleur", r: "C'est une bonne question à poser à toute entreprise. Demandez un devis détaillé, un contrat écrit, des versements liés aux étapes et des photos datées. Venez aussi rencontrer l'équipe avant de vous engager.", page: ["equipe", "Voir l'équipe"] },
    { id: "renovation", mots: "renover renovation refaire rafraichir retaper moderniser ancienne vieille agrandir agrandissement extension", r: "Nous rénovons une pièce, une toiture ou toute la maison. On commence par chercher la cause des dégâts, puis on classe les travaux : urgent, utile, ou à faire plus tard.", page: ["renovation", "Voir des exemples de rénovation"] },
    { id: "fissure", poids: 1.6, mots: "fissure fissures fissurer lezarde craque", r: "Prenez une photo avec une pièce de monnaie à côté et notez la date. Une fissure fine de surface est souvent sans gravité. Si elle est large, en escalier ou si elle s'agrandit, faites-la voir rapidement. Si un mur ou un plafond menace de tomber, sortez et n'y retournez pas." },
    { id: "humidite", poids: 1.3, mots: "humidite humide moisissure moisi salpetre infiltration tache cloque", r: "Repeindre ne suffit pas : l'humidité revient si la cause reste. Elle peut venir du toit, d'un tuyau ou du sol. Repérez si la tache grandit après la pluie, cela aide à trouver l'origine. Une visite permet de confirmer." },
    { id: "fuite", mots: "fuite fuir coule couler goutte inondation inonder degat", r: "Coupez l'arrivée d'eau si vous le pouvez, éloignez l'eau des appareils électriques et prenez des photos. Envoyez-les ensuite sur WhatsApp pour une intervention.", urgent: 1 },
    { id: "toit", poids: 1.2, mots: "toit toiture tole toles tuile charpente gouttiere couverture", r: "Pour un toit, vérifiez après la pluie où l'eau entre et notez l'endroit. Ne montez pas vous-même sur une toiture abîmée. Nous refaisons la charpente, la couverture et les gouttières. L'idéal est d'agir avant la saison des pluies." },
    { id: "elec", mots: "electricite electrique electricien courant prise prises tableau disjoncteur cable etincelle court-circuit groupe", r: "Si une prise chauffe, sent le brûlé ou fait des étincelles, coupez le courant au tableau et n'y touchez plus. Nous remettons les installations en état : tableau, mise à la terre, prises, éclairage et groupe électrogène.", urgent: 1 },
    { id: "plomberie", mots: "plomberie plombier eau sanitaire toilette toilettes wc douche robinet evacuation bouche reservoir surpresseur tuyau", r: "Nous intervenons sur les arrivées et évacuations d'eau, les salles de bain, les réservoirs et les surpresseurs. Dites à l'équipe si le problème touche une seule pièce ou toute la maison." },
    { id: "clim", mots: "clim climatisation climatiseur split chaleur froid", r: "La puissance d'un climatiseur se choisit selon la surface, l'ensoleillement et l'isolation de la pièce. Trop faible, il tourne sans arrêt. Nous vous conseillons, puis nous posons et entretenons les appareils." },
    { id: "finition", mots: "carrelage carreleur carreau peinture peindre peintre plafond staff platre facade decoration enduit", r: "Pour des finitions qui durent, le mur ou le sol doit être sec et bien préparé avant la peinture ou le carrelage. Achille, notre chef peintre, et Bifalda, peintre, s'occupent de la peinture.", page: ["metiers", "Voir tous les métiers"] },
    { id: "ouvertures", mots: "porte portes fenetre fenetres menuiserie menuisier aluminium placard cuisine portail grille soudure metallerie garde-corps", r: "Nous faisons les portes, placards, fenêtres en aluminium, portails, grilles et garde-corps. Près de la mer, l'aluminium résiste mieux que l'acier ordinaire." },
    { id: "cloture", poids: 1.1, mots: "cloture mur muret maconnerie macon beton dalle fondation fondations escalier terrassement", r: "Nous réalisons les fondations, dalles, murs, clôtures et escaliers. Tout commence par le sol : c'est lui qui décide du type de fondations. Une visite est donc indispensable avant de chiffrer.", page: ["metiers", "Voir tous les métiers"] },
    { id: "ferraillage", mots: "ferraillage ferrailleur ferrailler armature armatures acier poteau poteaux poutre poutres coffrage", poids: 1.2, phrases: ["combien de fer"], r: "Les armatures en acier donnent sa résistance au béton. Leur diamètre, leur espacement et leur enrobage doivent suivre le plan de structure et être contrôlés avant de couler. Sylvain, notre chef ferrailleur, s'en occupe.", page: ["metiers", "Voir tous les métiers"] },
    { id: "petits", mots: "petit petits reparation reparer depannage bricolage ponctuel", r: "Oui, nous intervenons aussi pour de petits travaux. Décrivez le besoin et envoyez une photo sur WhatsApp : c'est souvent suffisant pour savoir quoi faire." },
    { id: "gestion", poids: 1.3, mots: "gestion gerer louer location locataire loyer loyers bail vendre vente agence mandat", r: "Nous pouvons louer, vendre ou gérer votre bien. Nous le filmons une fois en 360°, puis seules les personnes vraiment intéressées se déplacent. Vous recevez un compte rendu et vous validez les dépenses.", page: ["agence-immobiliere", "Confier mon bien"] },
    { id: "recherche", poids: 1.5, mots: "appartement studio logement", phrases: ["maison a louer", "je cherche une maison", "je cherche un appartement", "je cherche un logement", "acheter une maison", "a louer"], r: "Donnez-nous vos critères : ville, quartier, budget et nombre de chambres. Vous regardez le bien en 360° sur votre téléphone, puis vous venez seulement s'il vous convient. La visite est gratuite.", page: ["agence-immobiliere", "Donner mes critères"] },
    { id: "visite", poids: 2, mots: "demarcheur demarcheurs 360 virtuelle 3d", phrases: ["frais de visite", "payer la visite", "payer pour visiter"], r: "Chez Maisons Fritz, la visite est toujours gratuite. Vous regardez d'abord le bien en 360° sur votre téléphone. Si quelqu'un vous demande de payer pour visiter en notre nom, ne payez pas et prévenez-nous.", page: ["agence-immobiliere", "Voir l'agence immobilière"] },
    { id: "diaspora", poids: 1.2, mots: "etranger france europe diaspora distance canada belgique visio paris", r: "Beaucoup de projets se préparent depuis l'étranger. Vous recevez des photos et un point chaque semaine, et nous vous appelons en vidéo depuis le chantier. On peut commencer par un appel vidéo." },
    { id: "zone", mots: "ville zone quartier pointe-noire pointe noire brazzaville dolisie congo intervenez situe adresse bureau", r: "Nous travaillons surtout à Pointe-Noire et à Brazzaville. Pour une autre ville du Congo, donnez-la à l'équipe : elle vous dira si une intervention est possible." },
    { id: "saison", mots: "pluie pluies saison periode seche", r: "La grande saison sèche, de juin à septembre environ, facilite les fouilles et les fondations. Pour en profiter, il vaut mieux préparer les plans et le devis plusieurs mois avant." },
    { id: "mer", mots: "mer marin sel rouille rouiller corrosion plage", r: "Près de la mer, l'air salin attaque le fer. Il faut bien enrober les armatures de béton, protéger les pièces métalliques et préférer l'aluminium pour les ouvertures." },
    { id: "equipe", mots: "equipe nzousi ntsimba bifalda achille sylvain mavinga nephly chef responsable", r: "Nzousi dirige l'équipe, Ntsimba suit la technique, Sylvain le ferraillage, Achille la peinture avec Bifalda, et Nephly Mavinga l'administratif.", page: ["equipe", "Voir l'équipe"] },
    { id: "emploi", poids: 1.6, mots: "emploi travail recrutement embauche stage cv artisan postuler", r: "Vous êtes du métier ? Présentez-vous sur WhatsApp avec votre spécialité, votre ville et des photos de vos travaux.", page: ["equipe", "Proposer mes services"] },
    { id: "photos", mots: "photo photos realisation realisations exemple exemples galerie voir chantiers", r: "Vous pouvez voir nos photos et nos projets dans la galerie. Les images marquées « projet » montrent le résultat prévu, pas encore construit.", page: ["galerie", "Ouvrir la galerie"] },
    { id: "contact", mots: "contact telephone numero appeler joindre whatsapp email humain conseiller personne parler horaire horaires ouvert", r: `Vous pouvez joindre l'équipe au ${TEL}, par appel ou sur WhatsApp.`, wa: 1 },
  ];

  SUJETS.push({ ...SUJETS.find((s) => s.id === "construire"), mots: "maison maisons chambre chambres", poids: 0.5 }); // mots vagues, seulement si rien de plus précis

  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/['’]/g, " ").replace(/[^a-z0-9\- ]/g, " ").replace(/\s+/g, " ").trim();
  const near = (a, b) => { // une faute de frappe tolérée sur les mots longs
    if (Math.abs(a.length - b.length) > 1 || Math.min(a.length, b.length) < 6) return false;
    let i = 0; while (i < Math.min(a.length, b.length) && a[i] === b[i]) i++;
    let j = 0; while (j < Math.min(a.length, b.length) - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
    return Math.max(a.length, b.length) - i - j <= 1;
  };
  const VIDES = new Set("le la les un une des de du et ou a au aux je tu il nous vous on mon ma mes votre vos pour avec dans est ce que qui quoi comment faire fait ca se sa son en ne pas plus j ai d l c s y bien tres peut peux pouvez voudrais veux".split(" "));
  const CONNUS = new Set(SUJETS.flatMap((s) => s.mots.split(" ")));
  function trouver(q) {
    const t = norm(q), mots = t.split(" ").filter((m) => m && !VIDES.has(m));
    let best = null, top = 0;
    for (const s of SUJETS) {
      let n = 0;
      for (const p of s.phrases || []) if (t.includes(p)) n += 4;
      const cles = s.mots.split(" ");
      for (const m of mots) {
        if (cles.includes(m)) n += 2;
        else if (cles.some((c) => (c.length > 4 && m.length > 4 && (m.startsWith(c) || c.startsWith(m))) || (!CONNUS.has(m) && near(m, c)))) n += 1.5;
      }
      if (s.faible) n *= 0.4;
      n *= s.poids || 1;
      if (["construire", "zone", "contact", "photos", "renovation"].includes(s.id)) n *= 0.8; // sujets larges : le sujet précis passe devant
      if (n > top) { top = n; best = s; }
    }
    return top >= 0.7 ? best : null;
  }
  window.__assistantTrouver = (q) => trouver(q)?.id || null;

  const css = `
.as-btn{position:fixed;right:14px;bottom:calc(74px + env(safe-area-inset-bottom));z-index:24;display:flex;align-items:center;gap:9px;min-height:54px;padding:0 18px 0 14px;border:2px solid #fff;border-radius:27px;background:var(--plan);color:#fff;font:inherit;font-weight:700;cursor:pointer;box-shadow:0 4px 16px rgb(15 32 50/.35)}
.as-btn svg{width:26px;height:26px}
@media(max-width:759px){.as-btn{width:56px;height:56px;padding:0;justify-content:center;border-radius:50%}.as-btn span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}.as-btn[hidden],.as[hidden],.as-hint[hidden]{display:none}
.as-hint{position:fixed;right:14px;bottom:calc(138px + env(safe-area-inset-bottom));z-index:24;width:min(270px,calc(100vw - 28px));background:#fff;color:var(--encre);border-radius:12px 12px 2px 12px;padding:14px 44px 14px 16px;box-shadow:0 6px 24px rgb(15 32 50/.3);line-height:1.4}
.as-hint button{position:absolute;right:2px;top:2px;width:44px;height:44px;border:0;background:none;font:inherit;font-size:1.4rem;color:var(--gris);cursor:pointer}
.as{position:fixed;inset:auto 0 0;z-index:40;height:min(86dvh,680px);display:flex;flex-direction:column;background:#fff;color:var(--encre);border-radius:14px 14px 0 0;box-shadow:0 0 0 100vmax rgb(15 32 50/.5);overflow:hidden}
.as header{display:flex;align-items:center;justify-content:space-between;gap:12px;background:var(--plan);color:#fff;padding:12px 8px 12px 18px}
.as header strong{display:block;font-size:1.1rem;line-height:1.3}.as header span{font-size:.92rem;color:#dbe7f2}
.as header button{min-width:44px;min-height:44px;border:0;background:none;color:#fff;font:inherit;font-weight:700;cursor:pointer;padding:0 12px}
.as-log{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:18px 16px;display:flex;flex-direction:column;gap:10px;background:var(--beton)}
.as-log p{max-width:86%;padding:11px 14px;border-radius:12px;line-height:1.5;white-space:pre-line;overflow-wrap:anywhere}
.as-log .b{align-self:flex-start;background:#fff;border-bottom-left-radius:2px}.as-log .u{align-self:flex-end;background:var(--plan);color:#fff;border-bottom-right-radius:2px}
.as-ch{display:flex;flex-wrap:wrap;gap:8px;margin-top:2px}
.as-ch button,.as-ch a{display:inline-flex;align-items:center;min-height:44px;padding:8px 14px;border:1.5px solid var(--plan);border-radius:22px;background:#fff;color:var(--plan);font:inherit;font-weight:700;font-size:1rem;line-height:1.25;text-decoration:none;cursor:pointer;text-align:left}
.as-ch .go{background:var(--jaune);border-color:var(--jaune);color:var(--encre)}
.as form{display:flex;gap:8px;padding:12px;border-top:1px solid var(--trait);padding-bottom:calc(12px + env(safe-area-inset-bottom))}
.as input{flex:1;min-width:0;min-height:48px;padding:0 14px;border:1.5px solid #75828e;border-radius:24px;font:inherit;font-size:1rem;color:inherit;background:#fff}
.as form button{min-height:48px;padding:0 18px;border:0;border-radius:24px;background:var(--encre);color:#fff;font:inherit;font-weight:700;cursor:pointer}
@media(min-width:760px){.as{inset:auto 24px 24px auto;width:410px;height:min(76vh,640px);border-radius:14px;box-shadow:0 12px 48px rgb(15 32 50/.4)}}
@media(min-width:1270px){.as-btn{right:24px;bottom:24px}.as-hint{right:24px;bottom:90px}}`;
  const el = (tag, o = {}, ...k) => { const e = document.createElement(tag); for (const [a, v] of Object.entries(o)) { if (a === "class") e.className = v; else if (a.startsWith("on")) e[a] = v; else e.setAttribute(a, v); } e.append(...k); return e; };
  const mono = !!document.querySelector("[data-p]"); // version en une seule page
  const lien = (p) => (mono ? "#/" : "/") + p;
  const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;

  document.head.append(el("style", {}, css));
  const btn = el("button", { class: "as-btn", type: "button", "aria-haspopup": "dialog", onclick: () => ouvrir() });
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16v12H11l-5 4v-4H4z"/><path d="M8 9h8M8 12h5" stroke-linecap="round"/></svg><span>Une question\u00a0?</span>';
  const hint = el("div", { class: "as-hint", hidden: "" }, "Un projet ou un souci dans la maison\u00a0? Je vous conseille en deux minutes.", el("button", { type: "button", "aria-label": "Fermer ce message", onclick: () => { hint.hidden = true; } }, "×"));
  const log = el("div", { class: "as-log", role: "log", "aria-live": "polite" });
  const champ = el("input", { type: "text", "aria-label": "Votre message", placeholder: "Écrivez votre question", autocomplete: "off", maxlength: "300", enterkeyhint: "send" });
  const form = el("form", { onsubmit: (e) => { e.preventDefault(); const v = champ.value.trim(); if (v) { champ.value = ""; recevoir(v); } } }, champ, el("button", { type: "submit" }, "Envoyer"));
  const box = el("section", { class: "as", role: "dialog", "aria-label": "Assistant Maisons Fritz", hidden: "" },
    el("header", {}, el("div", {}, el("strong", {}, "Assistant Maisons Fritz"), el("span", {}, "Conseils et rendez-vous")), el("button", { type: "button", onclick: () => fermer() }, "Fermer")), log, form);
  document.body.append(btn, hint, box);

  let debut = false, nb = 0, rdv = null, dernier = "", sujet = "";
  const bas = () => { log.scrollTop = log.scrollHeight; };
  const dire = (t) => { const p = el("p", { class: "b" }, t); log.append(p); if (p.offsetHeight > log.clientHeight * 0.8) p.scrollIntoView(); else bas(); };
  const choix = (items) => {
    log.querySelectorAll(".as-ch").forEach((c) => c.remove());
    log.append(el("div", { class: "as-ch" }, ...items.map((i) => i.href
      ? el("a", { class: i.go ? "go" : "", href: i.href, ...(i.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : { onclick: () => fermer() }) }, i.t)
      : el("button", { type: "button", class: i.go ? "go" : "", onclick: i.f || (() => recevoir(i.t)) }, i.t))));
    bas();
  };
  const RDV = { t: "Prendre rendez-vous", go: 1, f: () => { log.append(el("p", { class: "u" }, "Prendre rendez-vous")); demarrerRdv(); } };

  const ETAPES = [
    { k: "Projet", q: "Très bien, fixons un rendez-vous. C'est pour quel projet ?", c: ["Construire une maison", "Rénover", "Travaux ou réparation", "Acheter sur plan (VEFA)", "Louer, vendre ou gérer un bien"] },
    { k: "Lieu du projet", q: "Dans quelle ville et quel quartier ?", c: ["Pointe-Noire", "Brazzaville"] },
    { k: "Type de rendez-vous", q: "Comment préférez-vous échanger ?", c: ["Visite sur place", "Appel téléphonique", "Appel vidéo"] },
    { k: "Disponibilité", q: "Quand êtes-vous disponible ? Vous pouvez écrire un jour et une heure.", c: ["Dès que possible", "Cette semaine", "La semaine prochaine", "Le week-end"] },
    { k: "Nom", q: "Dernière question : quel est votre nom ?", c: [] },
  ];
  function demarrerRdv() { rdv = { i: 0, rep: [] }; poser(); }
  function poser() { const e = ETAPES[rdv.i]; dire(e.q); choix([...e.c.map((t) => ({ t })), { t: "Annuler", f: () => { rdv = null; dire("Pas de souci. Quelle est votre question ?"); choix([RDV]); } }]); if (!e.c.length) champ.focus(); }
  function finRdv() {
    const l = ETAPES.map((e, i) => `${e.k} : ${rdv.rep[i]}`);
    if (dernier) l.push(`Ma question : ${dernier}`);
    const t = ["Bonjour Maisons Fritz, je souhaite un rendez-vous.", "", ...l].join("\n");
    dire(`Merci ${rdv.rep[4]}. Votre demande est prête. Touchez le bouton jaune, puis Envoyer dans WhatsApp : l'équipe vous confirmera le rendez-vous.`);
    rdv = null;
    choix([{ t: "Envoyer ma demande sur WhatsApp", go: 1, href: wa(t) }, { t: "J'ai une autre question", f: () => { dire("Je vous écoute."); choix([RDV]); champ.focus(); } }]);
  }

  function recevoir(texte) {
    log.append(el("p", { class: "u" }, texte)); bas();
    if (rdv) { rdv.rep.push(texte); rdv.i++; return rdv.i < ETAPES.length ? poser() : finRdv(); }
    const s = trouver(texte);
    if (s?.action === "rdv") return demarrerRdv();
    if (!s?.faible) dernier = texte;
    if (!s) {
      dire("Je n'ai pas de réponse sûre à cette question, et je préfère ne pas inventer. L'équipe peut vous répondre directement.");
      return choix([RDV, { t: "Poser ma question sur WhatsApp", href: wa(`Bonjour Maisons Fritz, j'ai une question : ${texte}`) }]);
    }
    nb++;
    dire(s.r);
    if (nb >= 2 && !s.faible && !s.urgent && sujet !== s.id) dire("Le mieux est d'en parler avec l'équipe, sur place ou par téléphone. On fixe un rendez-vous ?");
    sujet = s.id;
    choix([
      ...(s.urgent ? [{ t: "Envoyer une photo sur WhatsApp", go: 1, href: wa(`Bonjour Maisons Fritz, j'ai besoin d'une intervention : ${texte}`) }, { ...RDV, go: 0 }] : [RDV]),
      ...(s.wa ? [{ t: "Écrire sur WhatsApp", href: wa("Bonjour Maisons Fritz") }, { t: "Appeler", href: "tel:+242065934379" }] : []),
      ...(s.page ? [{ t: s.page[1], href: lien(s.page[0]) }] : []),
    ]);
  }
  function ouvrir() {
    hint.hidden = true; box.hidden = false; btn.hidden = true;
    if (!debut) {
      debut = true;
      dire("Bonjour ! Je suis l'assistant automatique de Maisons Fritz. Posez-moi votre question sur vos travaux, je vous conseille et je peux préparer votre rendez-vous.");
      choix([{ t: "Je veux construire" }, { t: "Je veux rénover" }, { t: "Combien ça coûte ?" }, { t: "J'ai une fuite" }, RDV]);
    }
    if (matchMedia("(min-width:760px)").matches) champ.focus();
  }
  function fermer() { box.hidden = true; btn.hidden = false; btn.focus({ preventScroll: true }); }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !box.hidden) fermer(); });
  setTimeout(() => {
    let vu = false; try { vu = sessionStorage.getItem("as-vu"); sessionStorage.setItem("as-vu", "1"); } catch {}
    if (!vu && box.hidden && !debut) { hint.hidden = false; setTimeout(() => { hint.hidden = true; }, 12000); }
  }, 15000);
})();
