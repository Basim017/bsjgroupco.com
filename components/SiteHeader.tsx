"use client";

import Link from "next/link";
import { useState } from "react";
import { Container } from "./Container";
import { subsidiaries } from "@/content/subsidiaries";
import { agencies } from "@/content/agencies";
import { site } from "@/content/site";
import { assetPath } from "@/lib/site-config";

const groupLinks = subsidiaries.filter((c) => !c.unlinked);

function DesktopDropdown({
  label,
  href,
  items,
  basePath,
}: {
  label: string;
  href: string;
  items: { slug: string; name: string }[];
  basePath: string;
}) {
  return (
    <div className="group relative">
      <Link
        href={href}
        className="flex items-center gap-1 py-2 text-sm font-medium uppercase tracking-wide text-paper-light hover:text-sand-400"
      >
        {label}
        <span aria-hidden="true" className="text-xs">
          &#9662;
        </span>
      </Link>
      <div className="invisible absolute left-1/2 top-full z-40 w-64 -translate-x-1/2 translate-y-1 border border-ink-200 bg-paper-light opacity-0 shadow-lg transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
        <ul className="max-h-96 overflow-y-auto py-2">
          {items.map((item) => (
            <li key={item.slug}>
              <Link
                href={`${basePath}/${item.slug}`}
                className="block px-4 py-2 text-sm text-ink-700 hover:bg-paper-dark hover:text-ink-900"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-ink-900 text-paper-light">
      <Container className="flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-11 shrink-0 items-center bg-paper-light px-2 py-1.5">
            <img
              src={assetPath("/images/brand/bsj-group-logo.png")}
              alt={site.name}
              className="h-full w-auto"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg tracking-wide text-paper-light sm:text-xl">
              {site.shortName}
            </span>
            <span className="mt-0.5 text-[10px] uppercase tracking-widest2 text-sand-400">
              Est. {site.founded} &middot; Muscat, Oman
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          <Link href="/about" className="text-sm font-medium uppercase tracking-wide text-paper-light hover:text-sand-400">
            About Us
          </Link>
          <DesktopDropdown
            label="Our Group"
            href="/our-group"
            basePath="/our-group"
            items={groupLinks}
          />
          <DesktopDropdown
            label="Agencies"
            href="/agencies"
            basePath="/agencies"
            items={agencies}
          />
          <Link href="/careers" className="text-sm font-medium uppercase tracking-wide text-paper-light hover:text-sand-400">
            Careers
          </Link>
          <Link
            href="/contact"
            className="border border-sand-400 px-4 py-2 text-sm font-medium uppercase tracking-wide text-sand-400 hover:bg-sand-400 hover:text-ink-900"
          >
            Contact Us
          </Link>
        </nav>

        <button
          type="button"
          className="flex flex-col gap-1.5 p-2 lg:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen((open) => !open)}
        >
          <span className="h-px w-6 bg-paper-light" />
          <span className="h-px w-6 bg-paper-light" />
          <span className="h-px w-6 bg-paper-light" />
        </button>
      </Container>

      {mobileOpen ? (
        <div className="border-t border-ink-700 bg-ink-900 lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            <Link href="/about" className="py-2 text-sm uppercase tracking-wide" onClick={() => setMobileOpen(false)}>
              About Us
            </Link>
            <Link href="/our-group" className="py-2 text-sm uppercase tracking-wide" onClick={() => setMobileOpen(false)}>
              Our Group
            </Link>
            <ul className="ml-3 flex flex-col gap-1 border-l border-ink-700 pl-3">
              {groupLinks.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/our-group/${item.slug}`}
                    className="block py-1 text-sm text-ink-100"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/agencies" className="py-2 text-sm uppercase tracking-wide" onClick={() => setMobileOpen(false)}>
              Agencies
            </Link>
            <ul className="ml-3 flex flex-col gap-1 border-l border-ink-700 pl-3">
              {agencies.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/agencies/${item.slug}`}
                    className="block py-1 text-sm text-ink-100"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/careers" className="py-2 text-sm uppercase tracking-wide" onClick={() => setMobileOpen(false)}>
              Careers
            </Link>
            <Link href="/contact" className="py-2 text-sm uppercase tracking-wide" onClick={() => setMobileOpen(false)}>
              Contact Us
            </Link>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
