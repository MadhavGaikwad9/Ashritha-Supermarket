
import Link from "next/link";
import { ArrowRight, ShoppingBasket } from "lucide-react";

export default function DepartmentHero() {
  return (
    <section className="overflow-hidden bg-[#FFFAEF] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#E8F1E6] px-4 py-2 text-xs font-bold text-[#14583F]">
            <ShoppingBasket size={16} />
            EXPLORE OUR DEPARTMENTS
          </div>

          <h1 className="max-w-xl text-4xl font-extrabold leading-tight text-[#192E25] sm:text-6xl">
            Everything Your Home Needs,
            <span className="block text-[#14583F]">
              All in One Place.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-[#657268]">
            Discover our wide selection of everyday essentials,
            fresh produce and household products, thoughtfully
            organised to make shopping easier.
          </p>

          <Link
            href="#department-list"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#14583F] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#0E4330]"
          >
            Explore Categories
            <ArrowRight size={18} />
          </Link>
        </div>


      </div>
    </section>
  );
}
