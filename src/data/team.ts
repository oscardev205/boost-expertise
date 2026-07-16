import { TeamMember } from "@/types";

// Rôles condensés à partir de la répartition interne de l'agence :
// certaines personnes cumulent plusieurs responsabilités (ex: Hillary
// gère aussi la sécurité), on garde un intitulé principal clair pour
// le site, sans lister chaque casquette (trop long pour une carte).
export const team: TeamMember[] = [
  {
    id: "1",
    name: "Hillary Togbossi",
    role: "Directrice générale",
    bio: "Pilote la stratégie globale de l'agence et supervise la sécurité des projets, de l'audit initial au suivi des résultats.",
    
    linkedin: "https://linkedin.com/in/votre-profil",
  },
  {
    id: "2",
    name: "Géoffroy Oscar Davi",
    role: "Directeur technique & développement web",
    bio: "Conçoit et développe des sites rapides et sur mesure, de la première maquette jusqu'à la mise en ligne.",
   
    linkedin: "https://www.linkedin.com/in/géoffroy-oscar-davi-b17473382?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    id: "3",
    name: "Nelson Agbetokpanhoun",
    role: "Responsable communication & identité visuelle",
    bio: "Construit l'identité visuelle des clients et gère leur présence sur les réseaux sociaux au quotidien.",
   
    linkedin: "https://linkedin.com/in/votre-profil",
  },
  {
    id: "4",
    name: "Freddy Dehotin Adounvo",
    role: "Directeur technique, communication & négociation",
    bio: "Pilote la relation client et les négociations commerciales, en lien avec les équipes techniques et créatives.",
   
    linkedin: "https://linkedin.com/in/votre-profil",
  },
  {
    id: "5",
    name: "Wadoudé Sanoussi",
    role: "Responsable administratif & financier",
    bio: "Gère la facturation, le suivi budgétaire et l'administration quotidienne de l'agence.",
    
    linkedin: "https://linkedin.com/in/votre-profil",
  },
  
];