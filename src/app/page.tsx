// Cette page assemble simplement les composants créés ci-dessus, dans
// l'ordre d'affichage voulu. Aucune logique ici : c'est volontaire,
// page.tsx doit rester lisible d'un coup d'œil ("composition over
// complexity" — chaque section gère sa propre logique dans son fichier).
import Hero from "@/components/home/Hero";
import StatsBar from "@/components/home/StatsBar";
import ServicesPreview from "@/components/home/ServicesPreview";
import Testimonials from "@/components/home/Testimonials";
import CtaBand from "@/components/shared/CtaBand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <ServicesPreview />
      <Testimonials />
      <CtaBand
        title="Prêt à donner de la visibilité à votre entreprise ?"
        description="Discutons de votre projet lors d'un appel gratuit de 20 minutes, sans engagement."
      />
    </>
  );
}