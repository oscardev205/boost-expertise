import type { Metadata } from "next";
import { notFound } from "next/navigation"; // fonction Next.js qui affiche la page 404 standard
import Link from "next/link";
import { ArrowLeft, Check, Globe, Share2, Zap, Target, LucideIcon } from "lucide-react";
import { services, getServiceBySlug } from "@/data/services";
import CtaBand from "@/components/shared/CtaBand";
import RevealOnScroll from "@/components/shared/RevealOnScroll";

const icons: Record<string, LucideIcon> = { Globe, Share2, Zap, Target };

// generateStaticParams : dit à Next.js à l'AVANCE (au moment du build)
// quelles valeurs de [slug] existent, pour générer chaque page en HTML
// statique plutôt que de la construire à chaque visite. Résultat :
// pages de service ultra-rapides, comme des pages HTML classiques.
export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

// generateMetadata : génère un <title> et une <meta description>
// DIFFÉRENTS pour chaque service (ex: "Création de sites web — Boost
// Expertise" plutôt que le titre générique du layout.tsx). Excellent
// pour le référencement (SEO) : chaque page a un titre unique et pertinent.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
  // Next.js 15 : params est une Promise (changement récent par rapport
  // aux versions précédentes), d'où le "await" ci-dessous.
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  // Si le slug ne correspond à aucun service connu, on retourne un
  // titre neutre plutôt que de planter — la fonction du composant de
  // page (plus bas) gère le vrai 404 avec notFound().
  if (!service) return { title: "Service introuvable — Boost Expertise" };

  return {
    title: `${service.title} — Boost Expertise`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  // Si quelqu'un visite une URL du type /services/service-inexistant,
  // notFound() affiche automatiquement la page 404 de Next.js au lieu
  // de planter avec une erreur ou d'afficher une page vide.
  if (!service) {
    notFound();
  }

  const Icon = icons[service.icon];

  // On récupère les 3 AUTRES services (pas celui affiché) pour la
  // section "Découvrez aussi" en bas de page — encourage à explorer le
  // reste du site plutôt que de repartir après une seule page.
  const otherServices = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <section className="bg-white/60 px-6 pb-16 pt-20">
        <div className="mx-auto max-w-[820px]">
          <RevealOnScroll>
            <Link
              href="/services"
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-body hover:text-primary"
            >
              <ArrowLeft size={16} />
              Tous les services
            </Link>

            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-light to-accent/10">
              <Icon size={26} className="text-primary" />
            </div>

            <h1 className="text-4xl md:text-5xl">{service.title}</h1>
            <p className="mt-4 text-lg leading-relaxed">
              {service.longDescription}
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="mx-auto max-w-[820px] px-6 py-16">
        <RevealOnScroll>
          <h2 className="mb-6">Ce qui est inclus</h2>
          {/* grid gap-3 : liste de points clés en cartes, plus lisible
              qu'une simple liste à puces pour un contenu important */}
          <div className="grid gap-3">
            {service.features.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-3 rounded-xl border border-line bg-white p-4"
              >
                <Check size={18} className="mt-0.5 shrink-0 text-accent" />
                <span className="text-sm text-ink">{feature}</span>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </section>

      {/* Section "découvrez aussi" : encourage la navigation vers les
          autres services plutôt que de laisser un cul-de-sac */}
      <section className="mx-auto max-w-[1180px] px-6 pb-16">
        <RevealOnScroll>
          <h2 className="mb-6">Découvrez aussi</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {otherServices.map((s) => {
              const OtherIcon = icons[s.icon];
              return (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group rounded-xl border border-line bg-white p-5 transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <OtherIcon size={20} className="mb-3 text-primary" />
                  <div className="text-sm font-semibold text-ink">{s.title}</div>
                </Link>
              );
            })}
          </div>
        </RevealOnScroll>
      </section>

      <CtaBand
        title={`Un projet autour de ${service.title.toLowerCase()} ?`}
        description="Discutons de votre besoin lors d'un premier échange gratuit, sans engagement."
      />
    </>
  );
}