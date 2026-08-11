import Link from "next/link";
import { Container } from "@/components/Container";
import { SectionDivider } from "@/components/SectionDivider";
import { SectionHeading } from "@/components/SectionHeading";
import { CompanyCard } from "@/components/CompanyCard";
import { site } from "@/content/site";
import { subsidiaries, getSubsidiary } from "@/content/subsidiaries";
import { agencies } from "@/content/agencies";
import { assetPath } from "@/lib/site-config";

const featuredSlugs = [
  "national-detergent-company",
  "bsj-distribution",
  "international-motoring-club",
  "highland-bhacker-suleman",
];

const sectors = Array.from(
  new Set(subsidiaries.filter((c) => !c.unlinked).map((c) => c.sector))
);

export default function HomePage() {
  const featured = featuredSlugs.map((slug) => getSubsidiary(slug)).filter(Boolean);

  return (
    <>
      <section className="bg-ink-900 text-paper-light">
        <Container className="py-20 sm:py-28">
          <div className="max-w-2xl">
            <p className="kicker text-sand-400">Est. {site.founded} &middot; Muscat, Sultanate of Oman</p>
            <h1 className="mt-5 font-display text-4xl leading-[1.1] text-paper-light sm:text-5xl lg:text-6xl">
              A family of Omani companies, trading and building since the 1930s.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-100">
              From a general trading and distribution house founded by Bhacker Suleman Jaffer,
              BSJ Group has grown into a diversified group spanning manufacturing, distribution,
              real estate, technology and consumer brands across the Sultanate.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/our-group"
                className="border border-sand-400 bg-sand-400 px-6 py-3 text-sm font-medium uppercase tracking-wide text-ink-900 hover:bg-sand-300"
              >
                Explore the group
              </Link>
              <Link
                href="/about"
                className="border border-paper-light/40 px-6 py-3 text-sm font-medium uppercase tracking-wide text-paper-light hover:border-paper-light"
              >
                Our history
              </Link>
            </div>
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-[3fr_2fr] lg:items-stretch">
            <div className="relative border border-ink-700">
              <span className="pointer-events-none absolute -left-2 -top-2 h-4 w-4 border-l-2 border-t-2 border-sand-400" />
              <span className="pointer-events-none absolute -bottom-2 -right-2 h-4 w-4 border-b-2 border-r-2 border-sand-400" />
              <img
                src={assetPath("/images/pics/hero-wide.jpg")}
                alt="The BSJ Group head office in Muscat, Sultanate of Oman"
                className="h-full w-full object-cover"
              />
            </div>

            <dl className="grid grid-cols-2 gap-6 border-t border-ink-700 pt-8 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
              <div>
                <dt className="text-xs uppercase tracking-widest2 text-ink-300">Founded</dt>
                <dd className="mt-1 font-display text-3xl text-paper-light">{site.founded}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-widest2 text-ink-300">Group companies</dt>
                <dd className="mt-1 font-display text-3xl text-paper-light">{subsidiaries.length}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-widest2 text-ink-300">Brand agencies</dt>
                <dd className="mt-1 font-display text-3xl text-paper-light">{agencies.length}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-widest2 text-ink-300">Sectors</dt>
                <dd className="mt-1 font-display text-3xl text-paper-light">{sectors.length}</dd>
              </div>
            </dl>
          </div>
        </Container>
        <SectionDivider tone="sand" className="opacity-70" />
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading kicker="A diversified group" title="Businesses across six sectors" />
          <div className="mt-10 grid gap-x-8 gap-y-4 text-sm text-ink-600 sm:grid-cols-2 lg:grid-cols-3">
            {sectors.map((sector) => (
              <div key={sector} className="flex items-center gap-3 border-b border-ink-100 py-3">
                <span className="h-1.5 w-1.5 shrink-0 bg-sand-500" />
                <span className="font-medium text-ink-800">{sector}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-paper-dark py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading kicker="Our Group" title="A cross-section of the family" />
            <Link href="/our-group" className="text-sm font-medium text-sand-600 hover:text-sand-700">
              View all companies &rarr;
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((company) => (
              <CompanyCard key={company!.slug} company={company!} basePath="/our-group" />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading kicker="Mission" title="Quality, trust, and mutual benefit" />
            <p className="mt-6 leading-relaxed text-ink-600">
              Our strategy has always been to provide quality products and services, backed with
              the assurance of excellent customer care. This is driven by the Group&apos;s ambition
              to become one of a handful of national groups leading Omani industry, helping
              stakeholders and customers benefit mutually.
            </p>
          </div>
          <div>
            <SectionHeading kicker="Quality Policy" title="Reliable service, international standards" />
            <p className="mt-6 leading-relaxed text-ink-600">
              BSJ Group understands that customer satisfaction is the key to success. We are
              committed to achieving this through reliable services and by producing high quality
              products to international standards.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-ink-900 py-20 text-paper-light">
        <Container className="flex flex-col items-center gap-6 text-center">
          <p className="kicker text-sand-400">Join the family</p>
          <h2 className="max-w-xl font-display text-3xl text-paper-light sm:text-4xl">
            Building careers alongside the businesses we&apos;ve built since the 1930s.
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/careers"
              className="border border-sand-400 bg-sand-400 px-6 py-3 text-sm font-medium uppercase tracking-wide text-ink-900 hover:bg-sand-300"
            >
              View careers
            </Link>
            <Link
              href="/contact"
              className="border border-paper-light/40 px-6 py-3 text-sm font-medium uppercase tracking-wide text-paper-light hover:border-paper-light"
            >
              Contact us
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
