import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { CompanyCard } from "@/components/CompanyCard";
import { agencies } from "@/content/agencies";

export const metadata: Metadata = {
  title: "Agencies",
  description: "International consumer brands represented by BSJ Group in the Sultanate of Oman.",
};

export default function AgenciesPage() {
  return (
    <>
      <PageHero
        kicker="Agencies"
        title="International brands, brought home to Oman"
        lede="Beyond our own manufacturing and distribution companies, BSJ Group represents a select set of international brands in the Sultanate."
      />
      <section className="py-16">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:max-w-3xl">
            {agencies.map((company) => (
              <CompanyCard key={company.slug} company={company} basePath="/agencies" />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
