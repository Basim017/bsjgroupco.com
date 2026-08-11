import Link from "next/link";
import type { Company } from "@/content/types";
import { assetPath } from "@/lib/site-config";
import { Container } from "./Container";
import { PageHero } from "./PageHero";
import { Wordmark } from "./Wordmark";

export function CompanyDetail({
  company,
  backHref,
  backLabel,
}: {
  company: Company;
  backHref: string;
  backLabel: string;
}) {
  return (
    <>
      <PageHero kicker={company.sector} title={company.name} lede={company.tagline}>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-sm text-ink-200">
          {company.established ? (
            <span>
              <span className="text-ink-400">Established </span>
              {company.established}
            </span>
          ) : null}
          {company.website ? (
            <span>
              <span className="text-ink-400">Web </span>
              {company.website}
            </span>
          ) : null}
        </div>
      </PageHero>

      <section className="py-16">
        <Container className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div className="prose-body max-w-2xl leading-relaxed text-ink-700">
            {company.photoSrc ? (
              <img
                src={assetPath(company.photoSrc)}
                alt={company.name}
                className="mb-8 aspect-[16/10] w-full border border-ink-100 object-cover"
              />
            ) : null}
            {company.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}

            {company.bullets ? (
              <div className="mt-8">
                {company.bulletsHeading ? (
                  <h3 className="font-display text-lg text-ink-900">{company.bulletsHeading}</h3>
                ) : null}
                <ul className="mt-3 space-y-2">
                  {company.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-ink-700">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-sand-500" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <div className="space-y-6">
            <Wordmark name={company.name} shortName={company.shortName} logoSrc={company.logoSrc} size="md" />

            {company.contact ? (
              <div className="border border-ink-100 bg-paper-dark p-6 text-sm">
                <p className="kicker">Contact</p>
                {company.contact.address ? (
                  <address className="mt-3 space-y-0.5 not-italic text-ink-600">
                    {company.contact.address.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </address>
                ) : null}
                {company.contact.phone ? (
                  <p className="mt-3 text-ink-600">
                    <span className="text-ink-400">Tel </span>
                    {company.contact.phone}
                  </p>
                ) : null}
                {company.contact.fax ? (
                  <p className="text-ink-600">
                    <span className="text-ink-400">Fax </span>
                    {company.contact.fax}
                  </p>
                ) : null}
                {company.contact.hours ? (
                  <p className="mt-3 text-ink-600">{company.contact.hours}</p>
                ) : null}
              </div>
            ) : null}

            <Link href={backHref} className="inline-flex text-sm font-medium text-sand-600 hover:text-sand-700">
              &larr; {backLabel}
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
