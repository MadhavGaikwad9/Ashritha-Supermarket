import Link from "next/link";
import type { Metadata } from "next";
import Container from "@/components/shared/Container";
import HomeSections from "@/components/home/HomeSections";
export const metadata: Metadata = {
title: "Ashritha Supermarket | Freshness You Can Trust",
  description:
    "Discover fresh groceries, quality products, and everyday essentials at Ashritha Supermarket.",
};
export default function HomePage() {
  return (
    <>
       <HomeSections />;
      {/* Hero Section */}
      <section className="py-20 md:py-32">
        <Container>
          <div className="max-w-3xl">

            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-green-800">
              Part of Ashritha Group
            </p>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-green-950 md:text-6xl">
              Fresh everyday essentials, close to home.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
              Discover Ashritha Supermarket — welcoming
              neighbourhood stores, part of Ashritha Group.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/stores"
                className="rounded-lg bg-green-800 px-6 py-3 font-semibold text-white hover:bg-green-900"
              >
                Find a Store
              </Link>

              <Link
                href="/departments"
                className="rounded-lg border border-green-800 px-6 py-3 font-semibold text-green-900 hover:bg-green-50"
              >
                Explore Departments
              </Link>
            </div>

          </div>
        </Container>
      </section>

      {/* Brand Introduction */}
      <section className="bg-white py-16">
        <Container>
          <h2 className="text-3xl font-bold text-green-950">
            Welcome to Ashritha Supermarket
          </h2>

          <p className="mt-4 max-w-2xl leading-8 text-gray-600">
            Explore our grocery departments and discover the
            in-store experience at Ashritha Supermarket,
            part of Ashritha Group.
          </p>

          <Link
            href="/about"
            className="mt-5 inline-block font-semibold text-green-800 underline underline-offset-4"
          >
            Discover About Us
          </Link>
        </Container>
      </section>

      {/* Departments Preview */}
      <section className="py-16">
        <Container>
          <h2 className="text-3xl font-bold text-green-950">
            Explore Our Departments
          </h2>

          <p className="mt-3 text-gray-600">
            Discover the different grocery departments at our stores.
          </p>

          <Link
            href="/departments"
            className="mt-6 inline-block font-semibold text-green-800 underline underline-offset-4"
          >
            View All Departments
          </Link>
        </Container>
      </section>

      {/* Experience Preview */}
      <section className="bg-white py-16">
        <Container>
          <h2 className="text-3xl font-bold text-green-950">
            Discover Our In-Store Experience
          </h2>

          <p className="mt-3 max-w-2xl leading-8 text-gray-600">
            Explore our brand stories, store environment
            and everyday kitchen inspiration.
          </p>

          <Link
            href="/experience"
            className="mt-6 inline-block font-semibold text-green-800 underline underline-offset-4"
          >
            Explore Experience
          </Link>
        </Container>
      </section>

      {/* Store Discovery */}
      <section className="py-16">
        <Container>
          <h2 className="text-3xl font-bold text-green-950">
            Find Your Nearest Store
          </h2>

          <p className="mt-3 text-gray-600">
            Discover our store directory and plan your in-person visit.
          </p>

          <Link
            href="/stores"
            className="mt-6 inline-block font-semibold text-green-800 underline underline-offset-4"
          >
            Explore Stores
          </Link>
        </Container>
      </section>
    </>
  );
}