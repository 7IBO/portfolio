import { InlineCode } from "@/once-ui/components";

const person = {
  firstName: "Thibault",
  lastName: "Fayard",
  get name() {
    return `${this.firstName} ${this.lastName}`;
  },
  role: "Développeur Fullstack",
  avatar: "/images/avatar.jpg",
  location: "Europe/Paris",
  languages: ["Français", "Anglais"],
};

const newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: (
    <>
      I occasionally write about design, technology, and share insights on the intersection
      of creativity and engineering.
    </>
  ),
};

const social = [
  { name: "GitHub", icon: "github", link: "https://github.com/7ibo" },
  { name: "LinkedIn", icon: "linkedin", link: "https://www.linkedin.com/in/thibaultfayard/" },
  { name: "X", icon: "x", link: "" },
  { name: "Email", icon: "email", link: "mailto:thibault.fayard.2001@gmail.com" },
];

const home = {
  label: "Accueil",
  title: person.name,
  description: `Développeur Fullstack avec plus de 4 ans d’expérience, j’ai évolué de Développeur à Lead Developer. Spécialisé en Typescript et Next.js, je crée des applications innovantes et centrées utilisateur.`,
  headline: <>Développeur Fullstack spécialisé Typescript</>,
  subline: (
    <>
      Bonjour ! Je m'appelle Thibault, j'ai 24 ans et je suis passionné par le développement web et mobile. J'ai acquis de l'expérience en tant que Lead Developer et j'aime créer des solutions utiles et innovantes pour les utilisateurs.
    </>
  ),
};

const about = {
  label: "À propos",
  title: "À propos de moi",
  description: `Découvrez mon parcours, mes compétences et mes expériences en développement. Spécialisé en Typescript et Next.js, je suis capable de concevoir des applications performantes et accessibles.`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com/thibaultfayard",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        Passionné d'informatique depuis mon enfance, j'ai commencé le développement web à la fin de mon bac professionnel. Avec plus de 4 ans d’expérience, de Développeur Fullstack à Lead Developer, j’ai travaillé sur plusieurs applications innovantes, notamment dans l’hydraulique. J’accorde une importance particulière à l’expérience utilisateur, aux bonnes pratiques et à l’accessibilité.
      </>
    ),
  },
  work: {
    display: true,
    title: "Expériences professionnelles",
    experiences: [
      {
        company: "Fluidexpert",
        timeframe: "2021 - Présent",
        role: "Développeur Fullstack puis Lead Developer",
        achievements: [
          <>
            Développement et maintenance d’applications web complexes en Typescript et Next.js pour le secteur de l’hydraulique.
          </>,
          <>
            Évolution vers le rôle de Lead Developer, coordination technique et gestion d’équipe pour assurer la qualité et la scalabilité des applications.
          </>,
          <>
            Mise en place de bonnes pratiques de développement, tests automatisés et optimisation de l'expérience utilisateur.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Formations",
    institutions: [
      {
        name: "Formations continues et auto-apprentissage",
        description: (
          <>
            Auto-formation avancée en Typescript, Next.js, développement fullstack, bonnes pratiques et design d'application.
          </>
        ),
      },
      {
        name: "CESI – Bachelor RIL",
        description: <>Bachelor en Réseaux et Ingénierie Logicielle.</>,
      },
      {
        name: "Lycée Mathias – BTS SIO option SLAM",
        description: <>Formation en Services Informatiques aux Organisations, option Solutions Logicielles et Applications Métiers.</>,
      },
    ],
  },
  technical: {
    display: true,
    title: "Compétences techniques",
    skills: [
      {
        title: "Langages et frameworks",
        description: (
          <>
            Expert en <InlineCode>Typescript</InlineCode> et <InlineCode>Next.js</InlineCode>, avec expérience en React, Node.js, et développement fullstack moderne.
          </>
        ),
        images: [],
      },
      {
        title: "Bases de données et backend",
        description: (
          <>
            Expérience avec MongoDB, MySQL, PostgreSQL, Supabase et création d'API performantes et sécurisées.
          </>
        ),
        images: [],
      },
      {
        title: "UI/UX et outils de design",
        description: (
          <>
            Conception d'interfaces utilisateurs accessibles et performantes avec Figma, MUI et shadcn/ui. Sensibilité particulière à l'expérience utilisateur et aux bonnes pratiques.
          </>
        ),
        images: [],
      },
      {
        title: "Méthodologies",
        description: (
          <>
            Gestion de projets et workflow agile, respect des bonnes pratiques de développement, code maintenable et tests automatisés.
          </>
        ),
        images: [],
      },
    ],
  },
  partnership: {
    display: true,
    title: "Partenariat",
    description: (
      <>
        Mon site est référencé sur{" "}
        <a href="https://jesuisnumerique.fr" target="_blank">
          jesuisnumerique.fr
        </a>
        , plateforme de référencement des acteurs des services numériques.
      </>
    ),
  },
};

const blog = {
  label: "Blog",
  title: "Écrire sur le design et la tech",
  description: `Découvrez les dernières publications de ${person.name}.`,
};

const work = {
  label: "Projets",
  title: "Mes projets",
  description: `Projets de design et développement par ${person.name}.`,
};

const gallery = {
  label: "Galerie",
  title: "Galerie photos",
  description: `Une sélection de photos par ${person.name}.`,
  images: [
    {
      src: "/images/gallery/img-01.jpg",
      alt: "image", orientation: "vertical",
    }
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
