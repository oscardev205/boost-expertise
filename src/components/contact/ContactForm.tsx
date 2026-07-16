"use client";
// Obligatoire : useState pour gérer l'état du formulaire, et EmailJS
// s'exécute côté navigateur (il envoie une requête directement depuis
// le poste du visiteur vers les serveurs EmailJS).

import { useState, FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { emailjsConfig } from "@/lib/emailjs";
import { services } from "@/data/services";
import { sanitizeText, isValidEmail } from "@/lib/sanitize";

// Union type : "status" ne peut prendre QUE ces 4 valeurs exactes, ce qui
// évite les fautes de frappe (ex: "succes" au lieu de "success") — une
// erreur de ce type serait détectée par TypeScript avant même d'exécuter
// le code.
type FormStatus = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;

    // Honeypot : inchangé par rapport à la version précédente
    const honeypot = (form.elements.namedItem("website") as HTMLInputElement)?.value;
    if (honeypot) {
      setStatus("success");
      form.reset();
      return;
    }

    // FormData : lit les valeurs BRUTES du formulaire, telles que
    // tapées par le visiteur, AVANT tout nettoyage.
    const formData = new FormData(form);

    // Validation de l'email en premier : si le format est invalide, on
    // arrête tout de suite, inutile de nettoyer le reste.
    if (!isValidEmail(formData.get("from_email"))) {
      setStatus("error");
      return;
    }

    // Construction d'un objet de paramètres 100% nettoyé : CHAQUE champ
    // texte passe par sanitizeText avant d'être inclus. C'est cet objet
    // "params", et non le formulaire brut, qui part vers EmailJS.
    const params = {
      from_name: sanitizeText(formData.get("from_name"), 100),
      company: sanitizeText(formData.get("company"), 100),
      from_email: sanitizeText(formData.get("from_email"), 150),
      phone: sanitizeText(formData.get("phone"), 30),
      service: sanitizeText(formData.get("service"), 100),
      message: sanitizeText(formData.get("message"), 1500),
    };

    // Si après nettoyage le nom ou le message se retrouvent vides (ex:
    // quelqu'un n'avait tapé QUE des balises HTML, entièrement retirées
    // par sanitizeText), on bloque l'envoi plutôt que de faire partir
    // un email vide ou incompréhensible.
    if (!params.from_name || !params.message) {
      setStatus("error");
      return;
    }

    setStatus("sending");

    try {
      // emailjs.send (et non plus sendForm) : on envoie explicitement
      // l'objet "params" nettoyé, plutôt que de laisser EmailJS relire
      // les champs du <form> directement (qui, eux, contiennent encore
      // les valeurs BRUTES non nettoyées).
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        params,
        { publicKey: emailjsConfig.publicKey }
      );

      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.autoReplyTemplateId,
        params,
        { publicKey: emailjsConfig.publicKey }
      );

      setStatus("success");
      form.reset();
    } catch (error) {
      console.error("Erreur EmailJS :", error);
      setStatus("error");
    }
  }

  return (
    <div className="rounded-2xl border border-line bg-white p-8 shadow-md">
      {/*
        Messages de statut : affichés SEULEMENT quand pertinent (succès ou
        erreur), remplacés par le formulaire normal sinon. On utilise deux
        blocs séparés avec rendu conditionnel "&&", plus lisible que des
        classes CSS cachées/visibles pour ce cas simple.
      */}
      {status === "success" && (
        <div className="mb-6 flex items-center gap-3 rounded-xl border border-accent/30 bg-accent/10 p-4 text-sm font-medium text-accent-dark">
          <CheckCircle2 size={18} className="shrink-0" />
          Merci ! Votre message a bien été envoyé, nous revenons vers vous
          sous 24h ouvrées.
        </div>
      )}

      {status === "error" && (
        <div className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
          <AlertCircle size={18} className="shrink-0" />
          Une erreur est survenue. Réessayez, ou écrivez-nous directement à
          <a href="mailto:boostexpertise27@gmail.com" className="underline hover:no-underline">
            boostexpertise27@gmail.com
          </a>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/*
          Champ honeypot : invisible pour un humain (position absolue
          hors écran + aria-hidden), mais visible dans le HTML brut que
          lisent la plupart des bots de spam automatisés. Un vrai
          visiteur ne peut jamais le remplir puisqu'il ne le voit pas ;
          si ce champ arrive rempli, c'est presque certainement un bot.
          tabIndex={-1} : empêche même la touche Tab d'un clavier d'y
          atterrir accidentellement.
        */}
        <input
          type="text"
          name="website"
          autoComplete="off"
          tabIndex={-1}
          aria-hidden="true"
          className="absolute left-[-9999px] h-0 w-0 opacity-0"
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="from_name" className="mb-1.5 block text-sm font-semibold text-ink">
              Nom complet <span className="text-red-500">*</span>
            </label>
            {/*
              name="from_name" : ce nom DOIT correspondre exactement à la
              variable {{from_name}} utilisée dans votre template EmailJS
              (créé à l'étape 1.4) — c'est ainsi qu'EmailJS sait quel
              champ correspond à quelle variable du mail final.
            */}
            <input
              type="text"
              id="from_name"
              name="from_name"
              required
              maxLength={100}
              placeholder="Votre nom"
              className="w-full rounded-lg border border-line px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
            />
          </div>

          <div>
            <label htmlFor="company" className="mb-1.5 block text-sm font-semibold text-ink">
              Entreprise
            </label>
            <input
              type="text"
              id="company"
              name="company"
              maxLength={100}
              placeholder="Nom de votre PME"
              className="w-full rounded-lg border border-line px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
            />
          </div>

          <div>
            <label htmlFor="from_email" className="mb-1.5 block text-sm font-semibold text-ink">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="from_email"
              name="from_email"
              required
              maxLength={150}
              placeholder="vous@entreprise.com"
              className="w-full rounded-lg border border-line px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
            />
          </div>

          <div>
            <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-ink">
              Téléphone
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              maxLength={30}
              placeholder="+229 00 00 00 00"
              className="w-full rounded-lg border border-line px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
            />
          </div>
        </div>

        <div className="mt-5">
          <label htmlFor="service" className="mb-1.5 block text-sm font-semibold text-ink">
            Service qui vous intéresse
          </label>
          <select
            id="service"
            name="service"
            className="w-full rounded-lg border border-line px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          >
            {/* Généré depuis data/services.ts : si vous ajoutez un 5ème
                service à l'étape 2.3, il apparaît ici automatiquement */}
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Les quatre, une stratégie complète">
              Les quatre, une stratégie complète
            </option>
          </select>
        </div>

        <div className="mt-5">
          <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-ink">
            Votre message <span className="text-red-500">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            maxLength={1500}
            rows={5}
            placeholder="Décrivez votre projet ou votre besoin..."
            className="w-full resize-y rounded-lg border border-line px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          />
        </div>

        <button
          type="submit"
          disabled={status === "sending"} // évite un double-envoi si l'utilisateur clique plusieurs fois
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-br from-primary to-primary-dark px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Send size={16} />
          {status === "sending" ? "Envoi en cours..." : "Envoyer le message"}
        </button>
      </form>
    </div>
  );
}