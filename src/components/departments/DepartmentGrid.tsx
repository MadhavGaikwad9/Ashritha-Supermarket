
import { ArrowUpRight } from "lucide-react";
import { departments } from "@/data/departments";

export default function DepartmentGrid() {
  return (
    <section
      id="department-list"
      className="bg-white px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#B63824]">
            Our selection
          </p>

          <h2 className="text-3xl font-extrabold text-[#192E25] sm:text-4xl">
            Explore Our Departments
          </h2>

          <p className="mt-4 text-base leading-7 text-[#657268]">
            Find the products and essentials you need for
            your everyday lifestyle.
          </p>
        </div>

        {/* Department Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((department) => (
            <article
              key={department.id}
              className="group overflow-hidden rounded-2xl border border-[#EAECE6] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#14583F]/30 hover:shadow-xl"
            >
              {/* Department Image */}
              <div className="h-56 overflow-hidden bg-[#F4F6F1]">
                <img
                  src={department.image}
                  alt={department.imageAlt}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Department Content */}
              <div className="p-6">
                <h3 className="text-xl font-extrabold text-[#192E25]">
                  {department.name}
                </h3>

                <p className="mt-3 min-h-12 text-sm leading-6 text-[#657268]">
                  {department.description}
                </p>

                {/* Discover Link */}
                <a
                  href={department.href}
                  className="mt-6 flex items-center justify-between border-t border-[#EAECE6] pt-4"
                >
                  <span className="text-xs font-bold text-[#14583F]">
                    Discover Department
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8F1E6] text-[#14583F] transition group-hover:bg-[#14583F] group-hover:text-white">
                    <ArrowUpRight size={18} />
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
