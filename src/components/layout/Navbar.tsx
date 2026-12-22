
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MapPin } from "lucide-react";
import { navigation } from "@/data/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window.matchMedia !== "function") {
      const closeMenuOnEscape = (event: KeyboardEvent) => {
        if (event.key === "Escape") setIsOpen(false);
      };
      window.addEventListener("keydown", closeMenuOnEscape);
      return () => window.removeEventListener("keydown", closeMenuOnEscape);
    }

    const desktopQuery = window.matchMedia("(min-width: 1280px)");
    const closeMenuAtDesktop = () => {
      if (desktopQuery.matches) setIsOpen(false);
    };
    const closeMenuOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    closeMenuAtDesktop();
    desktopQuery.addEventListener("change", closeMenuAtDesktop);
    window.addEventListener("keydown", closeMenuOnEscape);

    return () => {
      desktopQuery.removeEventListener("change", closeMenuAtDesktop);
      window.removeEventListener("keydown", closeMenuOnEscape);
    };
  }, []);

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
          className="hidden items-center gap-4 xl:flex"
        >
          {navigation.primary.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`relative py-2 text-sm font-bold transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14583F] ${
                isActive(item.href)
                  ? "text-[#14583F] after:scale-x-100 after:bg-[#14583F]"
                  : "text-[#192E25] after:scale-x-0 after:bg-[#B63824] hover:text-[#B63824] hover:after:scale-x-100"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <Link
          href="/contact"
          className="hidden items-center gap-2 rounded-full bg-[#FFBF38] px-5 py-3 text-sm font-bold text-[#192E25] transition hover:bg-[#F5AD20] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14583F] xl:flex"
        >
          <MapPin size={17} aria-hidden="true" />
          Visit Us
        </Link>

        {/* Mobile shortcuts */}
        <div className="flex items-center gap-1 xl:hidden">
          <Link
            href="/stores"
            aria-current={isActive("/stores") ? "page" : undefined}
            className={`rounded-lg px-3 py-3 text-sm font-bold transition-colors duration-200 ${
              isActive("/stores")
                ? "bg-[#14583F]/10 text-[#14583F]"
                : "text-[#14583F] hover:bg-[#F1EBDD]"
            }`}
          >
            Stores
          </Link>
          <button
            type="button"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((previous) => !previous)}
            className="min-h-11 min-w-11 rounded-lg p-2 text-[#14583F] hover:bg-[#F1EBDD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14583F]"
          >
          {isOpen ? (
            <X size={26} aria-hidden="true" />
          ) : (
            <Menu size={26} aria-hidden="true" />
          )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#E8E4D9] bg-[#FFFAEF] px-5 py-5 xl:hidden"
        >
          <div className="flex flex-col gap-1">
            {navigation.primary.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`rounded-lg px-4 py-3 text-sm font-bold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14583F] ${
                  isActive(item.href)
                    ? "bg-[#14583F]/10 text-[#14583F]"
                    : "text-[#192E25] hover:bg-[#F1EBDD]"
                }`}
              >
                {item.label}
              </Link>
            ))}

          </div>
        </nav>
      )}
    </header>
  );
}
