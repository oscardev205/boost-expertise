import Link from "next/link";
import RevealOnScroll from "./RevealOnScroll";

// Props : titre, texte et libellé du bouton personnalisables, car ce
// bandeau sera réutilisé sur plusieurs pages (accueil, services,
// équipe...) avec un message adapté à chaque contexte.
interface CtaBandProps {
  title: string;
  description: string;
  buttonLabel?: string; // "?" = valeur par défaut fournie plus bas si absente
}

export default function CtaBand({
  title,
  description,
  buttonLabel = "Réserver mon appel gratuit",
}: CtaBandProps) {
  return (
    <section className="mx-auto max-w-[1180px] px-6 pb-24">
      <RevealOnScroll>
        <div className="rounded-3xl bg-gradient-to-br from-primary to-accent px-10 py-16 text-center text-white">
          <h2 className="text-white">{title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/90">{description}</p>
          <Link
            href="/contact"
            className="mt-7 inline-block rounded-lg bg-white px-8 py-3.5 text-sm font-semibold text-primary-dark shadow-lg transition-transform hover:-translate-y-0.5"
          >
            {buttonLabel}
          </Link>
        </div>
      </RevealOnScroll>
    </section>
  );
}