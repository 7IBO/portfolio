import {
  About,
  Blog,
  Gallery,
  Home,
  Newsletter,
  Person,
  Social,
  Work,
} from "@/types";
import { Line, Logo, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Thibault",
  lastName: "Fayard",
  name: `Thibault Fayard`,
  role: "Développeur Fullstack",
  avatar: "/images/avatar.jpg",
  email: "thibault.fayard.2001@gmail.com",
  location: "Europe/Paris", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["Français", "Anglais"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about creativity and engineering</>,
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/7ibo",
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/thibaultfayard/",
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
  },
];

const home: Home = {
  path: "/",
  image: `/api/og/generate?title=${encodeURIComponent(
    `${person.name} - ${person.role}`,
  )}`,
  label: "Accueil",
  title: `${person.name} - ${person.role}`,
  description: `Développeur Fullstack avec plus de 4 ans d’expérience, j’ai évolué de Développeur à Lead Developer. Spécialisé en Typescript et Next.js, je crée des applications innovantes et centrées utilisateur.`,
  headline: <>Développeur Fullstack spécialisé Typescript</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Fluidexpert</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Réalisations
        </Text>
      </Row>
    ),
    href: "/work/fluidexpert-shop",
  },
  subline: (
    <>
      Bonjour ! Je m'appelle Thibault, j'ai 24 ans et je suis passionné par le
      développement web et mobile. J'ai acquis de l'expérience en tant que Lead
      Developer et j'aime créer des solutions utiles et innovantes pour les
      utilisateurs.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "À propos",
  title: `A propos – ${person.name}`,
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
        Passionné d'informatique depuis mon enfance, j'ai commencé le
        développement web à la fin de mon bac professionnel. Avec plus de 4 ans
        d’expérience, de Développeur Fullstack à Lead Developer, j’ai travaillé
        sur plusieurs applications innovantes, notamment dans l’hydraulique.
        J’accorde une importance particulière à l’expérience utilisateur, aux
        bonnes pratiques et à l’accessibilité.
        <br />
        <br />
        <span>
          Mon site est référencé sur{" "}
          <a href="https://jesuisnumerique.fr" target="_blank">
            jesuisnumerique.fr
          </a>
          , plateforme de référencement des acteurs des services numériques.
        </span>
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Expériences professionnelles",
    experiences: [
      {
        company: "Fluidexpert",
        timeframe: "2021 - Présent",
        role: "Développeur Fullstack puis Lead Developer",
        achievements: [
          <>
            Développement et maintenance d’applications web complexes en
            Typescript et Next.js pour le secteur de l’hydraulique.
          </>,
          <>
            Évolution vers le rôle de Lead Developer, coordination technique et
            gestion d’équipe pour assurer la qualité et la scalabilité des
            applications.
          </>,
          <>
            Mise en place de bonnes pratiques de développement, tests
            automatisés et optimisation de l'expérience utilisateur.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Formations",
    institutions: [
      {
        name: "Formations continues et auto-apprentissage",
        description: (
          <>
            Auto-formation avancée en Typescript, Next.js, développement
            fullstack, bonnes pratiques et design d'application.
          </>
        ),
      },
      {
        name: "CESI – Bachelor RIL",
        description: <>Bachelor en Réseaux et Ingénierie Logicielle.</>,
      },
      {
        name: "Lycée Mathias – BTS SIO option SLAM",
        description: (
          <>
            Formation en Services Informatiques aux Organisations, option
            Solutions Logicielles et Applications Métiers.
          </>
        ),
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Compétences techniques",
    skills: [
      {
        title: "Bases de données et backend",
        description: (
          <>
            Expérience avec MongoDB, MySQL, PostgreSQL, Supabase et création
            d'API performantes et sécurisées.
          </>
        ),
        tags: [
          {
            name: "MongoDB",
            icon: "mongodb",
          },
          {
            name: "MySQL",
            icon: "mysql",
          },
          {
            name: "PostgreSQL",
            icon: "postgresql",
          },
          {
            name: "Supabase",
            icon: "supabase",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [],
      },
      {
        title: "Langages et frameworks",
        description: (
          <>
            Expert en Typescript, Next.js, React, Node.js, et développement
            fullstack moderne.
          </>
        ),
        tags: [
          {
            name: "Next.js",
            icon: "nextjs",
          },
          {
            name: "React",
            icon: "react",
          },
          {
            name: "TypeScript",
            icon: "typescript",
          },
          {
            name: "Node.js",
            icon: "nodejs",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [],
      },
      {
        title: "UI/UX et outils de design",
        description: (
          <>
            Conception d'interfaces utilisateurs accessibles et performantes
            avec Figma, MUI et shadcn/ui. Sensibilité particulière à
            l'expérience utilisateur et aux bonnes pratiques.
          </>
        ),
        tags: [
          {
            name: "Figma",
            icon: "figma",
          },
          {
            name: "MUI",
            icon: "mui",
          },
          {
            name: "Shadcn/ui",
            icon: "shadcnui",
          },
        ],
        images: [],
      },
      {
        title: "Méthodologies",
        description: (
          <>
            Gestion de projets et workflow agile, respect des bonnes pratiques
            de développement, code maintenable et tests automatisés.
          </>
        ),
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Projets",
  title: `Projets – ${person.name}`,
  description: `Projets de design et développement par ${person.name}.`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  images: [],
};

export { person, social, newsletter, home, about, blog, work, gallery };
