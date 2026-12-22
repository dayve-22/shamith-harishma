"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { SkipForward } from "lucide-react";

/**
 * title  – first frame of the video with the title on it, waits for one tap
 *          (the tap also lets the browser play music)
 * film   – the temple door video plays; the title fades before the doors open
 * letter – the last frame stays behind while the sealed letter rises
 * open   – the letter is open and the page can be scrolled
 */
export type IntroPhase = "title" | "film" | "letter" | "open";

interface FilmIntroProps {
  phase: IntroPhase;
  onBegin: () => void;
  onFilmEnd: () => void;
}

// Tried in this order: the browser moves to the next one if a file is missing.
const FILM_SOURCES = [
  "/temple-door-film.mp4",
  "/hf_20261124_120735_055d76de-bc10-4c18-b528-daebdc91017c.mp4",
];
const POSTER_SRC = "/temple-door-poster.jpg";

// The title leaves just before the doors start to open (seconds of the video)
const TITLE_UNTIL = 2.4;

export default function FilmIntro({ phase, onBegin, onFilmEnd }: FilmIntroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const endedRef = useRef(false);
  const [titleOn, setTitleOn] = useState(true);
  const [gone, setGone] = useState(false);

  const finish = useCallback(() => {
    if (endedRef.current) return;
    endedRef.current = true;
    videoRef.current?.pause();
    setTitleOn(false);
    onFilmEnd();
  }, [onFilmEnd]);

  const begin = () => {
    onBegin();
    const video = videoRef.current;
    if (!video) return finish();
    video.currentTime = 0;
    video.play().catch(finish);
  };

  // A video that cannot load must never keep a guest away from the invitation
  useEffect(() => {
    if (phase !== "film") return;
    const guard = setTimeout(() => {
      if ((videoRef.current?.currentTime ?? 0) < 0.1) finish();
    }, 15000);
    return () => clearTimeout(guard);
  }, [phase, finish]);

  // Once the letter is open the video layer fades, then stops being painted
  useEffect(() => {
    if (phase !== "open") return;
    const t = setTimeout(() => setGone(true), 1600);
    return () => clearTimeout(t);
  }, [phase]);

  const handleTimeUpdate = () => {
    if ((videoRef.current?.currentTime ?? 0) >= TITLE_UNTIL) setTitleOn(false);
  };

  if (gone) return null;

  const waiting = phase === "title";
  const playing = phase === "film";
  const behind = phase === "letter" || phase === "open";

  return (
    <div
      className={`fixed inset-0 overflow-hidden bg-[#150103] select-none transition-opacity duration-[1500ms] ${
        behind ? "z-0 pointer-events-none" : "z-50"
      } ${phase === "open" ? "opacity-0" : "opacity-100"}`}
    >
      {/* Soft backdrop beside the video on wide screens */}
      <div
        className="hidden md:block absolute -inset-10 bg-cover bg-center blur-2xl opacity-45"
        style={{ backgroundImage: `url(${POSTER_SRC})` }}
      />

      {/* 9:16 frame: full screen on phones, centred column on wide screens */}
      <div
        className={`relative mx-auto h-full w-full md:max-w-[calc(100vh*9/16)] overflow-hidden bg-black film-frame ${
          behind ? "film-frame-behind" : ""
        }`}
      >
        <video
          ref={videoRef}
          playsInline
          muted
          preload="auto"
          poster={POSTER_SRC}
          onTimeUpdate={handleTimeUpdate}
          onEnded={finish}
          className="h-full w-full object-cover"
        >
          {FILM_SOURCES.map((src) => (
            <source key={src} src={src} type="video/mp4" />
          ))}
        </video>

        {/* Cinema bars slide in when the video starts */}
        <div className={`film-bar top-0 ${playing ? "film-bar-on" : ""}`} />
        <div className={`film-bar bottom-0 ${playing ? "film-bar-on" : ""}`} />

        {/* Movie title, written on the video itself */}
        <div className={`film-title ${titleOn ? "film-title-on" : ""}`}>
          {/* Title artwork, drawn from the open Uroob typeface */}
          <h1 className="w-[84%] max-w-[24rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/kalyanam-title-v2.svg"
              alt="ഷമിത്തിന്റെയും ഹരിഷ്മയുടെയും കല്യാണം"
              width={974}
              height={660}
              className="film-lettering w-full h-auto"
            />
          </h1>

          {/* "Keri baa": come on in, the way Kannur says it */}
          <button
            type="button"
            onClick={begin}
            disabled={!waiting}
            aria-label="കേറി ബാ... (tap to begin)"
            className={`keri-baa mt-7 inline-flex items-center rounded-full px-7 py-3.5 text-[#8a0f12] cursor-pointer transition-opacity duration-500 ${
              waiting ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/keri-baa-v2.svg" alt="" width={985} height={148} className="h-6 sm:h-7 w-auto" />
          </button>
        </div>

        {/* Golden light that carries the video into the letter */}
        <div className={`film-glow ${behind ? "film-glow-on" : ""}`} />

        {playing && (
          <button
            type="button"
            onClick={finish}
            className="absolute z-20 right-4 top-[calc(7vh+0.75rem)] inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-black/45 text-[#fdf5e6] text-xs font-semibold cursor-pointer"
          >
            <span>Skip</span>
            <SkipForward className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
