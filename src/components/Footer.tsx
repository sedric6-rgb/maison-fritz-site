import Image from "next/image";
import Link from "next/link";
import { NAV, SITE, whatsappLink } from "@/data/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <div>
          <Image src="/logo/logo-blanc.png" alt="Maisons Fritz" width={440} height={114} />
          <p>Construction, rénovation et gestion immobilière à Pointe-Noire et à Brazzaville.</p>
        </div>
        <nav aria-label="Pied de page">
          {NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
          <Link href="/devis">Devis et rendez-vous</Link>
        </nav>
        <address>
          <a className="big" href={`tel:${SITE.phone}`}>{SITE.phoneLabel}</a>
          <a href={whatsappLink("Bonjour Maisons Fritz")} target="_blank" rel="noopener noreferrer">Écrire sur WhatsApp</a>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </address>
      </div>
      <p className="wrap legal">© {new Date().getFullYear()} Maisons Fritz, République du Congo</p>
    </footer>
  );
}
