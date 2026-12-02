export interface Project {
  title: string;
  description: string;
  tags: string[];
  url?: string; // lien vers le site ou le dépôt GitHub
}

// Pour ajouter un projet : ajoutez simplement un objet à ce tableau.
export const projects: Project[] = [
  {
    title: "CRM Piment Interim",
    description:
      "Maintien et amélioration du CRM.",
    tags: ["HTML", "Bootstrap CSS", "JavaScript", "PHP", "MySQL"],
  },
  {
    title: "Intranet Piment Interim",
    description:
      "Maintien et amélioration de l'extranet.",
    tags: ["HTML", "Bootstrap CSS", "JavaScript", "PHP", "MySQL"],
  },
  {
    title: "Nouveaux CRM",
    description:
      "Conception et Mise en place du nouveau CRM",
    tags: ["Node.js", "MongoDB", "ElasticSearch"],
  },
  {
    title: "Execices ETNA",
    description:
      "Les différents exercices fait pendant les cours ETNA",
    tags: ["Python", "Unix", "Docker", "GNS3"],
    url: "https://github.com/dussart-f/C2WK.git"
  },
  {
    title: "Mémoire fin d'année Maitrise",
    description:
      "Mémoire sur les systèmes de sauvegarde et les plan de reprise d'activité",
    tags: ["CMD/PowerShell", "Java"],
    url: "https://drive.google.com/file/d/0B5mtS8GHhljLalU0MmNyX3JnUkE/view?usp=sharing&resourcekey=0-g1W39o-PmVu0l0YVFyhh0Q"
  },
];
