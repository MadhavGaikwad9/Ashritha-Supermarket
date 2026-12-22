import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  Leaf,
  ShieldCheck,
  HeartHandshake,
  BadgeCheck,
  ShoppingBasket,
  Sparkles,
  Store,
  Clock3,
} from "lucide-react";
import { stores } from "@/data/stores";

// Reusable section heading
function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#B63824]">
        {eyebrow}
      </p>

      <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#192E25] sm:text-4xl">
        {title}
      </h2>

      <p className="mt-4 text-base leading-7 text-[#657268]">
        {description}
      </p>
    </div>
  );
}

// Department data
const departments = [
  {
    name: "Fresh Fruits",
    subtitle: "Nature's sweetest picks",
    image:
      "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=800&q=85",
    imageAlt: "Assorted fresh fruits in a market basket",
  },
  {
    name: "Vegetables",
    subtitle: "Fresh from the farm",
    image:
      "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&w=800&q=85",
    imageAlt: "Assortment of fresh vegetables",
  },
  {
    name: "Daily Groceries",
    subtitle: "Everyday essentials",
    image:
      "https://images.unsplash.com/photo-1564894809611-1742fc40ed80?auto=format&fit=crop&w=800&q=85",
    imageAlt: "Assorted dried beans and pantry staples",
  },
  {
    name: "Dairy Products",
    subtitle: "Freshness in every sip",
    image:
      "https://images.unsplash.com/photo-1635436338433-89747d0ca0ef?auto=format&fit=crop&w=800&q=85",
    imageAlt: "Bottle of fresh milk",
  },
  {
    name: "Bakery",
    subtitle: "Deliciously baked",
    image:
      "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=800&q=85",
    imageAlt: "Freshly baked bread",
  },
  {
    name: "Beverages",
    subtitle: "Refresh your day",
    image:
      "https://images.unsplash.com/photo-1625865019845-7b2c89b8a8a9?auto=format&fit=crop&w=800&q=85",
    imageAlt: "Colorful bottled beverages",
  },
];


