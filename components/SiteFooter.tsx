import Link from "next/link";
import { Container } from "./Container";
import { site } from "@/content/site";
import { subsidiaries } from "@/content/subsidiaries";
import { agencies } from "@/content/agencies";
import { assetPath } from "@/lib/site-config";

const groupLinks = subsidiaries.filter((c) => !c.unlinked);

export function SiteFooter() {
  return (
    <footer className="bg-ink-900 text-ink-100">
      <Container className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="inline-flex h-10 items-center bg-paper-light px-2 py-1">
            <img src={assetPath("/images/brand/bsj-group-logo.png")} alt={site.name} className="h-full w-auto" />
          </span>
          <p className="mt-3 text-sm leading-relaxed text-ink-200">{site.tagline}</p>
        </div>

        <div>
          <p className="kicker text-sand-400">Our Group</p>
          <ul className="mt-4 space-y-2 text-sm">
            {groupLinks.map((item) => (
              <li key={item.slug}>
                <Link href={`/our-group/${item.slug}`} className="text-ink-200 hover:text-sand-400">
                  {item.shortName ?? item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="kicker text-sand-400">Agencies &amp; Company</p>
          <ul className="mt-4 space-y-2 text-sm">
            {agencies.map((item) => (
              <li key={item.slug}>
                <Link href={`/agencies/${item.slug}`} className="text-ink-200 hover:text-sand-400">
                  {item.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/about" className="text-ink-200 hover:text-sand-400">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/careers" className="text-ink-200 hover:text-sand-400">
                Careers
              </Link>
            </li>
            <li>
              <Link href="/sitemap" className="text-ink-200 hover:text-sand-400">
                Sitemap
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="kicker text-sand-400">Contact</p>
          <address className="mt-4 space-y-1 text-sm not-italic text-ink-200">
            {site.address.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p className="pt-2">
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-sand-400">
                {site.phone}
              </a>
            </p>
            <p>Fax {site.fax}</p>
            <p className="pt-2">
              <a href={`mailto:${site.email}`} className="hover:text-sand-400">
                {site.email}
              </a>
            </p>
          </address>
        </div>
      </Container>

      <div className="border-t border-ink-700">
        <Container className="flex flex-col gap-2 py-6 text-xs text-ink-300 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright &copy; {new Date().getFullYear()} {site.name}, Oman. All rights reserved.</p>
          <p>{site.hours}</p>
        </Container>
      </div>
    </footer>
  );
}
