"use client";

import React from "react";
import { Navigation, Phone } from "lucide-react";
import { NilavilakkuDiya, OrnateCornerMandala } from "./OrnateKeralaFrame";

// Opens navigation straight to the Kannur Gardens listing on Google Maps
const VENUE_DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=Kannur+Gardens+Thazhe+Chovva+Kannur&destination_place_id=ChIJQxjCLiwjpDsRVmofMFqxnwo";

// The house has no Google listing of its own, and searching "Edathil House" finds a different
// house in Kodiyeri. Until the family's exact pin is pasted here, this opens the area only.
// With the exact pin, change the button text below to "Get Directions".
const RESIDENCE_MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Madathumbhagam+Vadakkumbad+Thalassery+Kerala+670105";

interface HeroSectionProps {
  /** hidden: before the film ends, sealed: letter rising, open: letter unfolded */
  letter: "hidden" | "sealed" | "open";
}

export default function HeroSection({ letter }: HeroSectionProps) {
  const stage = {
    hidden: "letter-hidden",
    sealed: "letter-rise",
    open: "letter-unfold",
  }[letter];

  return (
    <section className="relative pt-6 sm:pt-10 pb-16 px-4 text-center max-w-4xl mx-auto">
      <div className={`letter-stage ${stage}`}>
      {/* The two halves of the sealed letter, which swing open over the card */}
      <div className="letter-gate letter-gate-left" aria-hidden="true" />
      <div className="letter-gate letter-gate-right" aria-hidden="true" />
      <div className="letter-seal" aria-hidden="true">
        <span className="font-script text-2xl whitespace-nowrap">S &amp; H</span>
      </div>

      {/* Main Royal Wedding Card Inspired by Reference Image 2 */}
      <div className="relative rounded-3xl p-7 sm:p-10 md:p-12 bg-gradient-to-b from-[#6b0d13] via-[#52080c] to-[#380407] border-2 border-[#d4af37]/80 shadow-[0_22px_60px_rgba(0,0,0,0.8)] overflow-hidden">
        {/* 4 Image-2 Style Corner Mandalas */}
        <OrnateCornerMandala position="tl" />
        <OrnateCornerMandala position="tr" />
        <OrnateCornerMandala position="bl" />
        <OrnateCornerMandala position="br" />

        {/* Inner Gold Frame */}
        <div className="absolute inset-2 sm:inset-3 rounded-2xl border border-[#d4af37]/35 pointer-events-none" />

        {/* Auspicious Lamps & Traditional Arch Header */}
        <div className="flex items-center justify-center gap-4 sm:gap-6 mb-4">
          <NilavilakkuDiya className="hidden sm:inline-flex" />
          <div className="flex items-center gap-2">
            <span className="text-[#ffd778] text-base">✦</span>
            <span className="font-cinzel text-xs sm:text-sm text-[#ffd778] tracking-[0.3em] uppercase font-bold">
              Wedding Invitation
            </span>
            <span className="text-[#ffd778] text-base">✦</span>
          </div>
          <NilavilakkuDiya className="hidden sm:inline-flex" />
        </div>

        {/* Subtle Horizontal Divider */}
        <div className="flex items-center justify-center gap-2 max-w-xs mx-auto my-3">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#d4af37]/60" />
          <span className="text-[#ffd778] text-xs">❦</span>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#d4af37]/60" />
        </div>

        {/* Traditional Invitation Preamble (Reference Image 2) */}
        <p className="font-cormorant italic text-base sm:text-lg md:text-xl text-[#fdebd0] tracking-wide my-4 leading-relaxed max-w-lg mx-auto">
          request the honor of your presence<br />
          at the wedding of
        </p>

        {/* Royal Couple Names (Reference Image 2 styling) */}
        <div className="my-6 space-y-2">
          <h1 className="font-cinzel text-4xl sm:text-5xl md:text-6xl font-extrabold gold-gradient-text tracking-wide drop-shadow-[0_4px_16px_rgba(212,175,55,0.4)]">
            Shamith
          </h1>

          <div className="flex items-center justify-center gap-3 py-1">
            <div className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#ffd778]" />
            <span className="font-cormorant italic text-lg sm:text-xl text-[#fce8b3]">with</span>
            <div className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#ffd778]" />
          </div>

          <h2 className="font-cinzel text-4xl sm:text-5xl md:text-6xl font-extrabold gold-gradient-text tracking-wide drop-shadow-[0_4px_16px_rgba(212,175,55,0.4)]">
            Harishma
          </h2>
        </div>

        {/* Subtitle Line (Reference Image 2: "Son & Daughter of loving families") */}
        <p className="font-cinzel text-xs sm:text-sm text-[#ffd778] tracking-[0.2em] uppercase font-bold mt-4">
          Son &amp; Daughter of loving families
        </p>

        {/* Parent Lineage Brief */}
        <div className="font-cormorant italic text-sm sm:text-base text-[#f5ebd2] mt-2 space-y-0.5">
          <p>S/o. <strong className="text-[#ffd778]">Sri. Mohanan P</strong> &amp; <strong className="text-[#ffd778]">Smt. Sreeja N</strong></p>
          <p>D/o. <strong className="text-[#ffd778]">Sri. Harindran P</strong> &amp; <strong className="text-[#ffd778]">Smt. Nisha K (Late)</strong></p>
        </div>

        {/* Decorative Golden Knot */}
        <div className="flex items-center justify-center gap-3 max-w-xs mx-auto my-6">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#ffd778]" />
          <span className="text-[#ffd778] text-sm">🪔</span>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#ffd778]" />
        </div>

        {/* Date */}
        <div className="space-y-2">
          <p className="font-cinzel text-base sm:text-lg md:text-xl font-bold text-[#fff7d6] tracking-wide">
            Monday, 11th of January 2027
          </p>
          <p className="font-malayalam text-xs sm:text-sm text-[#f5ebd2]/90">
            1202 ധനു 26, തിങ്കളാഴ്ച
          </p>
        </div>

        {/* Where to go: each place with its own directions button */}
        <div className="relative z-10 mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 text-center">
          <div className="rounded-2xl bg-[#3f0609]/70 border border-[#d4af37]/50 px-4 py-5 flex flex-col items-center">
            <p className="font-cinzel text-xs text-[#ffd778] uppercase tracking-[0.2em] font-bold">Wedding</p>
            <p className="font-cinzel text-sm font-semibold text-[#fff7d6] mt-1">Muhurtham 11:00 &ndash; 11:30 AM</p>
            <p className="font-cinzel text-xl font-bold text-[#ffd778] mt-3">Kannur Gardens</p>
            <p className="font-cormorant text-base text-[#fdebd0] leading-snug mt-1 mb-4">
              Thazhe Chovva, Kannur
            </p>
            <a
              href={VENUE_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto w-full min-h-12 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#ffd778] via-[#fce8b3] to-[#d4af37] text-[#3b0508] text-sm font-cinzel font-bold tracking-wide shadow-lg"
            >
              <Navigation className="w-4 h-4 fill-current shrink-0" />
              <span>Get Directions</span>
            </a>
          </div>

          <div className="rounded-2xl bg-[#3f0609]/70 border border-[#d4af37]/50 px-4 py-5 flex flex-col items-center">
            <p className="font-cinzel text-xs text-[#ffd778] uppercase tracking-[0.2em] font-bold">Reception</p>
            <p className="font-cinzel text-sm font-semibold text-[#fff7d6] mt-1">5:00 &ndash; 9:00 PM</p>
            <p className="font-cinzel text-xl font-bold text-[#ffd778] mt-3">Edathil House</p>
            <p className="font-cormorant text-base text-[#fdebd0] leading-snug mt-1 mb-4">
              Madathumbhagam,<br />
              PO Vadakkumbad, Thalassery,<br />
              Kannur &ndash; 670105
            </p>
            <a
              href={RESIDENCE_MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto w-full min-h-12 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#ffd778] via-[#fce8b3] to-[#d4af37] text-[#3b0508] text-sm font-cinzel font-bold tracking-wide shadow-lg"
            >
              <Navigation className="w-4 h-4 fill-current shrink-0" />
              <span>View Area on Map</span>
            </a>
            <a
              href="tel:+918867108548"
              className="mt-2 min-h-11 inline-flex items-center justify-center gap-2 text-sm font-semibold text-[#ffd778]"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>88671 08548</span>
            </a>
          </div>
        </div>
      </div>

      </div>
    </section>
  );
}
