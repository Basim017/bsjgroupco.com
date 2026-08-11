import type { Company } from "./types";

export const agencies: Company[] = [
  {
    slug: "royce",
    name: "Royce",
    tagline: "Japanese chocolate craft, from Hokkaido to Oman",
    sector: "Consumer Brands",
    established: "1983",
    website: "royce.com",
    logoSrc: "/images/logos/royce.jpg",
    body: [
      "It all began in 1983 in Sapporo, the capital city of Japan's northernmost island of Hokkaido. With its cooler climate and naturally rich terrain, the region is an ideal source for the freshest dairy products.",
      "Over the years, ROYCE' has become known for crafting unique chocolate products — including Nama (“fresh”), matcha chocolates and potato-chip chocolates — now enjoyed in over fourteen countries, including Oman.",
      "ROYCE' continues its mission to introduce Omanis to the deliciously unique taste of chocolate, Japanese-style.",
    ],
  },
  {
    slug: "skino",
    name: "Skino",
    tagline: "DNA Surgical & Healthcare, in Oman for the first time",
    sector: "Consumer Brands",
    website: "dnasurgical.info",
    logoSrc: "/images/logos/skino.jpg",
    body: [
      "DNA Surgical and Healthcare is an India-based global player in medical and healthcare products, now in Oman for the first time through the BSJ Group.",
      "DNA's success rests on medical expertise and an ongoing dialogue with business associates and end customers. Marketed under the well-established DNA brand — SKINO — the product portfolio is built from proficient system solutions in key segments including orthopaedics and primary wound treatment.",
      "DNA Surgical and Healthcare provides medical and healthcare products across primary wound management, fixation, compression and immobilisation, alongside professional services for users in medicine and healthcare.",
    ],
  },
];

export function getAgency(slug: string): Company | undefined {
  return agencies.find((company) => company.slug === slug);
}
