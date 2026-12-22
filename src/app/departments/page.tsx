
import type { Metadata } from "next";

import DepartmentHero from "@/components/departments/DepartmentHero";
import DepartmentGrid from "@/components/departments/DepartmentGrid";
import DepartmentCTA from "@/components/departments/DepartmentCTA";

export const metadata: Metadata = {
  title: "Departments | Ashritha Supermarket",
  description:
    "Explore grocery departments at Ashritha Supermarket, offering fresh produce and everyday essentials.",
};

export default function DepartmentsPage() {
  return (
    <>
      <DepartmentHero />
      <DepartmentGrid />
      <DepartmentCTA />
    </>
  );
}
