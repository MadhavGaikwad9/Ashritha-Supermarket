import type { Metadata } from "next";
import Link from "next/link";

const assistanceTopics = [
  {
    number: "01",
    title: "Store Information",
    description:
      "Find store locations and explore available store information.",
  },
  {
    number: "02",
    title: "Department Enquiries",
    description:
      "Learn more about the departments and products available.",
  },
  {
    number: "03",
    title: "Shopping Assistance",
    description:
      "Get help navigating the website and discovering our shopping experience.",
  },
];
export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Find customer assistance and contact information for Ashritha Supermarket.",
};
export default function ContactPage() {
  return (
    <div className="bg-white">

      <section className="bg-[#102d25] px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">

          <p className="text-sm font-semibold uppercase tracking-widest text-green-300">
            Customer Support
          </p>

          <h1 className="mt-5 max-w-3xl text-4xl font-bold sm:text-6xl">
            We&apos;re here to make things easier.
          </h1>

          <p className="mt-6 max-w-2xl leading-8 text-gray-300">
            Find assistance with store information,
            departments and your shopping experience.
          </p>

        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-green-700">
              How Can We Help?
            </p>

            <h2 className="mt-4 text-3xl font-bold text-gray-900">
              Customer assistance
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">

            {assistanceTopics.map((item) => (
              <article
                key={item.number}
                className="rounded-2xl border border-gray-200 p-8 transition hover:border-green-600 hover:shadow-lg"
              >
                <span className="text-sm font-bold text-green-700">
                  {item.number}
                </span>

                <h3 className="mt-5 text-xl font-bold text-gray-900">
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

      <section className="bg-gray-50 px-6 py-20">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">

          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Looking for a nearby store?
            </h2>

            <p className="mt-4 text-gray-600">
              Explore our store directory to find available
              store information.
            </p>
          </div>

          <Link
            href="/stores"
            className="inline-flex w-fit rounded-full bg-[#102d25] px-7 py-3 font-semibold text-white transition hover:bg-green-800"
          >
            Explore Stores
          </Link>

        </div>
      </section>

    </div>
  );
}
