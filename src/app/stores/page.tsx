import type { Metadata } from "next";

import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import ButtonLink from "@/components/shared/ButtonLink";
import StoreDirectory from "@/components/stores/StoreDirectory";

import { stores } from "@/data/stores";

export const metadata: Metadata = {
  title: "Stores | Ashritha Supermarket",
  description:
    "Search the informational Ashritha Supermarket sample store directory.",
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

        <h1 className="sr-only">Ashritha Supermarket store directory</h1>

        <StoreDirectory stores={stores} />

        <div className="mt-12">
          <ButtonLink href="/contact">
            Customer Assistance
          </ButtonLink>
        </div>

      </Container>
    </div>
  );
}