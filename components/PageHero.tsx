import { type ReactNode } from "react";
import { Container } from "./Container";
import { SectionDivider } from "./SectionDivider";

export function PageHero({
  kicker,
  title,
  lede,
  children,
}: {
  kicker: string;
  title: string;
  lede?: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-ink-100 bg-ink-900 text-paper-light">
      <Container className="py-16 sm:py-20">
        <p className="kicker text-sand-400">{kicker}</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight text-paper-light sm:text-5xl">
          {title}
        </h1>
        {lede ? (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-100">{lede}</p>
        ) : null}
        {children}
      </Container>
      <SectionDivider tone="sand" className="opacity-70" />
    </section>
  );
}
