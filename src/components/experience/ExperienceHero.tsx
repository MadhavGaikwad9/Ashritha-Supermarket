
import Link from "next/link";
import {
  ArrowRight,
  ShoppingBasket,
  Leaf,
  Apple,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

export default function ExperienceHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#123c29] px-6 py-24 text-white md:py-32">

      {/* Background decorations */}
      <div className="pointer-events-none absolute -right-32 -top-40 h-[500px] w-[500px] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-10 -top-20 h-[350px] w-[350px] rounded-full border border-white/10" />

      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-green-400/10 blur-[100px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* Left content */}
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-green-300/20 bg-green-300/10 px-4 py-2">
            <Sparkles size={15} className="text-[#f9c846]" />
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-green-200">
              The Ashritha Experience
            </span>
          </div>

          <h1 className="max-w-2xl text-5xl font-bold leading-[1.12] tracking-tight md:text-6xl lg:text-7xl">
            More than shopping.
            <span className="mt-2 block text-[#f9c846]">
              A fresher way of living.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-green-100/80 md:text-lg">
            Discover quality products, fresh selections and a welcoming
            shopping experience designed around your everyday needs.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <Link
              href="/departments"
              className="group inline-flex items-center gap-3 rounded-full bg-[#f9c846] px-7 py-4 font-bold text-[#173f2a] shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:bg-yellow-300"
            >
              Explore Departments
              <ArrowRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <span className="text-sm font-medium text-green-100/70">
              Freshness in every choice.
            </span>
          </div>

          {/* Bottom highlights */}
          <div className="mt-14 flex flex-wrap gap-8 border-t border-white/15 pt-7">
            <div>
              <p className="text-lg font-bold text-white">Fresh</p>
              <p className="mt-1 text-xs text-green-200/70">
                Everyday selections
              </p>
            </div>

            <div>
              <p className="text-lg font-bold text-white">Quality</p>
              <p className="mt-1 text-xs text-green-200/70">
                Thoughtfully selected
              </p>
            </div>

            <div>
              <p className="text-lg font-bold text-white">Convenience</p>
              <p className="mt-1 text-xs text-green-200/70">
                Everyday essentials
              </p>
            </div>
          </div>
        </div>

        {/* Right visual panel */}
        <div className="relative mx-auto w-full max-w-lg">

          {/* Main visual card */}
          <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-[#dff3bd] via-[#c5e99a] to-[#9bcf66] p-8 shadow-2xl shadow-black/20 md:p-12">

            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/20 blur-2xl" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-white/60 px-4 py-2 text-xs font-bold uppercase tracking-widest text-green-900">
                  Everyday Freshness
                </span>

                <Leaf className="text-green-800" size={25} />
              </div>

              {/* Grocery illustration */}
              <div className="my-12 flex items-center justify-center gap-5 md:gap-8">
                <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-white/60 shadow-lg transition-transform duration-300 hover:-translate-y-2 md:h-32 md:w-32">
                  <Leaf size={65} strokeWidth={1.5} className="text-green-700" />
                </div>

                <div className="flex h-28 w-28 items-center justify-center rounded-full bg-white/60 shadow-lg transition-transform duration-300 hover:-translate-y-2 md:h-36 md:w-36">
                  <Apple size={75} strokeWidth={1.5} className="text-red-600" />
                </div>
              </div>

              <div className="rounded-2xl bg-[#17472d] p-6 text-white shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                    <ShoppingBasket size={26} />
                  </div>

                  <div>
                    <p className="font-bold">Your everyday essentials</p>
                    <p className="mt-1 text-sm text-green-200">
                      All in one welcoming destination.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating freshness badge */}
          <div className="absolute -bottom-7 -left-5 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 text-[#173f2a] shadow-xl md:-left-10">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100">
              <Sparkles size={22} className="text-green-700" />
            </div>

            <div>
              <p className="text-sm font-bold">Made for everyday</p>
              <p className="text-xs text-gray-500">Shopping made welcoming</p>
            </div>
          </div>

          {/* Decorative icon */}
          <div className="absolute -right-5 top-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f9c846] text-green-900 shadow-lg md:-right-7">
            <ArrowUpRight size={28} />
          </div>
        </div>
      </div>
    </section>
  );
}
