export type CompanySector =
  | "Manufacturing & FMCG"
  | "Distribution"
  | "Real Estate"
  | "Information Technology"
  | "Membership Services"
  | "Consumer Brands";

export interface CompanyContact {
  address?: string[];
  phone?: string;
  fax?: string;
  hours?: string;
}

export interface Company {
  slug: string;
  name: string;
  shortName?: string;
  tagline: string;
  sector: CompanySector;
  established?: string;
  website?: string;
  body: string[];
  bullets?: string[];
  bulletsHeading?: string;
  branches?: string[];
  contact?: CompanyContact;
  /** Marks entries mentioned by the group but without a dedicated page on the source site. */
  unlinked?: boolean;
}
