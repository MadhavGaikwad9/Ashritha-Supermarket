
import Link from "next/link";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Departments", href: "/departments" },
  { label: "Experience", href: "/experience" },
  { label: "Our Stores", href: "/stores" },
  { label: "About Us", href: "/about" },
  { label: "Offers", href: "/offers" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
];

export default function Footer() {
  return (
    <footer
      className="bg-[#192E25] text-[#FFFAEF]"
      aria-label="Website footer"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">

        {/* Brand information */}
        <div>
          <Link
            href="/"
            aria-label="Ashritha Supermarket - Home"
            className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFBF38]"
          >
            <h2 className="text-2xl font-extrabold tracking-wide">
              ASHRITHA
            </h2>

            <p className="mt-1 text-xs font-bold tracking-[0.3em] text-[#FFBF38]">
              SUPERMARKET
            </p>
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-7 text-white/70">
            Your trusted neighbourhood supermarket, bringing
            freshness, quality and everyday essentials closer
            to your family.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="mb-5 text-lg font-bold">
            Quick Links
          </h3>

          <nav aria-label="Footer navigation">
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition hover:text-[#FFBF38] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFBF38]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 text-lg font-bold">
            Get in Touch
          </h3>

          <ul className="space-y-5 text-sm text-white/70">

            <li className="flex items-start gap-3">
              <MapPin
                size={19}
                aria-hidden="true"
                className="shrink-0 text-[#FFBF38]"
              />

              <span>
                Visit our stores for your everyday essentials.
              </span>
            </li>

            <li className="flex items-center gap-3">
              <Phone
                size={19}
                aria-hidden="true"
                className="shrink-0 text-[#FFBF38]"
              />

              <Link
                href="/contact"
                className="hover:text-[#FFBF38] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFBF38]"
              >
                Contact our team
              </Link>
            </li>

            <li className="flex items-center gap-3">
              <Mail
                size={19}
                aria-hidden="true"
                className="shrink-0 text-[#FFBF38]"
              />

              <Link
                href="/contact"
                className="hover:text-[#FFBF38] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFBF38]"
              >
                Send an enquiry
              </Link>
            </li>

          </ul>
        </div>

        {/* CTA */}
        <div>
          <h3 className="mb-5 text-lg font-bold">
            Discover Ashritha
          </h3>

          <p className="mb-5 text-sm leading-7 text-white/70">
            Explore our departments and discover what makes
            shopping with us special.
          </p>

          <Link
            href="/departments"
            className="inline-flex items-center gap-2 rounded-full bg-[#FFBF38] px-5 py-3 text-sm font-bold text-[#192E25] transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFBF38]"
          >
            Explore More

            <ArrowUpRight
              size={17}
              aria-hidden="true"
            />
          </Link>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs text-white/60 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">

          <p>
            © Ashritha Supermarket.
            All rights reserved.
          </p>

          <p>
            Freshness in every visit.
          </p>

        </div>
      </div>
    </footer>
  );
}
