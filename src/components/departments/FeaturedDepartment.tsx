
import Link from "next/link";
import { ArrowRight, Leaf } from "lucide-react";

const featured = [
  {
    title: "Fresh Fruits & Vegetables",
    description:
      "Explore fresh produce for everyday meals and healthy living.",
    emoji: "🥑",
    background: "bg-[#E4F0DE]",
  },
  {
    title: "Everyday Grocery Essentials",
    description:
      "Discover pantry staples and household essentials in one place.",
    emoji: "🛒",
    background: "bg-[#F8EBCB]",
  },
];

export default function FeaturedDepartments() {
  return (
    <section className="bg-[#F4F5ED] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#B63824]">
            Discover more
          </p>

          <h2 className="text-3xl font-extrabold text-[#192E25] sm:text-4xl">
            Everyday Essentials, Made Easy.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {featured.map((item) => (
            <div
              key={item.title}
              className={`flex min-h-[260px] flex-col justify-between rounded-[2rem] p-8 sm:p-10 ${item.background}`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <Leaf className="text-[#14583F]" size={28} />
                  <h3 className="mt-5 max-w-xs text-2xl font-extrabold text-[#192E25]">
                    {item.title}
                  </h3>
                </div>

                <span className="text-5xl">{item.emoji}</span>
              </div>

              <div>
                <p className="mb-5 max-w-sm text-sm leading-7 text-[#657268]">
                  {item.description}
                </p>

                <Link
                  href="#department-list"
                  className="inline-flex items-center gap-2 text-sm font-extrabold text-[#14583F] hover:text-[#B63824]"
                >
                  Explore Departments
                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
