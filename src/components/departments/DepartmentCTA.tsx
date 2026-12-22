
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

export default function DepartmentCTA() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl rounded-[2rem] bg-[#14583F] px-6 py-14 text-center text-white sm:px-12">

        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFBF38] text-[#192E25]">
          <MapPin size={30} />
        </div>

        <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#FFBF38]">
          Visit Ashritha
        </p>

        <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl">
          Your Everyday Shopping Destination Awaits.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/75">
          Explore our supermarket and discover a convenient
          shopping experience for your everyday needs.
        </p>

        <Link
          href="/stores"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#FFBF38] px-7 py-4 text-sm font-bold text-[#192E25] transition hover:bg-white"
        >
          Find Our Stores
          <ArrowRight size={18} />
        </Link>

      </div>
    </section>
  );
}
