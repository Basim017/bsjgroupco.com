import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with BSJ Group in Muscat, Sultanate of Oman.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero kicker="Contact Us" title="We'd like to hear from you" />
      <section className="py-16">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionHeading kicker="Head Office" title="Muscat, Sultanate of Oman" />
            <dl className="mt-6 space-y-5 text-sm text-ink-600">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-ink-400">
                  Postal Address
                </dt>
                <dd className="mt-1">
                  {site.address.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-ink-400">
                  Telephone
                </dt>
                <dd className="mt-1">
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-sand-600">
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-ink-400">Fax</dt>
                <dd className="mt-1">{site.fax}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-ink-400">
                  Opening Hours
                </dt>
                <dd className="mt-1">{site.hours}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-ink-400">
                  E-mail
                </dt>
                <dd className="mt-1">
                  <a href={`mailto:${site.email}`} className="hover:text-sand-600">
                    {site.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <div className="border border-ink-100 bg-paper-light p-8">
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
