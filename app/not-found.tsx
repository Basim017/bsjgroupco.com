import Link from "next/link";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <section className="py-24">
      <Container className="max-w-xl text-center">
        <p className="kicker">404</p>
        <h1 className="mt-4 font-display text-4xl text-ink-900">Page not found</h1>
        <p className="mt-4 text-ink-600">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex border border-ink-900 bg-ink-900 px-6 py-3 text-sm font-medium uppercase tracking-wide text-paper-light hover:bg-ink-700"
        >
          Return home
        </Link>
      </Container>
    </section>
  );
}
