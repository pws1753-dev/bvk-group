"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * A swipeable carousel with previous/next controls. Slides start at the left
 * edge and the next one peeks in on the right, so it is clear there is more.
 * Native scroll-snap does the work, so touch, trackpad and keyboard scrolling
 * all behave as the browser's own.
 */
export default function ScrollCarousel({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [position, setPosition] = useState({ start: true, end: false, index: 0 });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const slide = el.firstElementChild as HTMLElement | null;
    const step = (slide?.offsetWidth ?? 0) + (parseFloat(getComputedStyle(el).columnGap) || 0);
    const start = el.scrollLeft <= 4;
    const end = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
    const index = start ? 0 : end ? el.children.length - 1 : Math.round(el.scrollLeft / Math.max(step, 1));
    setPosition((previous) => previous.start === start && previous.end === end && previous.index === index
      ? previous
      : { start, end, index });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const frame = requestAnimationFrame(update);
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const move = (direction: 1 | -1) => {
    const el = track.current;
    const slide = el?.querySelector<HTMLElement>("[data-slide]");
    if (!el || !slide) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: direction * (slide.offsetWidth + gap),
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const slides = Children.toArray(children);

  const button =
    "flex size-10 items-center justify-center rounded-full border border-hairline bg-surface text-brand-deep transition hover:border-brand hover:bg-brand hover:text-white disabled:opacity-35";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className="relative [--slide:86%] sm:[--slide:48%] lg:[--slide:32%]"
    >
      <div className="mb-2 flex items-center justify-end gap-2">
        <button
          type="button"
          aria-label="Previous product"
          onClick={() => move(-1)}
          disabled={position.start}
          className={button}
        >
          <ChevronLeft aria-hidden className="h-5 w-5" />
        </button>
        <span className="min-w-14 text-center tabular-nums text-grey">
          {Math.min(position.index + 1, slides.length)} / {slides.length}
        </span>
        <button
          type="button"
          aria-label="Next product"
          onClick={() => move(1)}
          disabled={position.end}
          className={button}
        >
          <ChevronRight aria-hidden className="h-5 w-5" />
        </button>
      </div>

      <ul
        ref={track}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6 pt-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, index) => (
          <li
            key={index}
            data-slide
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}`}
            className="w-[var(--slide)] shrink-0 snap-start"
          >
            {slide}
          </li>
        ))}
      </ul>
    </div>
  );
}
