"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

// Photo slider for the listing detail page. Every photo is one swipe, arrow
// click, or thumbnail tap away, with a running "3 / 14" count so it's obvious
// there is more to see. "View all photos" opens a full-screen viewer that shows
// each photo uncropped. Scrolling is native scroll-snap, so touch swipe and
// trackpads work without a carousel library.

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d={dir === "left" ? "M15 18l-6-6 6-6" : "M9 6l6 6-6 6"}
      />
    </svg>
  );
}

function useSnapTrack(count: number, onIndex: (i: number) => void) {
  const ref = useRef<HTMLDivElement>(null);

  const onScroll = useCallback(() => {
    const el = ref.current;
    if (!el || el.clientWidth === 0) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    onIndex(Math.max(0, Math.min(count - 1, i)));
  }, [count, onIndex]);

  const scrollTo = useCallback((i: number, behavior?: ScrollBehavior) => {
    const el = ref.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: behavior ?? scrollBehavior() });
  }, []);

  return { ref, onScroll, scrollTo };
}

const arrowClass =
  "absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full shadow-md transition disabled:pointer-events-none disabled:opacity-0";

export function ListingGallery({
  photos,
  title,
}: {
  photos: string[];
  title: string;
}) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const {
    ref: mainRef,
    onScroll: onMainScroll,
    scrollTo: scrollMain,
  } = useSnapTrack(photos.length, setIndex);
  const {
    ref: fullRef,
    onScroll: onFullScroll,
    scrollTo: scrollFull,
  } = useSnapTrack(photos.length, setIndex);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const count = photos.length;

  const goTo = (i: number) => {
    const next = Math.max(0, Math.min(count - 1, i));
    setIndex(next);
    scrollMain(next);
    if (open) scrollFull(next);
  };

  // Keep the active thumbnail in view without moving the page.
  useEffect(() => {
    const strip = thumbsRef.current;
    const thumb = strip?.children[index] as HTMLElement | undefined;
    if (!strip || !thumb) return;
    const left = thumb.offsetLeft - (strip.clientWidth - thumb.clientWidth) / 2;
    strip.scrollTo({ left, behavior: scrollBehavior() });
  }, [index]);

  // Open the viewer on the current photo; on close, land the slider there too.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
      document.documentElement.style.overflow = "hidden";
      scrollFull(index, "auto");
    } else {
      if (dialog.open) dialog.close();
      document.documentElement.style.overflow = "";
      scrollMain(index, "auto");
    }
    // index is read once when the viewer opens or closes, not tracked.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(
    () => () => {
      document.documentElement.style.overflow = "";
    },
    [],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(index - 1);
    }
  };

  const counter = (
    <span className="tabular-nums">
      {index + 1} / {count}
    </span>
  );

  return (
    <div className="mt-6">
      <div className="relative overflow-hidden rounded-2xl bg-line">
        <div
          ref={mainRef}
          onScroll={onMainScroll}
          onKeyDown={onKeyDown}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label={`${title} — photos`}
          className="flex aspect-[4/3] snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass sm:aspect-[3/2] lg:aspect-auto lg:h-[min(58vh,600px)] [&::-webkit-scrollbar]:hidden"
        >
          {photos.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setOpen(true)}
              aria-label={`Open photo ${i + 1} of ${count} full screen`}
              className="relative h-full w-full shrink-0 snap-center cursor-zoom-in"
            >
              <Image
                src={src}
                alt={i === 0 ? title : `${title} — photo ${i + 1}`}
                fill
                preload={i === 0}
                // Neighbours load ahead so the next swipe never lands on a blank slide.
                loading={i !== 0 && Math.abs(i - index) <= 1 ? "eager" : undefined}
                sizes="(max-width: 1152px) 100vw, 1104px"
                className="object-cover"
              />
            </button>
          ))}
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              disabled={index === 0}
              aria-label="Previous photo"
              className={`${arrowClass} left-3 bg-white/90 text-ink hover:bg-white`}
            >
              <Chevron dir="left" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              disabled={index === count - 1}
              aria-label="Next photo"
              className={`${arrowClass} right-3 bg-white/90 text-ink hover:bg-white`}
            >
              <Chevron dir="right" />
            </button>
          </>
        )}

        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-3">
          <span
            aria-live="polite"
            className="rounded-full bg-ink/75 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm"
          >
            {counter}
          </span>
          {count > 1 && (
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-ink shadow-md transition hover:bg-white"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
              View all {count} photos
            </button>
          )}
        </div>
      </div>

      {count > 1 && (
        <div
          ref={thumbsRef}
          className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]"
        >
          {photos.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === index}
              className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg transition sm:h-20 sm:w-28 ${
                i === index
                  ? "ring-2 ring-brass ring-offset-2 ring-offset-paper"
                  : "opacity-60 hover:opacity-100"
              }`}
            >
              <Image src={src} alt="" fill sizes="112px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onKeyDown={onKeyDown}
        aria-label={`${title} — all photos`}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink p-0 text-white backdrop:bg-ink"
      >
        {open && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-4 py-3 sm:px-6">
              <span className="text-sm font-medium text-white/80">{counter}</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                autoFocus
                className="inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium text-white/90 hover:bg-white/10"
              >
                Close
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <div className="relative min-h-0 flex-1">
              <div
                ref={fullRef}
                onScroll={onFullScroll}
                className="flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {photos.map((src, i) => (
                  <div key={src} className="relative h-full w-full shrink-0 snap-center">
                    <Image
                      src={src}
                      alt={`${title} — photo ${i + 1}`}
                      fill
                      sizes="100vw"
                      className="object-contain"
                    />
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                disabled={index === 0}
                aria-label="Previous photo"
                className={`${arrowClass} left-3 bg-white/15 text-white hover:bg-white/25 sm:left-6`}
              >
                <Chevron dir="left" />
              </button>
              <button
                type="button"
                onClick={() => goTo(index + 1)}
                disabled={index === count - 1}
                aria-label="Next photo"
                className={`${arrowClass} right-3 bg-white/15 text-white hover:bg-white/25 sm:right-6`}
              >
                <Chevron dir="right" />
              </button>
            </div>
            <div className="h-6 shrink-0" />
          </div>
        )}
      </dialog>
    </div>
  );
}
