"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, UtensilsCrossed } from "lucide-react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Our Menu", href: "/menu" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-stone-200 bg-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">

        {/* Restaurant Brand */}
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label="Restaurant home"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-700 text-white">
            <UtensilsCrossed size={22} />
          </div>

          <div>
            <span className="block text-xl font-bold tracking-tight text-stone-900">
              Savora
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-stone-500">
              Restaurant & Dining
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-9 md:flex"
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-stone-700 transition-colors hover:text-amber-700"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Reservation */}
        <div className="hidden md:block">
          <Link
            href="/reservations"
            className="inline-flex items-center justify-center rounded-md bg-amber-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-800"
          >
            Book a Table
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-stone-800 hover:bg-stone-100 md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMenuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-stone-200 bg-white px-5 py-6 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-5">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-base font-medium text-stone-700 transition-colors hover:text-amber-700"
              >
                {item.name}
              </Link>
            ))}

            <Link
              href="/reservations"
              onClick={() => setIsMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-md bg-amber-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-800"
            >
              Book a Table
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
