import Image from "next/image";
import Link from "next/link";

import { defaultContent } from "@/data/hero-content";
import type { HeroProps } from "@/types/hero";

export default function Hero({ content }: HeroProps) {
  const hero = {
    ...defaultContent,
    ...content,
  };

  return (
    <section className="relative isolate mb-16 flex min-h-[650px] w-full items-center bg-stone-900 max-md:mb-28 max-sm:mb-60 max-sm:min-h-[570px]">

      {/* Background image */}
      <Image
        src={hero.image}
        alt={hero.imageAlt}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />

      {/* Image overlay */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/40 to-black/10"
        aria-hidden="true"
      />

      {/* Hero content */}
      <div className="mx-auto w-full max-w-7xl px-8 py-24 max-sm:px-5 max-sm:py-20">
        <div className="max-w-2xl text-white">

          <span className="mb-5 inline-block text-xs font-bold uppercase tracking-[3px] text-amber-300">
            {hero.eyebrow}
          </span>

          <h1
            id="hero-title"
            className="text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl"
          >
            {hero.title}
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-white/85 sm:text-lg">
            {hero.description}
          </p>

          <Link
            href={hero.buttonHref}
            className="mt-8 inline-flex min-h-13 items-center gap-4 rounded-md bg-amber-700 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {hero.buttonText}
            <span aria-hidden="true">→</span>
          </Link>

        </div>
      </div>

      {/* Reservation search bar */}
      <div className="absolute -bottom-11 left-1/2 z-10 w-[min(1120px,calc(100%-48px))] -translate-x-1/2 max-md:-bottom-20 max-sm:w-[calc(100%-32px)] max-sm:-bottom-[210px]">

        <form
          action="/reservations"
          method="GET"
          className="grid grid-cols-[1.15fr_1fr_1fr_0.9fr_64px] items-center gap-0 rounded-xl border border-stone-100 bg-white p-4 shadow-xl max-md:grid-cols-2 max-md:gap-y-5 max-md:p-5 max-sm:gap-x-2 max-sm:p-3"
        >

          {/* Location */}
          <div className="min-w-0 border-r border-stone-200 px-4 max-md:border-r-0 max-sm:px-2">
            <div className="mb-2 flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 fill-none stroke-stone-700 stroke-[1.6]" aria-hidden="true">
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              <label htmlFor="location" className="text-xs font-bold text-stone-800">
                Where
              </label>
            </div>

            <input
              id="location"
              type="text"
              name="location"
              placeholder="Choose location"
              autoComplete="address-level2"
              required
              className="w-full min-w-0 bg-transparent text-sm text-stone-600 outline-none placeholder:text-stone-400 focus-visible:ring-2 focus-visible:ring-amber-700"
            />
          </div>

          {/* Date */}
          <div className="min-w-0 border-r border-stone-200 px-4 max-md:border-r-0 max-sm:px-2">
            <div className="mb-2 flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 fill-none stroke-stone-700 stroke-[1.6]" aria-hidden="true">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M16 3v4M8 3v4M3 10h18" />
              </svg>
              <label htmlFor="reservation-date" className="text-xs font-bold text-stone-800">
                Date
              </label>
            </div>

            <input
              id="reservation-date"
              type="date"
              name="date"
              required
              className="w-full min-w-0 bg-transparent text-sm text-stone-600 outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
            />
          </div>

          {/* Time */}
          <div className="min-w-0 border-r border-stone-200 px-4 max-md:border-r-0 max-sm:px-2">
            <div className="mb-2 flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 fill-none stroke-stone-700 stroke-[1.6]" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              <label htmlFor="reservation-time" className="text-xs font-bold text-stone-800">
                Time
              </label>
            </div>

            <select
              id="reservation-time"
              name="time"
              defaultValue=""
              required
              className="w-full min-w-0 bg-transparent text-sm text-stone-600 outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
            >
              <option value="" disabled>Select time</option>
              <option value="12:00">12:00 PM</option>
              <option value="13:00">1:00 PM</option>
              <option value="14:00">2:00 PM</option>
              <option value="18:00">6:00 PM</option>
              <option value="19:00">7:00 PM</option>
              <option value="20:00">8:00 PM</option>
              <option value="21:00">9:00 PM</option>
            </select>
          </div>

          {/* Guests */}
          <div className="min-w-0 px-4 max-sm:px-2">
            <div className="mb-2 flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 fill-none stroke-stone-700 stroke-[1.6]" aria-hidden="true">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21v-2a8 8 0 0 1 16 0v2Z" />
              </svg>
              <label htmlFor="guests" className="text-xs font-bold text-stone-800">
                Guests
              </label>
            </div>

            <select
              id="guests"
              name="guests"
              defaultValue="2"
              required
              className="w-full min-w-0 bg-transparent text-sm text-stone-600 outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
            >
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
              <option value="5">5 Guests</option>
              <option value="6">6 Guests</option>
              <option value="7">7 Guests</option>
              <option value="8">8 Guests</option>
              <option value="9">9 Guests</option>
              <option value="10">10+ Guests</option>
            </select>
          </div>

          {/* Search button */}
          <button
            type="submit"
            aria-label="Find a table"
            className="flex h-12 w-12 items-center justify-center justify-self-center rounded-full bg-amber-700 text-white transition-colors hover:bg-amber-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-700 max-md:col-span-2 max-md:w-full max-md:rounded-md"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m16 16 5 5" />
            </svg>
            <span className="ml-2 hidden max-md:inline">Find a Table</span>
          </button>

        </form>
      </div>

    </section>
  );
}
