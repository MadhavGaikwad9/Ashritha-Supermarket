
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MapPin, Phone } from "lucide-react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Departments", href: "/departments" },
  { name: "Experience", href: "/experience" },
  { name: "Our Stores", href: "/stores" },
  { name: "About Us", href: "/about" },
  { name: "Offers", href: "/offers" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#E8E4D9] bg-[#FFFAEF]/95 backdrop-blur-md">

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Brand */}
        <Link
          href="/"
          aria-label="Ashritha Supermarket - Home"
          onClick={() => setIsOpen(false)}
          className="flex items-center gap-2"
        >
          <div
            aria-hidden="true"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#14583F] text-xl font-extrabold text-white"
          >
            A
          </div>

          <div>
            <span className="block text-xl font-extrabold tracking-tight text-[#14583F]">
              ASHRITHA
            </span>
            <span className="block text-[10px] font-bold tracking-[0.25em] text-[#192E25]">
              SUPERMARKET
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14583F] ${
                isActive(item.href)
                  ? "text-[#14583F]"
                  : "text-[#192E25] hover:text-[#B63824]"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <Link
          href="/contact"
          className="hidden items-center gap-2 rounded-full bg-[#FFBF38] px-5 py-3 text-sm font-bold text-[#192E25] transition hover:bg-[#F5AD20] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14583F] lg:flex"
        >
          <MapPin size={17} aria-hidden="true" />
          Visit Us
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((previous) => !previous)}
          className="rounded-lg p-2 text-[#14583F] hover:bg-[#F1EBDD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14583F] lg:hidden"
        >
          {isOpen ? (
            <X size={26} aria-hidden="true" />
          ) : (
            <Menu size={26} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#E8E4D9] bg-[#FFFAEF] px-5 py-5 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`rounded-lg px-4 py-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14583F] ${
                  isActive(item.href)
                    ? "bg-[#14583F]/10 text-[#14583F]"
                    : "text-[#192E25] hover:bg-[#F1EBDD]"
                }`}
              >
                {item.name}
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#FFBF38] px-5 py-3 font-bold text-[#192E25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14583F]"
            >
              <Phone size={17} aria-hidden="true" />
              Contact Us
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
