import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { assetPath } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The mission, quality policy, history, board of directors and management team of Bhacker Suleman Jaffer Co.",
};

const sections = [
  { id: "mission", label: "Mission & Quality" },
  { id: "chairman", label: "Chairman's Message" },
  { id: "history", label: "History" },
  { id: "board", label: "Board of Directors" },
  { id: "management", label: "Management Team" },
];

const board = [
  {
    name: "Mr. Redha Bhacker Suleman",
    role: "Chairman",
    photoSrc: "/images/people/redha-bhacker-suleman.jpg",
  },
  {
    name: "Mr. Mohamed Abdul Hussain Bhacker Suleman",
    role: "Managing Director",
    photoSrc: "/images/people/mohamed-abdul-hussain.jpg",
  },
  {
    name: "Mr. Sami Redha Bhacker",
    role: "Director",
    photoSrc: "/images/people/sami-redha-bhacker.jpg",
  },
  {
    name: "Mr. Hamza Mohamed Abdul Hussain",
    role: "Director Business Development",
    photoSrc: "/images/people/hamza-mohamed-abdul-hussain.jpg",
  },
];

const managementTeam = [
  {
    name: "Mr. Rao Srinivas Krishnamurthy",
    role: "Advisor",
    photoSrc: "/images/people/rao-s-krishnamurthy.jpg",
  },
  {
    name: "Mr. Seyed Mohammad Taqi",
    role: "Logistics Director",
    photoSrc: "/images/people/seyed-m-taqi.jpg",
  },
  {
    name: "Ms. Inaam Abboud",
    role: "General Manager, Highland BSJ",
    photoSrc: "/images/people/inaam-abboud.jpg",
  },
  {
    name: "Mr. Bhaskar Karia Shetty",
    role: "Accounts Manager",
    photoSrc: "/images/people/bhaskar-k-shetty.jpg",
  },
  {
    name: "Mr. Prem John",
    role: "Country Manager, IMC",
    photoSrc: "/images/people/prem-john.jpg",
  },
  {
    name: "Mr. Saif Salim Said Al Saidi",
    role: "Manager, Public Relations & Administration",
    photoSrc: "/images/people/saif-al-saidi.jpg",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About Us"
        title="Seven decades of trust, built one relationship at a time"
        lede="Bhacker Suleman Jaffer Company is the parent of a group of subsidiaries, grown from a distribution house into a diversified group of national companies."
      />

      <nav className="border-b border-ink-100 bg-paper-dark">
        <Container className="flex flex-wrap gap-x-6 gap-y-2 py-4 text-sm">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="text-ink-600 hover:text-sand-600">
              {s.label}
            </a>
          ))}
        </Container>
      </nav>

      <section id="mission" className="py-16">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <img
            src={assetPath("/images/pics/about-road.jpg")}
            alt="A road in the Sultanate of Oman"
            className="aspect-[4/3] w-full border border-ink-100 object-cover"
          />
          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <SectionHeading kicker="Our Mission" title="Quality, trust, and mutual benefit" />
              <p className="mt-6 leading-relaxed text-ink-600">
                Our strategy has always been to provide quality products and services, backed with
                the assurance of excellent customer care. This is driven by the Group&apos;s
                ambition to become one of a handful of national groups leading the Omani industry,
                helping the stakeholders and customers benefit mutually.
              </p>
            </div>
            <div>
              <SectionHeading kicker="Quality Policy" title="Reliable, and built to international standards" />
              <p className="mt-6 leading-relaxed text-ink-600">
                BSJ Group understands that customer satisfaction is the key to success. We are
                committed to achieving this through providing reliable services and producing high
                quality products to international standards.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section id="chairman" className="bg-ink-900 py-16 text-paper-light">
        <Container className="max-w-3xl">
          <p className="kicker text-sand-400">Chairman&apos;s Message</p>
          <blockquote className="mt-6 space-y-4 font-display text-xl italic leading-relaxed text-paper-light sm:text-2xl">
            <p>
              &ldquo;Bhacker Suleman Jaffer Company is the parent of a group of subsidiaries, and
              it began seven decades ago as a distributor of a number of products and services —
              an agent for some of these products, associated with customers deployed across the
              Sultanate on the basis of mutual trust.
            </p>
            <p>
              As the company upgraded its performance with proper planning, it grew into
              industry, real estate and investment at home and abroad. The group retains
              distinguished relations with its clients internally, regionally and globally, at the
              highest degree of contentment. Bhacker Suleman Jaffer group of companies is managed
              across several sectors and activities by a qualified, high-efficiency staff.&rdquo;
            </p>
          </blockquote>
          <p className="mt-6 text-sm uppercase tracking-widest2 text-ink-300">
            Sh. Abdul Hussain Bhacker Suleman Al-Lawati &middot; Chairman
          </p>
        </Container>
      </section>

      <section id="history" className="bg-paper-dark py-16">
        <Container className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="max-w-xl">
            <SectionHeading kicker="History" title="From a trading house to a diversified group" />
            <div className="prose-body mt-6 leading-relaxed text-ink-600">
              <p>
                The company was established in early 1930 by Bhacker Suleman Jaffer, and was
                ostensibly a distribution company, with activities in farming and trading in
                consumables.
              </p>
              <p>
                Bhacker Suleman, an ethical and trustworthy trader, built his name and company on
                the principles of trust, reliability and quality — ethics that are still firmly
                held at BSJ Group today.
              </p>
              <p>
                Haj Mulla Bhacker&apos;s sons joined him in the late 1940s and, with his vision and
                support, successfully diversified their activities to include general trading,
                distribution, property development, information technology, luxury brands and
                overseas investment. As a group, we are at the forefront of Oman&apos;s
                manufacturing sector, having pioneered many of the country&apos;s most successful
                brands.
              </p>
            </div>
          </div>
          <img
            src={assetPath("/images/pics/about-souq.jpg")}
            alt="A traditional souq in Oman"
            className="aspect-[4/3] w-full border border-ink-100 object-cover"
          />
        </Container>
      </section>

      <section id="board" className="py-16">
        <Container>
          <SectionHeading kicker="Governance" title="Board of Directors" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {board.map((member) => (
              <div key={member.name} className="border border-ink-100 bg-paper-light">
                <img
                  src={assetPath(member.photoSrc)}
                  alt={member.name}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="p-5">
                  <p className="font-display text-lg leading-snug text-ink-900">{member.name}</p>
                  <p className="mt-1 text-sm uppercase tracking-wide text-sand-600">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <img
        src={assetPath("/images/pics/about-board.jpg")}
        alt="BSJ Group boardroom"
        className="h-48 w-full object-cover sm:h-64"
      />

      <section id="management" className="bg-paper-dark py-16">
        <Container>
          <SectionHeading kicker="Leadership" title="Management Team" />
          <p className="mt-6 max-w-2xl leading-relaxed text-ink-600">
            Day-to-day operations across manufacturing, distribution, real estate, technology and
            brand agencies are led by experienced sector heads within each group company, working
            under the direction of the Board to keep BSJ Group&apos;s founding principles of trust,
            reliability and quality at the centre of every business decision.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3">
            {managementTeam.map((member) => (
              <div key={member.name} className="text-center">
                <img
                  src={assetPath(member.photoSrc)}
                  alt={member.name}
                  className="aspect-square w-full border border-ink-100 object-cover"
                />
                <p className="mt-3 text-sm font-medium leading-snug text-ink-800">{member.name}</p>
                <p className="mt-0.5 text-xs uppercase tracking-wide text-sand-600">{member.role}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
