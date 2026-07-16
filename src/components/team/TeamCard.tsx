import {FaLinkedin } from "react-icons/fa";
import { TeamMember } from "@/types";
import { getInitials } from "@/lib/initials";
import RevealOnScroll from "@/components/shared/RevealOnScroll";

interface TeamCardProps {
  member: TeamMember;
  delay?: number;
}

export default function TeamCard({ member, delay = 0 }: TeamCardProps) {
  return (
    <RevealOnScroll delay={delay}>
      <div className="group flex h-full flex-col items-center rounded-2xl border border-line bg-white p-6 text-center transition-all hover:-translate-y-1.5 hover:shadow-xl">
        {/*
          Avatar généré : cercle en dégradé bleu/teal (repris de la
          charte du site) avec les initiales du membre en grand. Même
          principe que les avatars des témoignages sur l'accueil, mais
          en plus grand ici puisque c'est l'élément visuel principal de
          la carte (il n'y a plus de vraie photo à côté).
        */}
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent font-heading text-xl font-bold text-white transition-transform duration-300 group-hover:scale-105">
          {getInitials(member.name)}
        </div>

        <div className="mt-4">
          <h3 className="text-lg">{member.name}</h3>
          <div className="text-sm font-medium text-primary">{member.role}</div>
          <p className="mt-2 line-clamp-3 text-sm">{member.bio}</p>

          {member.linkedin && (
            <a
            
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Profil LinkedIn de ${member.name}`}
              className="mt-4 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line text-body transition-colors hover:border-primary hover:text-primary"
            >
              <FaLinkedin size={15} />
            </a>
          )}
        </div>
      </div>
    </RevealOnScroll>
  );
}