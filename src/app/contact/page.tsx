import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";
import RevealOnScroll from "@/components/shared/RevealOnScroll";

export const metadata: Metadata = {
  title: "Contact — Boost Expertise",
  description:
    "Contactez Boost Expertise pour discuter : création de site web, visibilité réseaux sociaux et automatisation pour votre PME.",
};

export default function ContactPage() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-[1180px]">
        <RevealOnScroll>
          <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Contact
          </div>
          <h1 className="text-4xl md:text-5xl">Parlons de votre projet</h1>
          <p className="mt-4 max-w-xl text-lg">
            Décrivez-nous votre besoin, on revient vers vous sous 24h
            ouvrées avec un premier avis concret.
          </p>
        </RevealOnScroll>

        <div className="mt-12 grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <RevealOnScroll delay={0.1}>
            <ContactForm />
          </RevealOnScroll>

          <RevealOnScroll delay={0.2}>
            <div>
              <h2 className="mb-5 text-xl">Nos coordonnées</h2>
              <div className="grid gap-4">
                <div className="flex items-center gap-4 rounded-xl border border-line bg-white p-4">
                  <Mail size={18} className="shrink-0 text-primary" />
                  <a href="mailto:boostexpertise27@gmail.com" className="text-sm">
                    boostexpertise27@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-4 rounded-xl border border-line bg-white p-4">
                  <Phone size={18} className="shrink-0 text-primary" />
                  <a href="tel:+22900000000" className="text-sm">
                    +229 01 67 17 06 94
                  </a>
                </div>
                <div className="flex items-center gap-4 rounded-xl border border-line bg-white p-4">
                  <MapPin size={18} className="shrink-0 text-primary" />
                  <span className="text-sm">Cotonou, Bénin</span>
                </div>
                <div className="flex items-center gap-4 rounded-xl border border-line bg-white p-4">
                  <Clock size={18} className="shrink-0 text-primary" />
                  <span className="text-sm">Réponse sous 24h ouvrées</span>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}