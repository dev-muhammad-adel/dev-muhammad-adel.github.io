"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";

type Props = { label: string; captions: string[]; children: React.ReactNode };

/**
 * A light carousel: one screenshot at a time, swipe on touch screens (native scroll-snap),
 * arrows, dots and the arrow keys on desktop. No library.
 */
export function Swiper({ label, captions, children }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const slides = Children.toArray(children);
  const count = slides.length;
  const [index, setIndex] = useState(0);

  const go = useCallback(
    (i: number) => {
      const el = track.current;
      if (!el) return;
      const next = Math.max(0, Math.min(count - 1, i));
      el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
    },
    [count],
  );

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setIndex(Math.round(el.scrollLeft / el.clientWidth)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
  };

  return (
    <div className="swiper" role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="sw-stage">
        <div className="sw-track" ref={track} tabIndex={0} onKeyDown={onKey} aria-live="polite">
          {slides.map((s, i) => (
            <div
              key={i}
              className="sw-slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={i !== index}
            >
              {s}
            </div>
          ))}
        </div>
        {count > 1 && (
          <>
            <button type="button" className="sw-arrow sw-prev" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous screenshot">
              <svg viewBox="0 0 24 24" aria-hidden><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <button type="button" className="sw-arrow sw-next" onClick={() => go(index + 1)} disabled={index === count - 1} aria-label="Next screenshot">
              <svg viewBox="0 0 24 24" aria-hidden><path d="M9 5l7 7-7 7" /></svg>
            </button>
          </>
        )}
      </div>
      <div className="sw-bar">
        <p className="sw-caption">{captions[index]}</p>
        {count > 1 && (
          <div className="sw-nav">
            <div className="sw-dots">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={i === index ? "on" : ""}
                  onClick={() => go(i)}
                  aria-label={`Show screenshot ${i + 1}: ${captions[i]}`}
                  aria-current={i === index}
                />
              ))}
            </div>
            <span className="sw-count">{index + 1} / {count}</span>
          </div>
        )}
      </div>
    </div>
  );
}
