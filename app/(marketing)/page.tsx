import type { Metadata } from "next";
import { CtaSection } from "./_components/cta-section";
import { FaqSection } from "./_components/faq-section";
import { FeaturesSection } from "./_components/features-section";
import { Footer } from "./_components/footer";
import { HeroSection } from "./_components/hero-section";
import { Navbar } from "./_components/navbar";
import { PricingSection } from "./_components/pricing-section";
import { ShowcaseSection } from "./_components/showcase-section";
import { TestimonialsSection } from "./_components/testimonials-section";
import { TrustedBy } from "./_components/trusted-by";
import { WorkflowSection } from "./_components/workflow-section";

export const metadata: Metadata = {
  title: "TaskForge — Your team's work, finally in sync",
  description:
    "Plan projects, organize tasks, and bring your team together in one focused workspace.",
};

export default function MarketingPage() {
  return (
    <div className="font-[family-name:var(--font-geist-sans)]">
      <Navbar />
      <main id="top">
        <HeroSection />
        <TrustedBy />
        <FeaturesSection />
        <WorkflowSection />
        <ShowcaseSection />
        <TestimonialsSection />
        <PricingSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