function HeroSection() {
  return (
    <section className="overflow-hidden bg-[#FFFAEF]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-2 lg:px-8">

        {/* Left Content */}
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#DCE5D8] bg-white px-5 py-3 text-xs font-bold text-[#14583F]">
            <Sparkles size={16} />
            YOUR NEIGHBOURHOOD SUPERMARKET
          </div>

          <h1 className="max-w-xl text-5xl font-extrabold leading-[1.08] tracking-tight text-[#192E25] sm:text-6xl lg:text-7xl">
            Everyday Shopping,
            <span className="block text-[#14583F]">
              Made Better.
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-[#657268] sm:text-lg">
            Discover quality products, everyday essentials and
            a refreshing shopping experience at Ashritha
            Supermarket. Everything you need, closer to home.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/departments"
              className="inline-flex items-center gap-3 rounded-full bg-[#14583F] px-7 py-4 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#0E4330]"
            >
              Explore Departments
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/stores"
              className="inline-flex items-center gap-2 rounded-full border border-[#14583F]/30 px-7 py-4 text-sm font-bold text-[#14583F] transition hover:bg-[#EAF1E9]"
            >
              <MapPin size={18} />
              Find Our Stores
            </Link>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative mx-auto w-full max-w-xl">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#DCEBD5] to-[#6C9A72]">

            <Image
              src="/images/hero/supermarket-cart.png"
              alt="Fresh groceries in a supermarket shopping trolley"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />

          </div>

          {/* Fresh Badge */}
          <div className="absolute -right-3 -top-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#FFBF38] text-center text-xs font-extrabold leading-4 text-[#192E25] shadow-xl sm:-right-5 sm:h-24 sm:w-24">
            FRESH
            <br />
            EVERY DAY
          </div>
        </div>
      </div>
    </section>
  );
}

function BenefitsStrip() {
  const benefits = [
    { icon: BadgeCheck, title: "Premium Quality", subtitle: "Products" },
    { icon: Sparkles, title: "Great Prices", subtitle: "Always" },
    { icon: ShoppingBasket, title: "A Better Shopping", subtitle: "Experience" },
    { icon: Store, title: "Closer to Home", subtitle: "" },
  ];

  return (
    <section className="border-y border-[#E8E4D9] bg-[#FFFAEF] px-4 py-7 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 md:grid-cols-4">
        {benefits.map((benefit) => {
          const Icon = benefit.icon;

          return (
            <div
              key={benefit.title}
              className="flex items-center gap-4"
            >
              <Icon
                size={34}
                className="shrink-0 text-[#14583F]"
              />

              <div>
                <p className="font-bold text-[#192E25]">
                  {benefit.title}
                </p>
                {benefit.subtitle && (
                  <p className="text-sm text-[#657268]">
                    {benefit.subtitle}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}


// Department showcase
function DepartmentSection() {
  return (
    <section id="departments" className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Explore our selection"
          title="Everything You Need, All in One Place."
          description="From fresh produce to everyday essentials, discover the departments that make your shopping convenient."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((department) => (
            <Link
              key={department.name}
              href="/departments"
              className="group flex items-center gap-5 rounded-2xl border border-[#EAECE6] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#14583F]/30 hover:shadow-lg"
            >
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element -- Plain img tags are required for these remote photos. */}
                <img
                  src={department.image}
                  alt={department.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  style={{ height: "100%" }}
                />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-extrabold text-[#192E25]">
                  {department.name}
                </h3>

                <p className="mt-1 text-sm text-[#657268]">
                  {department.subtitle}
                </p>

                <span className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-[#14583F]">
                  Explore
                  <ArrowRight
                    size={14}
                    className="transition group-hover:translate-x-1"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/departments"
            className="inline-flex items-center gap-2 font-bold text-[#14583F] hover:text-[#B63824]"
          >
            View All Departments
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

// Why choose Ashritha
function WhyChooseSection() {
  const benefits = [
    {
      icon: Leaf,
      title: "Quality Selection",
      description:
        "A carefully selected range of products for your everyday needs.",
    },
    {
      icon: ShieldCheck,
      title: "Trusted Shopping",
      description:
        "A shopping experience focused on quality and customer confidence.",
    },
    {
      icon: HeartHandshake,
      title: "Customer First",
      description:
        "We believe every customer deserves friendly and helpful service.",
    },
    {
      icon: BadgeCheck,
      title: "Everyday Value",
      description:
        "Explore products and essentials that bring value to your shopping.",
    },
  ];

  return (
    <section className="bg-[#F4F5ED] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="The Ashritha difference"
          title="More Than Just a Supermarket."
          description="We aim to make everyday shopping feel simple, welcoming and convenient for every family."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className="rounded-2xl border border-[#E5E9DF] bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#E8F1E6] text-[#14583F]">
                  <Icon size={27} />
                </div>

                <h3 className="text-lg font-extrabold text-[#192E25]">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#657268]">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Shopping experience section
function ExperienceSection() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

<div className="group relative min-h-[350px] overflow-hidden rounded-[2rem] bg-[#E8F1E6] sm:min-h-[430px]">

  <img
    src="https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=1200&q=85"
    alt="Modern supermarket grocery aisles"
    loading="lazy"
    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
  />

  <div className="absolute inset-0 bg-gradient-to-t from-[#192E25]/70 via-transparent to-transparent" />

  <div className="absolute bottom-0 left-0 p-8 text-white sm:p-10">
    <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FFBF38]">
      Welcome to Ashritha
    </p>

    <h3 className="text-2xl font-extrabold sm:text-3xl">
      Your Shopping Destination
    </h3>

    <p className="mt-2 text-sm text-white/90">
      Discover a better everyday experience.
    </p>
  </div>
</div>


        <div>
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#B63824]">
            A welcoming experience
          </p>

          <h2 className="text-3xl font-extrabold leading-tight text-[#192E25] sm:text-4xl">
            Making Everyday Shopping Something to Enjoy.
          </h2>

          <p className="mt-6 text-base leading-8 text-[#657268]">
            Shopping should be more than a routine. At Ashritha,
            we want every visit to be comfortable, convenient
            and enjoyable, with a selection designed around
            your everyday needs.
          </p>

          <div className="mt-8 space-y-5">
            <div className="flex items-start gap-4">
              <ShoppingBasket className="mt-1 shrink-0 text-[#14583F]" />
              <div>
                <h3 className="font-bold text-[#192E25]">
                  Everyday Essentials
                </h3>
                <p className="mt-1 text-sm text-[#657268]">
                  Find the essentials you need for your home.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Store className="mt-1 shrink-0 text-[#14583F]" />
              <div>
                <h3 className="font-bold text-[#192E25]">
                  A Neighbourhood Destination
                </h3>
                <p className="mt-1 text-sm text-[#657268]">
                  Discover a welcoming place for everyday shopping.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock3 className="mt-1 shrink-0 text-[#14583F]" />
              <div>
                <h3 className="font-bold text-[#192E25]">
                  Convenient Experience
                </h3>
                <p className="mt-1 text-sm text-[#657268]">
                  Explore a range of products in one destination.
                </p>
              </div>
            </div>
          </div>

          <Link
            href="/experience"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#14583F] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#0E4330]"
          >
            Discover Our Experience
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

// Store preview
function StorePreviewSection() {
  return (
    <section className="bg-[#FFFAEF] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-[2rem] bg-[#14583F] p-8 text-white sm:p-12 lg:grid-cols-2 lg:p-16">

        <div>
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#FFBF38]">
            Find us near you
          </p>

          <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">
            Your Neighbourhood Store Is Closer Than You Think.
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-8 text-white/75">
            Looking for your nearest Ashritha Supermarket?
            Explore our store information and plan your next visit.
          </p>

          <Link
            href="/stores"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#FFBF38] px-7 py-4 text-sm font-bold text-[#192E25] transition hover:bg-white"
          >
            Find Our Stores
            <MapPin size={18} />
          </Link>
        </div>

        {/* Informational sample store preview */}
        <div className="flex min-h-[250px] items-center justify-center rounded-2xl border border-white/20 bg-white/10 p-8">
          <div className="w-full">
            <p className="mb-4 text-center text-xs font-bold uppercase tracking-widest text-[#FFBF38]">
              Fictional sample stores
            </p>
            <div className="grid gap-3">
              {stores.map((store) => (
                <div
                  key={store.id}
                  className="rounded-xl bg-white/10 px-4 py-3"
                >
                  <p className="font-bold">{store.name}</p>
                  <p className="mt-1 text-sm text-white/70">{store.area}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Final CTA
function FinalCTA() {
  return (
    <section className="bg-white px-4 py-20 text-center sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-5 inline-flex rounded-full bg-[#FFF1D0] p-4 text-[#14583F]">
          <ShoppingBasket size={30} />
        </div>

        <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#B63824]">
          Your next visit starts here
        </p>

        <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#192E25] sm:text-5xl">
          Good Shopping. Great Everyday Living.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-[#657268]">
          Discover the Ashritha experience and explore everything
          waiting for you at your neighbourhood supermarket.
        </p>

        <Link
          href="/stores"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#14583F] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#0E4330]"
        >
          Plan Your Visit
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}

export default function HomeSections() {
  return (
    <>
      <HeroSection />
      <BenefitsStrip />
      <DepartmentSection />
      <WhyChooseSection />
      <ExperienceSection />
      <StorePreviewSection />
      <FinalCTA />
    </>
  );
}
