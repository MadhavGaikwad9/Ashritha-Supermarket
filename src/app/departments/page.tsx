
import type { Metadata } from "next";

import Container from "@/components/shared/Container";
import DepartmentHero from "@/components/departments/DepartmentHero";
import DepartmentGrid from "@/components/departments/DepartmentGrid";
import FeaturedDepartments from "@/components/departments/FeaturedDepartment";
import DepartmentCTA from "@/components/departments/DepartmentCTA";

export const metadata: Metadata = {
  title: "Departments | Ashritha Supermarket",
  description:
    "Explore grocery departments at Ashritha Supermarket, offering fresh produce and everyday essentials.",
};

export default function DepartmentsPage() {
  return (
    <div className="py-16 md:py-24">
      <Container>
        <DepartmentHero />

        <DepartmentGrid />

        <FeaturedDepartments />

        <DepartmentCTA />
      </Container>
    </div>
  );
}
