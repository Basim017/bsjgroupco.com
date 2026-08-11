import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { CompanyCard } from "@/components/CompanyCard";
import { subsidiaries } from "@/content/subsidiaries";

export const metadata: Metadata = {
  title: "Our Group",
  description: "The manufacturing, distribution, real estate and technology companies of BSJ Group.",
};

export default function OurGroupPage() {
  return (
    <>
      <PageHero
        kicker="Our Group"
        title="Nine companies, one family of principles"
        lede="Each company in the BSJ Group operates independently in its own sector, sharing the founding family's principles of trust, reliability and quality."
      />
      <section className="py-16">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {subsidiaries.map((company) => (
              <CompanyCard key={company.slug} company={company} basePath="/our-group" />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
