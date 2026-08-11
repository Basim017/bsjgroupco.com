import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CompanyDetail } from "@/components/CompanyDetail";
import { agencies, getAgency } from "@/content/agencies";

export function generateStaticParams() {
  return agencies.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const company = getAgency(params.slug);
  if (!company) return {};
  return {
    title: company.name,
    description: company.tagline,
  };
}

export default function AgencyPage({ params }: { params: { slug: string } }) {
  const company = getAgency(params.slug);
  if (!company) {
    notFound();
  }

  return <CompanyDetail company={company} backHref="/agencies" backLabel="Back to Agencies" />;
}
