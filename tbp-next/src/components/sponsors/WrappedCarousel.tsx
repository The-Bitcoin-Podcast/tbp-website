"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { WrappedSlide } from "@/lib/spotify-wrapped";

/**
 * A swipeable carousel of Spotify Wrapped cards. Slides snap with CSS scroll-snap, so
 * swiping on a phone and scrolling a trackpad both work without any script; the
 * buttons, dots and arrow keys are layered on top. Every card sits on a fixed-shape
 * dark stage, so square and wide images line up and the page never jumps.
 */
export function WrappedCarousel({ slides, label }: { slides: WrappedSlide[]; label: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // Follow whichever slide is mostly in view, however it got there.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { root: track, threshold: 0.6 },
    );
    track.querySelectorAll<HTMLElement>("[data-index]").forEach((slide) => observer.observe(slide));
    return () => observer.disconnect();
  }, []);

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      const next = (index + slides.length) % slides.length;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollTo({ left: next * track.clientWidth, behavior: reduce ? "auto" : "smooth" });
      setActive(next);
    },
    [slides.length],
  );

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(active + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(active - 1);
    }
  }

  const arrow =
    "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-background text-lg transition-colors hover:bg-surface-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground";

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} onKeyDown={onKeyDown}>
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        tabIndex={0}
        aria-label={`${label}. Use the arrow keys to move between cards.`}
      >
        {slides.map((slide, index) => (
          <figure
            key={slide.src}
            data-index={index}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}: ${slide.stat}`}
            className="w-full shrink-0 snap-center snap-always"
          >
            <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-[#1d1b1b] sm:aspect-[16/9]">
              <img
                src={slide.src}
                alt={slide.alt}
                width={slide.width}
                height={slide.height}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                draggable={false}
                className="h-full w-full object-contain"
              />
            </div>
            <figcaption className="min-h-[7.25rem] px-1 pt-4 text-center sm:min-h-0">
              <span className="block font-display text-2xl font-extrabold sm:text-3xl">{slide.stat}</span>
              <span className="mt-1 block text-[15px] leading-relaxed text-muted">{slide.label}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between gap-4">
        <button type="button" className={arrow} onClick={() => goTo(active - 1)} aria-label="Previous card">
          <span aria-hidden="true">&larr;</span>
        </button>
        <ol className="flex items-center justify-center sm:gap-1" aria-label="Choose a card">
          {slides.map((slide, index) => (
            <li key={slide.src}>
              <button
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Card ${index + 1}: ${slide.stat}`}
                aria-current={index === active ? "true" : undefined}
                className="flex h-7 w-5 items-center justify-center sm:w-7 focus-visible:outline-2 focus-visible:outline-foreground"
              >
                <span
                  aria-hidden="true"
                  className={`block h-2 rounded-full sm:h-2.5 transition-all ${
                    index === active ? "w-4 bg-brand sm:w-6" : "w-2 bg-border hover:bg-muted sm:w-2.5"
                  }`}
                />
              </button>
            </li>
          ))}
        </ol>
        <button type="button" className={arrow} onClick={() => goTo(active + 1)} aria-label="Next card">
          <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        Card {active + 1} of {slides.length}: {slides[active].stat}, {slides[active].label}
      </p>
    </div>
  );
}
