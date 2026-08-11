import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { subsidiaries } from "@/content/subsidiaries";
import { agencies } from "@/content/agencies";

export const metadata: Metadata = {
  title: "Sitemap",
  description: "A full map of every page on the BSJ Group website.",
};

const linkedSubsidiaries = subsidiaries.filter((c) => !c.unlinked);
const unlinkedSubsidiaries = subsidiaries.filter((c) => c.unlinked);

function LinkList({ children }: { children: React.ReactNode }) {
  return <ul className="mt-3 space-y-2 border-l border-ink-100 pl-4 text-sm">{children}</ul>;
}

export default function SitemapPage() {
  return (
    <>
      <PageHero kicker="Sitemap" title="Every page, in one place" />
      <section className="py-16">
        <Container className="max-w-2xl">
          <ul className="space-y-8">
            <li>
              <Link href="/" className="font-display text-xl text-ink-900 hover:text-sand-600">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="font-display text-xl text-ink-900 hover:text-sand-600">
                About Us
              </Link>
              <LinkList>
                <li><a href="/about#mission" className="text-ink-600 hover:text-sand-600">Mission &amp; Quality Policy</a></li>
                <li><a href="/about#chairman" className="text-ink-600 hover:text-sand-600">Chairman&apos;s Message</a></li>
                <li><a href="/about#history" className="text-ink-600 hover:text-sand-600">History</a></li>
                <li><a href="/about#board" className="text-ink-600 hover:text-sand-600">Board of Directors</a></li>
                <li><a href="/about#management" className="text-ink-600 hover:text-sand-600">Management Team</a></li>
              </LinkList>
            </li>
            <li>
              <Link href="/our-group" className="font-display text-xl text-ink-900 hover:text-sand-600">
                Our Group
              </Link>
              <LinkList>
                {linkedSubsidiaries.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/our-group/${c.slug}`} className="text-ink-600 hover:text-sand-600">
                      {c.name}
                    </Link>
                  </li>
                ))}
                {unlinkedSubsidiaries.map((c) => (
                  <li key={c.slug} className="text-ink-400">
                    {c.name}
                  </li>
                ))}
              </LinkList>
            </li>
            <li>
              <Link href="/agencies" className="font-display text-xl text-ink-900 hover:text-sand-600">
                Agencies
              </Link>
              <LinkList>
                {agencies.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/agencies/${c.slug}`} className="text-ink-600 hover:text-sand-600">
                      {c.name}
                    </Link>
                  </li>
                ))}
              </LinkList>
            </li>
            <li>
              <Link href="/careers" className="font-display text-xl text-ink-900 hover:text-sand-600">
                Careers
              </Link>
            </li>
            <li>
              <Link href="/contact" className="font-display text-xl text-ink-900 hover:text-sand-600">
                Contact Us
              </Link>
            </li>
          </ul>
        </Container>
      </section>
    </>
  );
}
