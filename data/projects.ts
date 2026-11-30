import { pickmeSearchRevamp } from "./case-studies/pickme-search-revamp";
import { seamlessPaymentExperience } from "./case-studies/seamless-payment-experience-at-the-table";
import { ingeniiFleetTracker } from "./case-studies/revamping-ingenii-fleet-tracker";
import type { CaseStudyImage, SourceCaseStudy } from "./case-studies/types";

export type ProjectThumbnailConfig = {
  variant: "illustration" | "interface";
  image: CaseStudyImage;
};

export type ProjectCover = {
  wordmark: string;
  icon: "search" | "payment" | "fleet";
  titleLines: string[];
};

type ProjectBase = {
  slug: string;
  number: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  cover?: ProjectCover;
  thumbnail?: ProjectThumbnailConfig;
};

export type UpcomingProject = ProjectBase & {
  kind: "upcoming";
};

export type CaseStudyProject = ProjectBase & {
  kind: "case-study";
  article: SourceCaseStudy;
};

export type Project = UpcomingProject | CaseStudyProject;

// Upcoming projects contain only supplied titles; article content can be added later.
export const projects: Project[] = [
  {
    kind: "case-study",
    slug: "pickme-search-revamp",
    number: "01",
    title: pickmeSearchRevamp.title,
    category: "Super App · Search UX",
    description: pickmeSearchRevamp.subtitle,
    tags: pickmeSearchRevamp.tags,
    article: pickmeSearchRevamp,
    thumbnail: {
      variant: "illustration",
      image: {
        src: "/images/thumbnails/pickme-search-collage.png",
        alt: "Illustrative phone collage based on the PickMe wireframes, showing search suggestions and outlet, cuisine, and dish results on a golden background",
        width: 1672,
        height: 941,
      },
    },
  },
  {
    kind: "case-study",
    slug: "seamless-payment-experience-at-the-table",
    number: "02",
    title: seamlessPaymentExperience.title,
    category: "Payments",
    description: seamlessPaymentExperience.subtitle,
    tags: seamlessPaymentExperience.tags,
    article: seamlessPaymentExperience,
    thumbnail: {
      variant: "illustration",
      image: {
        src: "/images/thumbnails/table-payments-collage.png",
        alt: "Illustrative phone collage based on the restaurant payment wireframes, showing bill review, split choices, tipping, and payment confirmation on a violet background",
        width: 1672,
        height: 941,
      },
    },
    cover: {
      wordmark: "Payments",
      icon: "payment",
      titleLines: ["Seamless Payment", "Experience at the Table"],
    },
  },
  {
    kind: "case-study",
    slug: "revamping-ingenii-fleet-tracker",
    number: "03",
    title: ingeniiFleetTracker.title,
    category: "Fleet Tracking",
    description: ingeniiFleetTracker.subtitle,
    tags: ingeniiFleetTracker.tags,
    article: ingeniiFleetTracker,
    thumbnail: {
      variant: "illustration",
      image: {
        src: "/images/thumbnails/ingenii-fleet-collage.png",
        alt: "Illustrative tablet collage based on the Ingenii fleet screens, showing live maps, vehicle lists, tracking widgets, and filters on a teal background",
        width: 1672,
        height: 941,
      },
    },
    cover: {
      wordmark: "Ingenii",
      icon: "fleet",
      titleLines: ["Revamping Ingenii", "Fleet Tracker"],
    },
  },
];
