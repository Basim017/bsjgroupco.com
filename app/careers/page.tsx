import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { CareersForm } from "@/components/CareersForm";
import { assetPath } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Careers",
  description: "Submit your CV to join one of BSJ Group's family of Omani companies.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        kicker="Careers"
        title="Build your career alongside ours"
        lede="Across nine group companies and two international agencies, BSJ Group is always open to hearing from talented people across Oman."
      />
      <section className="py-16">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <img
              src={assetPath("/images/pics/careers.jpg")}
              alt="Working at BSJ Group"
              className="aspect-[4/3] w-full border border-ink-100 object-cover"
            />
            <div className="mt-8">
              <SectionHeading kicker="Working with us" title="Upload your CV" />
            </div>
            <p className="mt-6 leading-relaxed text-ink-600">
              Tell us a little about yourself below. Submitting this form opens your email
              application with the details pre-filled — please attach your CV as a PDF, DOC or
              plain text file before sending.
            </p>
          </div>
          <div className="border border-ink-100 bg-paper-light p-8">
            <CareersForm />
          </div>
        </Container>
      </section>
    </>
  );
}
