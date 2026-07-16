import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de confidentialité — Boost Expertise",
  description:
    "Politique de confidentialité de Boost Expertise : données collectées, finalité, droits RGPD.",
};

export default function PolitiqueConfidentialitePage() {
  return (
    // max-w-[760px] : largeur volontairement plus étroite que les pages
    // "vitrine" du site, car un texte légal se lit mieux sur une colonne
    // resserrée qu'étalé sur toute la largeur de l'écran.
    <div className="mx-auto max-w-[760px] px-6 py-20">
      <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        Informations légales
      </div>
      <h1 className="text-4xl md:text-5xl">Politique de confidentialité</h1>
      <p className="mt-4 text-sm text-body">Dernière mise à jour : juillet 2026</p>

      {/*
        Encart contexte : initiative Pigier Bénin. Mis en évidence dans
        une carte séparée (plutôt que noyé dans le texte légal) car
        c'est une information de PRÉSENTATION de l'agence, pas une
        clause juridique — la distinction visuelle évite de mélanger
        les deux registres.
      */}
      <div className="my-8 rounded-xl border border-primary/20 bg-primary-light p-5 text-sm text-ink">
        <strong>Boost Expertise</strong> est une agence créée dans le cadre
        des projets tutorés 2026 de Pigier Bénin, à l&apos;initiative de
        ses étudiants en formation. Ce cadre pédagogique ne change rien
        aux engagements décrits ci-dessous concernant la protection de vos
        données personnelles.
      </div>

      <div className="mt-10 grid gap-10 text-[15px] leading-relaxed text-body">

        <section>
          <h2 className="mb-3 text-ink">1. Qui sommes-nous</h2>
          <p>
            Boost Expertise est une agence digitale accompagnant les PME
            dans la création de sites web, le développement de leur
            visibilité sur les réseaux sociaux et l&apos;automatisation de
            leurs tâches. Le présent document explique quelles données
            personnelles nous collectons via ce site, pourquoi, et
            comment vous pouvez en garder le contrôle.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-ink">2. Données collectées</h2>
          <p>
            Nous ne collectons des données personnelles que lorsque vous
            remplissez volontairement le formulaire de contact de ce
            site. Les informations demandées sont :
          </p>
          <ul className="mt-3 grid gap-2 pl-5 list-disc">
            <li>Votre nom complet</li>
            <li>Le nom de votre entreprise (facultatif)</li>
            <li>Votre adresse email</li>
            <li>Votre numéro de téléphone (facultatif)</li>
            <li>Le service qui vous intéresse</li>
            <li>Le contenu de votre message</li>
          </ul>
          <p className="mt-3">
            Aucune autre donnée n&apos;est collectée automatiquement à
            votre insu : nous n&apos;utilisons pas de cookies de suivi
            publicitaire ni d&apos;outils d&apos;analyse tiers sur ce site.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-ink">3. Cookies utilisés</h2>
          <p>
            Ce site utilise deux catégories de cookies :
          </p>
          <ul className="mt-3 grid gap-2 pl-5 list-disc">
            <li>
              <strong className="text-ink">Cookies essentiels</strong> :
              nécessaires au fonctionnement du site (mémorisation de
              votre choix concernant les cookies). Ils ne peuvent pas
              être désactivés et ne nécessitent pas votre consentement.
            </li>
            <li>
              <strong className="text-ink">Cookies de mesure d&apos;audience</strong>{" "}
              (Google Analytics) : nous permettent de comprendre
              comment les visiteurs utilisent le site (pages visitées,
              durée de visite), de façon anonyme et agrégée. Ces cookies
              ne sont déposés qu&apos;après votre accord explicite via le
              bandeau affiché lors de votre première visite.
            </li>
          </ul>
          <p className="mt-3">
            Vous pouvez modifier votre choix à tout moment en effaçant
            les cookies de votre navigateur, ce qui réaffichera le
            bandeau de consentement lors de votre prochaine visite.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-ink">3. Finalité du traitement</h2>
          <p>
            Les informations transmises via le formulaire de contact sont
            utilisées uniquement pour :
          </p>
          <ul className="mt-3 grid gap-2 pl-5 list-disc">
            <li>Répondre à votre demande de devis ou d&apos;information</li>
            <li>Vous recontacter au sujet du service qui vous intéresse</li>
            <li>Vous envoyer un email de confirmation automatique</li>
          </ul>
          <p className="mt-3">
            Vos données ne sont jamais revendues, louées ou transmises à
            des tiers à des fins commerciales.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-ink">4. Service tiers utilisé (EmailJS)</h2>
          <p>
            Pour transmettre votre message depuis ce site jusqu&apos;à
            notre boîte de réception, nous utilisons le service{" "}
            <strong>EmailJS</strong>. Lorsque vous soumettez le
            formulaire, les informations saisies transitent par les
            serveurs d&apos;EmailJS avant de nous parvenir par email.
            EmailJS agit uniquement comme intermédiaire technique
            d&apos;envoi et ne conserve pas vos données au-delà de cette
            transmission. Pour plus de détails, vous pouvez consulter la{" "}
            
             <a href="https://www.emailjs.com/legal/privacy-policy/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary underline"
            >
              politique de confidentialité d&apos;EmailJS
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-ink">5. Durée de conservation</h2>
          <p>
            Vos données sont conservées le temps nécessaire au traitement
            de votre demande, puis supprimées si aucune relation
            commerciale ne s&apos;engage. En cas de collaboration, vos
            informations de contact sont conservées pour la durée de
            notre relation professionnelle.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-ink">6. Vos droits</h2>
          <p>
            Conformément à la réglementation applicable en matière de
            protection des données personnelles, vous disposez d&apos;un
            droit d&apos;accès, de rectification, d&apos;opposition et de
            suppression des données vous concernant. Pour exercer ces
            droits, vous pouvez nous contacter directement à l&apos;adresse
            ci-dessous.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-ink">7. Nous contacter</h2>
          <p>
            Pour toute question relative à cette politique de
            confidentialité ou à vos données personnelles, écrivez-nous à{" "}
            
             <a href="mailto:boostexpertise27@gmail.com"
              className="font-medium text-primary underline"
            >
              boostexpertise27@gmail.com
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}