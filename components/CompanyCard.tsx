import Link from "next/link";
import type { Company } from "@/content/types";
import { Wordmark } from "./Wordmark";

export function CompanyCard({ company, basePath }: { company: Company; basePath: string }) {
  const content = (
    <div className="group flex h-full flex-col border border-ink-100 bg-paper-light transition-colors duration-200 hover:border-sand-400">
      <Wordmark name={company.name} shortName={company.shortName} logoSrc={company.logoSrc} size="sm" />
      <div className="flex flex-1 flex-col gap-2 p-6">
        <p className="kicker">{company.sector}</p>
        <h3 className="font-display text-xl text-ink-900">{company.name}</h3>
        <p className="flex-1 text-sm text-ink-600">{company.tagline}</p>
        {company.unlinked ? (
          <span className="mt-2 text-sm font-medium text-ink-400">Profile coming soon</span>
        ) : (
          <span className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-sand-600 group-hover:text-sand-700">
            View company
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
              &rarr;
            </span>
          </span>
        )}
      </div>
    </div>
  );

  if (company.unlinked) {
    return <div className="opacity-70">{content}</div>;
  }

  return (
    <Link href={`${basePath}/${company.slug}`} className="block h-full">
      {content}
    </Link>
  );
}
