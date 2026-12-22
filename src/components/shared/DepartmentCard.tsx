import Image from "next/image";
import Link from "next/link";

import type { Department } from "@/types/department";

type DepartmentCardProps = {
  department: Department;
};

export default function DepartmentCard({
  department,
}: DepartmentCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-shadow hover:shadow-lg">

      <Link
        href={department.href}
        className="block"
        aria-label={`Explore ${department.name}`}
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
          <Image
            src={department.image}
            alt={department.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="p-5">
          <h3 className="font-heading text-xl font-bold text-ink">
            {department.name}
          </h3>

          <p className="mt-2 text-sm leading-6 text-gray-600">
            {department.description}
          </p>

          <span className="mt-4 inline-block text-sm font-semibold text-leaf">
            Explore department →
          </span>
        </div>
      </Link>

    </article>
  );
}