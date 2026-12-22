import type { Metadata } from "next";

import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import StoreCard from "@/components/shared/StoreCard";
import ButtonLink from "@/components/shared/ButtonLink";

import { stores } from "@/data/stores";

export const metadata: Metadata = {
  title: "Our Experience | Ashritha Supermarket",
  description:
    "Discover the Ashritha Supermarket shopping experience, built around freshness, quality, and customer satisfaction.",
};

export default function StoresPage() {
  return (
    <div className="py-16 md:py-24">
      <Container>

        <SectionHeading
          eyebrow="Visit Ashritha"
          title="Find Our Stores"
          description="Explore our informational sample store directory."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">

          {stores.map((store) => (
            <StoreCard
              key={store.id}
              store={store}
            />
          ))}

        </div>

        <div className="mt-12">
          <ButtonLink href="/contact">
            Customer Assistance
          </ButtonLink>
        </div>

      </Container>
    </div>
  );
}