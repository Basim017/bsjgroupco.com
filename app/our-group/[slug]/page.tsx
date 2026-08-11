import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CompanyDetail } from "@/components/CompanyDetail";
import { subsidiaries, getSubsidiary } from "@/content/subsidiaries";

export function generateStaticParams() {
  return subsidiaries.filter((c) => !c.unlinked).map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const company = getSubsidiary(params.slug);
  if (!company) return {};
  return {
    title: company.name,
    description: company.tagline,
  };
}

export default function SubsidiaryPage({ params }: { params: { slug: string } }) {
  const company = getSubsidiary(params.slug);
  if (!company || company.unlinked) {
    notFound();
  }

  return <CompanyDetail company={company} backHref="/our-group" backLabel="Back to Our Group" />;
}
