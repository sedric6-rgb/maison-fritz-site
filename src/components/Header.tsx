"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE, whatsappLink } from "@/data/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", esc); };
  }, [open]);

  return (
    <>
      <a href="#contenu" className="skip">Aller au contenu</a>
      <header className="header">
        <div className="wrap header-in">
          <Link href="/" className="brand" onClick={() => setOpen(false)}>
            <Image src="/logo/logo-noir.png" alt="Maisons Fritz, accueil" width={900} height={233} priority />
            <span>Construction et rénovation</span>
          </Link>
          <nav className="nav-desk" aria-label="Menu principal">
            {NAV.map((n) => <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}>{n.label}</Link>)}
          </nav>
          <Link href="/devis" className="btn btn-yellow header-cta">Demander un devis</Link>
          <button type="button" className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "Fermer" : "Menu"}</button>
        </div>
      </header>
      {open && (
        <div className="menu" id="menu">
          <nav aria-label="Menu mobile">
            {NAV.map((n) => <Link key={n.href} href={n.href} onClick={() => setOpen(false)} aria-current={path === n.href ? "page" : undefined}>{n.label}</Link>)}
          </nav>
          <Link href="/devis" className="btn btn-yellow" onClick={() => setOpen(false)}>Devis ou rendez-vous</Link>
          <a className="menu-tel" href={`tel:${SITE.phone}`}>{SITE.phoneLabel}</a>
        </div>
      )}
      <nav className="mobile-bar" aria-label="Contact rapide">
        <a href={`tel:${SITE.phone}`}>Appeler</a>
        <a href={whatsappLink("Bonjour Maisons Fritz, j'ai un projet de travaux.")} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <Link href="/devis" className="main" onClick={() => setOpen(false)}>Devis</Link>
      </nav>
    </>
  );
}
