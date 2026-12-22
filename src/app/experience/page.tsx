
import type { Metadata } from "next";
import Image from "next/image";

import ExperienceHero from "@/components/experience/ExperienceHero";
import ExperienceHighlights from "@/components/experience/ExperienceHighlights";
import QualitySection from "@/components/experience/QualitySection";
import CustomerBenefits from "@/components/experience/CustomerBenefits";
import ExperienceCTA from "@/components/experience/ExperienceCTA";
import { brandContent } from "@/data/content";

export const metadata: Metadata = {
  title: "Our Experience | Ashritha Supermarket",
  description:
    "Discover the Ashritha Supermarket shopping experience, built around freshness, quality, and customer satisfaction.",
};

const foodImages = [
  "/images/experience/tomato-pappu.png",
  "/images/experience/lemon-rice.png",
  "/images/experience/upma.png",
];

export default function ExperiencePage() {
  return (
    <>
      <ExperienceHero />
      <ExperienceHighlights />
      <QualitySection />
      <CustomerBenefits />

      <section className="bg-[#FFFAEF] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-green-700">
            Everyday kitchen inspiration
          </p>

          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            Familiar dishes, celebrated simply
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {brandContent.editorial.map((story, index) => (
              <article
                key={story.id}
                className="overflow-hidden rounded-2xl border border-[#E8E8E1] bg-white"
              >
                <div className="relative h-56 w-full">
                  <Image
                    src={foodImages[index % foodImages.length]}
                    alt={story.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>

                <div className="p-7">
                  <h3 className="text-xl font-bold text-ink">
                    {story.title}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-600">
                    {story.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ExperienceCTA />
    </>
  );
}
