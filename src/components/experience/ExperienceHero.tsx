
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ExperienceHero() {
  return (
    <section className="relative overflow-hidden bg-[#173f2a] px-6 py-24 text-white md:py-32">
      <div className="mx-auto max-w-7xl">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-green-300">
          The Ashritha Experience
        </p>

        <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
          More than shopping.
          <br />
          A fresher way of living.
        </h1>

        <p className="mt-6 max-w-xl text-base leading-8 text-green-100 md:text-lg">
          Discover quality products, fresh selections and a welcoming
          shopping experience designed around your everyday needs.
        </p>

        <Link
          href="/departments"
          className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-semibold text-[#173f2a] transition hover:bg-green-100"
        >
          Explore Departments
          <ArrowRight size={18} />
        </Link>
      </div>

      <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full border-[40px] border-white/10" />
      <div className="pointer-events-none absolute -bottom-32 right-40 h-80 w-80 rounded-full bg-green-400/10 blur-3xl" />
    </section>
  );
}
