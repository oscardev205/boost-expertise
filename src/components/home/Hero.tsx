import Link from "next/link";
import RevealOnScroll from "@/components/shared/RevealOnScroll";

export default function Hero() {
  return (
    // hero-background : classe définie dans globals.css (étape 3), qui
    // affiche VOTRE photo si présente dans public/images/hero-bg.jpg,
    // avec un repli en dégradé sinon.
    // pt-20 : compense la hauteur de la navbar + bandeau marquee au-dessus,
    // pour que le contenu du hero ne soit pas collé en haut de l'écran.
    <section className="hero-background px-6 pb-20 pt-20 text-white">
      <div className="mx-auto grid max-w-[1180px] items-center gap-14 md:grid-cols-2">
        <RevealOnScroll>
          <div>
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Agence digitale pour PME
            </div>

            {/*
              text-white ici surcharge la couleur par défaut du h1 (définie
              en color: var(--color-ink) dans globals.css) car sur un fond
              sombre/photo, un titre foncé serait illisible.
            */}
            <h1 className="text-white">
              Construisons votre présence digitale, brique par brique.
            </h1>

            <p className="mt-5 max-w-lg text-lg text-white/85">
              Site web, visibilité sur les réseaux sociaux et outils de
              productivité : on s&apos;occupe de la structure technique,
              vous vous concentrez sur votre métier.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-lg bg-gradient-to-br from-primary to-primary-dark px-7 py-3.5 text-sm font-semibold shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5"
              >
                Discuter de mon projet
              </Link>
              <Link
                href="/services"
                className="rounded-lg border border-white/30 px-7 py-3.5 text-sm font-semibold transition-colors hover:bg-white/10"
              >
                Voir nos services
              </Link>
            </div>
          </div>
        </RevealOnScroll>

        {/*
          delay={0.15} : ce bloc apparaît juste après le texte à gauche
          (léger décalage), pas exactement en même temps → effet de
          composition plus naturel qu'un double fondu simultané.
        */}
       <RevealOnScroll delay={0.15}>
          {/*
            Mockup "navigateur" avec du VRAI contenu à l'intérieur (mini
            nav, titre, bouton, indicateurs) plutôt que des barres
            abstraites — le visiteur comprend immédiatement qu'il s'agit
            d'un exemple de site livré, pas juste une forme décorative.
          */}
          <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-sm">
            {/* Barre de titre navigateur, inchangée */}
            <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
              <span className="h-2 w-2 rounded-full bg-red-300" />
              <span className="h-2 w-2 rounded-full bg-yellow-200" />
              <span className="h-2 w-2 rounded-full bg-emerald-200" />
              <span className="ml-3 rounded-full bg-white/10 px-3 py-0.5 text-[10px] text-white/50">
                votre-entreprise.fr
              </span>
            </div>

            <div className="p-5">
              {/* Mini "navbar" du site exemple, avec un vrai petit logo */}
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="h-4 w-4 rounded bg-accent" />
                  <span className="text-[11px] font-bold text-white">VotreMarque</span>
                </div>
                <div className="flex gap-3 text-[9px] text-white/40">
                  <span>Accueil</span>
                  <span>Services</span>
                  <span>Contact</span>
                </div>
              </div>

              {/* Bloc "hero" du site exemple, avec un vrai titre et un
                  vrai bouton, pas juste des barres grises */}
              <div className="rounded-lg bg-white/10 p-4">
                <div className="text-[13px] font-bold leading-snug text-white">
                  Votre entreprise, enfin visible en ligne
                </div>
                <div className="mt-1.5 text-[10px] text-white/50">
                  Un site rapide, clair, qui convertit vos visiteurs.
                </div>
                <div className="mt-3 inline-block rounded-md bg-accent px-3 py-1.5 text-[9px] font-semibold text-ink">
                  Découvrir
                </div>
              </div>

              {/* Petites cartes de stats/résultats, pour montrer un
                  aperçu "concret" plutôt qu'une simple mise en page vide */}
              <div className="mt-3 grid grid-cols-3 gap-2">
                <div className="rounded-lg bg-white/10 p-2.5 text-center">
                  <div className="font-heading text-sm font-bold text-white">+120%</div>
                  <div className="text-[8px] text-white/40">Trafic</div>
                </div>
                <div className="rounded-lg bg-white/10 p-2.5 text-center">
                  <div className="font-heading text-sm font-bold text-accent">3.2x</div>
                  <div className="text-[8px] text-white/40">Conversions</div>
                </div>
                <div className="rounded-lg bg-white/10 p-2.5 text-center">
                  <div className="font-heading text-sm font-bold text-white">2j</div>
                  <div className="text-[8px] text-white/40">Mise en ligne</div>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}