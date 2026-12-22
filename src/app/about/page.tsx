import type { Metadata } from "next";
import Link from "next/link";

const values = [
  {
    number: "01",
    title: "Quality First",
    description:
      "We aim to make quality products and everyday essentials accessible to our customers.",
  },
  {
    number: "02",
    title: "Customer Focus",
    description:
      "We believe in creating a convenient, welcoming and reliable shopping experience.",
  },
  {
    number: "03",
    title: "Everyday Convenience",
    description:
      "We bring different shopping departments together to make everyday shopping easier.",
  },
];
export const metadata: Metadata = {
  title: "About Us | Ashritha Supermarket",
  description:
    "Learn about Ashritha Supermarket, our commitment to quality products, freshness, and customer service.",
};
export default function AboutPage() {
  return (
    <div className="bg-white">

      {/* Hero */}
      <section className="bg-[#102d25] px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-green-300">
            About Ashritha
          </p>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">
            Making everyday shopping a better experience.
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-gray-300">
            Discover a convenient supermarket experience
            designed around everyday needs, quality and
            customer convenience.
          </p>

          <Link
            href="/departments"
            className="mt-9 inline-flex rounded-full bg-white px-7 py-3 font-semibold text-[#102d25] transition hover:bg-green-100"
          >
            Explore Departments
          </Link>

        </div>
      </section>

      {/* Introduction */}
      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-green-700">
              Who We Are
            </p>

            <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
              Your everyday shopping destination
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-gray-600">
            <p>
              Ashritha Supermarket is presented as a
              convenient destination for everyday shopping,
              bringing multiple product departments together.
            </p>
            <p>
              Ashritha Supermarket is part of Ashritha Group.
              This corporate website introduces the brand,
              its departments and the in-store experience.
            </p>

            <p>
              Our website helps customers discover departments,
              explore the shopping experience and find store
              information in one place.
            </p>
          </div>

        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-green-700">
              What Matters to Us
            </p>

            <h2 className="mt-4 text-3xl font-bold text-gray-900">
              Our values
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">

            {values.map((item) => (
              <article
                key={item.number}
                className="rounded-2xl border border-gray-200 bg-white p-8 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-sm font-bold text-green-700">
                  {item.number}
                </span>

                <h3 className="mt-6 text-xl font-bold text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-600">
                  {item.description}
                </p>
              </article>
            ))}

          </div>
        </div>
      </section>

      {/* Explore */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#102d25] px-8 py-14 text-center text-white sm:px-16">

          <h2 className="text-3xl font-bold">
            Explore Ashritha
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-300">
            Discover our departments, explore our shopping
            experience and find a store near you.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/experience"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#102d25] hover:bg-green-100"
            >
              Our Experience
            </Link>

            <Link
              href="/stores"
              className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Find a Store
            </Link>
          </div>

        </div>
      </section>

    </div>
  );
}
