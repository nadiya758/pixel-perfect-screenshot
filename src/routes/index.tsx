import { createFileRoute } from "@tanstack/react-router";

import { FeatureCards } from "@/components/FeatureCards";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorks } from "@/components/HowItWorks";

const title = "AI Job Assistant | Cover Letters and Resume Summaries with AI";
const description =
  "Generate personalized cover letters and professional resume summaries tailored to every job opportunity, delivered as PDFs to your email.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <HeroSection />
      <FeatureCards />
      <HowItWorks />
    </>
  );
}
