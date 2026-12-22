
import type { Department } from "@/types/department";

export const departments: Department[] = [
  {
    id: "produce",
    name: "Produce",
    description:
      "Explore the fresh produce department and discover everyday fruits and vegetables.",
    image: "/images/departments/fresh-produce.png",
    imageAlt: "Fresh fruits and vegetables",
    href: "/departments",
  },

  {
    id: "rice-pulses",
    name: "Rice and Pulses",
    description:
      "Discover everyday kitchen staples, grains, rice and pulses.",
    image: "/images/departments/rice-pulses.png",
    imageAlt: "Rice grains and assorted pulses",
    href: "/departments",
  },

  {
    id: "dairy",
    name: "Dairy",
    description:
      "Explore the dairy department and its everyday essentials.",
    image: "/images/departments/dairy-products.png",
    imageAlt: "Fresh milk and dairy products",
    href: "/departments",
  },

  {
    id: "cooking-essentials",
    name: "Cooking Essentials",
    description:
      "Discover familiar cooking essentials for everyday kitchens.",
    image: "/images/departments/rice-pulses.png",
    imageAlt: "Kitchen staples and cooking ingredients",
    href: "/departments",
  },

  {
    id: "snacks",
    name: "Snacks",
    description:
      "Explore the snacks department and its variety of everyday favourites.",
    image: "/images/departments/beverages.png",
    imageAlt: "Refreshments and everyday grocery products",
    href: "/departments",
  },

  {
    id: "home-care",
    name: "Home Care",
    description:
      "Discover everyday household and home care essentials.",
    image: "/images/departments/personalCare-household.png",
    imageAlt: "Personal care and household essentials",
    href: "/departments",
  },
];
