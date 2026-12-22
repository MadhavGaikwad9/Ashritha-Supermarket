
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ExperienceCTA() {
  return (
    <section className="bg-[#173f2a] px-6 py-20 text-center text-white">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-3xl font-bold md:text-4xl">
          Make Ashritha part of your everyday shopping.
        </h2>

        <p className="mt-5 leading-7 text-green-100">
          Explore our departments and discover what is available for your
          everyday needs.
        </p>

        <Link
          href="/departments"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-semibold text-green-900 transition hover:bg-green-100"
        >
          Explore Departments
          <ArrowRight size={18} />
        </Link>
        <Link
          href="/stores"
          className="ml-3 mt-8 inline-flex items-center gap-3 rounded-full border border-white px-7 py-4 font-semibold text-white"
        >
          Find a Store
        </Link>
      </div>
    </section>
  );
}
