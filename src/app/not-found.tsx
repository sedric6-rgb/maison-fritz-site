import Link from "next/link";
import { PageHead } from "@/components/Blocks";
export default function NotFound() {
  return <PageHead title="Cette page n'existe pas" intro="Le lien est peut-être ancien. Repartez de l'accueil ou décrivez-nous directement votre projet."><div className="actions"><Link className="btn btn-yellow" href="/">Retour à l&apos;accueil</Link><Link className="btn btn-line" href="/devis">Demander un devis</Link></div></PageHead>;
}
