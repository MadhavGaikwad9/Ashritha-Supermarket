import type { Metadata } from "next";

import Container from "@/components/shared/Container";
import ExperienceHero from "@/components/experience/ExperienceHero";
import ExperienceHighlights from "@/components/experience/ExperienceHighlights";
import QualitySection from "@/components/experience/QualitySection";
import CustomerBenefits from "@/components/experience/CustomerBenefits";
import ExperienceCTA from "@/components/experience/ExperienceCTA";
export const metadata: Metadata = {
  title: "Our Experience | Ashritha Supermarket",
  description:
    "Discover the Ashritha Supermarket shopping experience, built around freshness, quality, and customer satisfaction.",
};


const experiences = [
  {
    title: "Store Atmosphere",
    description:
      "Discover the environment and layout of our supermarket stores.",
  },
  {
    title: "Customer Experience",
    description:
      "Explore our customer-first approach to the in-store experience.",
  },
  {
    title: "Quality and Freshness",
    description:
      "Learn about our quality and freshness standards through client-approved information.",
  },
  {
    title: "Kitchen Inspiration",
    description:
      "Celebrate familiar everyday dishes and food traditions.",
  },
];

export default function ExperiencePage() {
  return (
    <Container className="py-16">
      <h1 className="text-4xl font-bold text-green-950">
        Our In-Store Experience
      </h1>
      <ExperienceHero />
      <ExperienceHighlights />
      <QualitySection />
      <CustomerBenefits />
      <ExperienceCTA />
      <p className="mt-4 max-w-2xl text-gray-600">
        Discover the Ashritha Supermarket experience
        through our brand stories and everyday inspiration.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {experiences.map((item) => (
          <article
            key={item.title}
            className="rounded-xl border bg-white p-6"
          >
            <h2 className="text-xl font-semibold text-green-950">
              {item.title}
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </Container>
  );
}