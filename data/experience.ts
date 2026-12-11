export type ExperienceProject = {
  id: string;
  name: string;
  brand: string;
  description?: string;
  href?: string;
  logo?: { src: string; alt: string; width?: number; height?: number };
};

export type ExperienceCountry = {
  id: string;
  name: string;
  shortName: string;
  iso: string;
  longitude: number;
  latitude: number;
  labelPosition: "north" | "southWest" | "southEast";
  hidden?: boolean;
  projects: ExperienceProject[];
};

// Country/project assignments use supplied career and case-study content only.
// KAST Finance's Singapore assignment, project details, and brand marks are owner-supplied.
// USA projects still await confirmation; its hotspot is temporarily hidden.
export const experienceCountries: ExperienceCountry[] = [
  {
    id: "sri-lanka",
    name: "Sri Lanka",
    shortName: "Sri Lanka",
    iso: "LKA",
    longitude: 80.7718,
    latitude: 7.8731,
    labelPosition: "southWest",
    projects: [
      {
        id: "pickme-search",
        name: "PickMe",
        brand: "PickMe",
        description:
          "As the lead product designer for the food experience in PickMe’s passenger app, I help define UX strategy for Sri Lanka’s leading super app. I drive the design process from usability research and wireframing to rapid, AI-assisted live prototyping and usability testing, turning user insights into clear design direction and informed product decisions.",
        href: "/work/pickme-search-revamp",
        logo: {
          src: "/images/logos/pickme.png",
          alt: "PickMe",
          width: 512,
          height: 512,
        },
      },
    ],
  },
  {
    id: "singapore",
    name: "Singapore",
    shortName: "Singapore",
    iso: "SGP",
    longitude: 103.8198,
    latitude: 1.3521,
    labelPosition: "southEast",
    projects: [
      {
        id: "kast",
        name: "KAST Finance",
        brand: "KAST Finance",
        description:
          "Worked as a freelance product designer and engaged in Design system developing, wireframing, design system creation and prototyping in both mobile and web applications.",
        logo: {
          src: "/images/logos/kast.png",
          alt: "KAST Finance",
          width: 1254,
          height: 1254,
        },
      },
    ],
  },
  {
    id: "uae",
    name: "United Arab Emirates",
    shortName: "UAE",
    iso: "ARE",
    longitude: 53.8478,
    latitude: 23.4241,
    labelPosition: "north",
    projects: [
      {
        id: "du-mobile",
        name: "du Mobile",
        brand: "du",
        description:
          "Mobile and web application design for the UAE's telecom operator du Mobile, through Arimac.",
        logo: {
          src: "/images/logos/du.png",
          alt: "du",
          width: 637,
          height: 636,
        },
      },
    ],
  },
  {
    id: "usa",
    hidden: true,
    name: "United States",
    shortName: "USA",
    iso: "USA",
    longitude: -98.5795,
    latitude: 39.8283,
    labelPosition: "north",
    projects: [],
  },
];
