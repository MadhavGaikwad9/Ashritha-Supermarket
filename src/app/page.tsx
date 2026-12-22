import type { Metadata } from "next";
import HomeSections from "@/components/home/HomeSections";

export const metadata: Metadata = {
  title: "Fresh everyday essentials, close to home",
  description:
    "Discover Ashritha Supermarket - welcoming neighbourhood stores, departments and in-store experience, part of Ashritha Group.",
};

export default function HomePage() {
  return <HomeSections />;
}
