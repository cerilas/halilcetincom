export type SiteId = "halilcetin" | "elifay";

export interface SiteConfig {
  id: SiteId;
  name: string;
  shortName: string;
  domain: string;
  avatar: string;
  color: string;
}

export const SITES: Record<SiteId, SiteConfig> = {
  halilcetin: {
    id: "halilcetin",
    name: "Halil Çetin Saç Ekimi",
    shortName: "Halil Çetin",
    domain: "halilcetinsacekimi.com",
    avatar: "/sac-ekim-uzmani-halil-cetin-portre.jpg",
    color: "#d8bb91",
  },
  elifay: {
    id: "elifay",
    name: "Elif Ay Hair & Dent Coordination",
    shortName: "Elif Ay",
    domain: "elifaysacekimi.com",
    avatar: "/elif-ay-portrait.jpg",
    color: "#e892a2",
  },
};
