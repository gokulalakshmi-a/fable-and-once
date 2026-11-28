"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";

export type CarouselPosition = "active" | "prev" | "next" | "far";

/** Where does `index` sit relative to the active item in a looping list? */
export function getCarouselPosition(
  index: number,
  active: number,
  total: number,
): CarouselPosition {
  const diff = (index - active + total) % total;

  if (diff === 0) return "active";
  if (diff === 1) return "next";
  if (diff === total - 1) return "prev";
  return "far";
}

type Options = {
  total: number;
  swipeThreshold?: number;
  /** Called whenever the active item changes (e.g. to collapse a panel). */
  onChange?: () => void;
};

/**
 * Looping carousel state: arrows, dots, ArrowLeft/ArrowRight keys and
 * pointer swipe. Spread `stageProps` on the element that holds the slides.
 */
export function useCarousel({ total, swipeThreshold = 50, onChange }: Options) {
  const [active, setActive] = useState(0);
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);

  const goTo = (index: number) => {
    setActive((index + total) % total);
    onChange?.();
  };
  const next = () => goTo(active + 1);
  const prev = () => goTo(active - 1);

  /** Use for slide clicks: ignores the click a swipe fires on release. */
  const selectItem = (index: number) => {
    if (swiped.current) {
      swiped.current = false;
      return;
    }
    goTo(index);
  };

  const stageProps = {
    onKeyDown(event: KeyboardEvent<HTMLElement>) {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        next();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        prev();
      }
    },
    onPointerDown(event: PointerEvent<HTMLElement>) {
      startX.current = event.clientX;
      swiped.current = false;
    },
    onPointerUp(event: PointerEvent<HTMLElement>) {
      if (startX.current === null) return;

      const delta = event.clientX - startX.current;
      startX.current = null;

      if (Math.abs(delta) < swipeThreshold) return;

      swiped.current = true;
      if (delta < 0) next();
      else prev();
    },
    onPointerCancel() {
      startX.current = null;
    },
  };

  return { active, goTo, next, prev, selectItem, stageProps };
}
