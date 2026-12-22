"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import confetti from "canvas-confetti";
import FilmIntro, { type IntroPhase } from "@/components/FilmIntro";
import HeroSection from "@/components/HeroSection";
import CoupleStoryCard from "@/components/CoupleStoryCard";
import EventsSection from "@/components/EventsSection";
import CalendarCard from "@/components/CalendarCard";
import CountdownTimer from "@/components/CountdownTimer";
import VenueSection from "@/components/VenueSection";
import FamilySection from "@/components/FamilySection";
import FooterSection from "@/components/FooterSection";
import MusicPlayer from "@/components/MusicPlayer";
import DeveloperCreditWidget from "@/components/DeveloperCreditWidget";
import FloralPetals from "@/components/FloralPetals";

export default function WeddingPage() {
  const [phase, setPhase] = useState<IntroPhase>("title");
  const isOpen = phase === "open";
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Play Pesamale soundtrack continuously throughout the whole experience
  const startAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.55;
    if (audio.paused) {
      audio.play().catch(() => {
        // Handled upon first user interaction
      });
    }
  }, []);

  const handleBegin = useCallback(() => {
    startAudio();
    setPhase("film");
  }, [startAudio]);

  // The film's last frame melts into gold and the sealed letter rises over it
  const handleFilmEnd = useCallback(() => {
    window.scrollTo(0, 0);
    setPhase("letter");
  }, []);

  // The letter rests for a moment, then the seal breaks and it unfolds into the invitation
  useEffect(() => {
    if (phase !== "letter") return;
    const timer = setTimeout(() => {
      setPhase("open");
      confetti({
        particleCount: 70,
        spread: 100,
        startVelocity: 32,
        origin: { x: 0.5, y: 0.45 },
        colors: ["#ffd778", "#fce8b3", "#d4af37", "#ea580c", "#ffffff"],
        gravity: 0.7,
        disableForReducedMotion: true,
      });
    }, 2700);
    return () => clearTimeout(timer);
  }, [phase]);

  // Auto-scroll through invitation: starts only once the letter is open
  useEffect(() => {
    if (!isOpen) return;

    let animationFrameId: number;
    let isInteracting = false;
    let resumeTimeout: NodeJS.Timeout | null = null;
    let currentY = 0;
    let lastAutoScrollY = -1;
    let lastTime = performance.now();
    const pixelsPerSecond = 34; // Buttery, gentle reading pace

    const pauseScrolling = () => {
      isInteracting = true;
      if (resumeTimeout) clearTimeout(resumeTimeout);
    };

    const resumeScrollingWithDelay = (delayMs = 1500) => {
      if (resumeTimeout) clearTimeout(resumeTimeout);
      resumeTimeout = setTimeout(() => {
        isInteracting = false;
        currentY = window.scrollY;
      }, delayMs);
    };

    const handlePointerDown = () => pauseScrolling();
    const handlePointerUp = () => resumeScrollingWithDelay(1500);
    const handleWheel = () => {
      pauseScrolling();
      resumeScrollingWithDelay(1500);
    };

    const handleScroll = () => {
      if (Math.abs(window.scrollY - lastAutoScrollY) < 3) {
        return;
      }
      pauseScrolling();
      currentY = window.scrollY;
      resumeScrollingWithDelay(1500);
    };

    const cleanupListeners = () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      window.removeEventListener("touchstart", handlePointerDown);
      window.removeEventListener("touchend", handlePointerUp);
      window.removeEventListener("touchcancel", handlePointerUp);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("scroll", handleScroll);
    };

    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    window.addEventListener("pointercancel", handlePointerUp, { passive: true });
    window.addEventListener("touchstart", handlePointerDown, { passive: true });
    window.addEventListener("touchend", handlePointerUp, { passive: true });
    window.addEventListener("touchcancel", handlePointerUp, { passive: true });
    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Leave time to read the opened letter before the gentle reading glide begins
    const startTimer = setTimeout(() => {
      currentY = window.scrollY;

      const step = (now: number) => {
        const deltaSeconds = (now - lastTime) / 1000;
        lastTime = now;

        const maxScroll = Math.max(
          document.documentElement.scrollHeight - window.innerHeight,
          0
        );

        if (!isInteracting && maxScroll > 0) {
          currentY += pixelsPerSecond * Math.min(deltaSeconds, 0.1);

          if (currentY >= maxScroll) {
            window.scrollTo({ top: maxScroll, behavior: "auto" });
            cleanupListeners();
            return;
          }

          lastAutoScrollY = currentY;
          window.scrollTo({ top: currentY, behavior: "auto" });
        }

        animationFrameId = requestAnimationFrame(step);
      };

      lastTime = performance.now();
      animationFrameId = requestAnimationFrame(step);
    }, 6500);

    return () => {
      clearTimeout(startTimer);
      if (resumeTimeout) clearTimeout(resumeTimeout);
      cancelAnimationFrame(animationFrameId);
      cleanupListeners();
    };
  }, [isOpen]);

  return (
    <main
      className={`relative min-h-screen bg-[#3b0508] text-[#fdf5e6] selection:bg-[#ffd778] selection:text-[#3b0508] ${
        isOpen ? "overflow-x-hidden" : "overflow-hidden h-dvh"
      }`}
    >
      {/* Pesamale Soundtrack Playing Seamlessly Throughout */}
      <audio ref={audioRef} src="/pesamale.mp3" loop preload="none" />

      {/* Falling Jasmine, Marigold & Rose Petals */}
      <FloralPetals />

      {/* Floating Developer Credit Widget (kept off the film) */}
      {isOpen && <DeveloperCreditWidget />}

      {/* Floating Music Player (Pesamale) with Clean Single-Icon Toggle */}
      {phase !== "title" && <MusicPlayer audioRef={audioRef} />}

      {/* SECTION 1: opening card and animated film */}
      <FilmIntro phase={phase} onBegin={handleBegin} onFilmEnd={handleFilmEnd} />

      {/* SECTION 2: the letter, which opens in the same place the film was playing */}
      <div id="wedding-details" className="relative z-10">
        <HeroSection letter={isOpen ? "open" : phase === "letter" ? "sealed" : "hidden"} />

        <div
          className={`transition-opacity duration-1000 ${
            isOpen ? "opacity-100 delay-700" : "opacity-0 pointer-events-none"
          }`}
        >
        {/* Couple Photograph & Monogram */}
        <CoupleStoryCard />

        {/* Ceremonies & Reception Details */}
        <EventsSection />

        {/* Live Countdown Timer */}
        <CountdownTimer />

        {/* Save the Date & Calendar Card */}
        <CalendarCard />

        {/* Venue Location & Navigation */}
        <VenueSection />

        {/* Family Lineage & Hosts */}
        <FamilySection />

        {/* Footer & WhatsApp Share */}
        <FooterSection />
        </div>
      </div>
    </main>
  );
}
