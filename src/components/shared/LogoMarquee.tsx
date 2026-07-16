// Deux bandes défilantes indépendantes, empilées, pour reproduire la
// structure du logo : nom de l'agence en grand en haut, valeurs plus
// petites en dessous. Chaque bande a sa propre vitesse et boucle
// indépendamment de l'autre — c'est pour ça qu'on ne peut pas se
// contenter d'UN SEUL marquee avec des tailles de texte mélangées.

const values: string[] = ["Confiance numérique", "Complémentarité", "Transparence"];

export default function LogoMarquee({ variant = "light" }: { variant?: "light" | "dark" }) {
  // Couleurs reprises du logo : "Boost" en bleu marine foncé (ou blanc
  // sur fond sombre du footer), "Expertise" en teal (couleur accent),
  // exactement comme la coupure de couleur visible sur votre logo
  // original entre les deux mots.
  const boostColor = variant === "dark" ? "text-white" : "text-ink";
  const expertiseColor = "text-[#0392BA]"; // reste teal dans les deux cas, comme sur le logo
  const valuesColor = variant === "dark" ? "text-white/70" : "text-body";

  return (
    // w-[190px] : élargi par rapport à la version précédente (150px)
    // pour laisser respirer le texte agrandi du nom de l'agence.
    /*
      w-[130px] sur mobile (par défaut), w-[190px] à partir de "sm"
      (640px). Le nom de l'agence reste toujours visible et lisible ;
      seule la largeur totale du bandeau se réduit sur les très petits
      écrans, pour laisser la place au bouton hamburger sans provoquer
      de scroll horizontal.
    */
    <div className="flex w-[130px] flex-col justify-center gap-0.5 overflow-hidden sm:w-[190px]">

      {/* ---- Ligne 1 : nom de l'agence, en grand ---- */}
      <div className="overflow-hidden">
        <div
          className="flex w-max animate-marquee items-center gap-6"
          style={{ animationDuration: "10s" }}
          // 10s : boucle assez rapide car le texte "Boost Expertise" est
          // court — une boucle trop lente sur un texte court donnerait
          // une impression de lenteur/lourdeur plutôt que de dynamisme.
        >
          {Array.from({ length: 2 }).map((_, i) => (
            <span
              key={i}
              className="flex shrink-0 items-center gap-1.5 whitespace-nowrap font-heading text-[17px] font-extrabold leading-none"
            >
              <span className={boostColor}>Boost</span>
              <span className={expertiseColor}>Expertise</span>
            </span>
          ))}
        </div>
      </div>

     {/*
        Ligne 2 masquée sur mobile (hidden sm:block) : sur un écran
        étroit, afficher DEUX lignes de texte défilant en plus du logo
        et du menu devient trop chargé visuellement. On garde seulement
        le nom de l'agence sur mobile, et les valeurs réapparaissent à
        partir de 640px où il y a plus de place.
      */}
      <div className="hidden overflow-hidden sm:block">
        <div
          className="flex w-max animate-marquee items-center gap-4"
          style={{ animationDuration: "18s" }}
          // 18s : plus lent que la ligne du nom, pour bien montrer que
          // les deux lignes sont volontairement DÉCORRÉLÉES (elles ne
          // défilent pas à la même vitesse), effet plus vivant qu'un
          // simple bloc de texte figé.
        >
          {Array.from({ length: 2 }).map((_, loopIndex) => (
            <div key={loopIndex} className="flex shrink-0 items-center gap-4">
              {values.map((item, i) => (
                <span
                  key={`${loopIndex}-${i}`}
                  className={`flex shrink-0 items-center gap-4 whitespace-nowrap text-[10px] font-semibold uppercase tracking-wide ${valuesColor}`}
                >
                  {item}
                  <span className="h-[3px] w-[3px] rounded-full bg-accent" aria-hidden="true" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}