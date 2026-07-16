import Link from "next/link";
import { ArrowRight, Globe, Share2, Zap, Target, LucideIcon } from "lucide-react";
import { Service } from "@/types";
import RevealOnScroll from "@/components/shared/RevealOnScroll";

const icons: Record<string, LucideIcon> = { Globe, Share2, Zap, Target };

interface ServiceCardProps {
  service: Service;
  delay?: number;
}

export default function ServiceCard({ service, delay = 0 }: ServiceCardProps) {
  const Icon = icons[service.icon];

  return (
    <RevealOnScroll delay={delay}>
      {/*
        Toute la carte est un <Link> cliquable (pas juste un petit lien en
        bas) : meilleure zone de clic, surtout sur mobile — c'est ce que
        vous vouliez avec "si on clique sur un service on tombe sur la
        description".
      */}
      <Link
        href={`/services/${service.slug}`}
        className="group flex h-full flex-col rounded-2xl border border-line bg-white p-8 transition-all hover:-translate-y-1.5 hover:shadow-xl"
      >
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-light to-accent/10">
          <Icon size={22} className="text-primary" />
        </div>
        <h3>{service.title}</h3>
        <p className="text-sm">{service.shortDescription}</p>

        {/* mt-auto : pousse ce lien tout en bas de la carte, même si les
            descriptions ont des longueurs différentes d'une carte à
            l'autre (grâce à flex flex-col sur le conteneur parent) */}
        <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary">
          Voir le détail
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
        </span>
      </Link>
    </RevealOnScroll>
  );
}