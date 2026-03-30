"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";

export interface ImageSwiperProps {
  images?: string;
  items?: React.ReactNode[];
  cardWidth?: number | string;
  cardHeight?: number | string;
  className?: string;
}

export function ImageSwiper({
  images,
  items,
  cardWidth = 256,
  cardHeight = 352,
  className = "",
}: ImageSwiperProps) {
  const cardStackRef = useRef<HTMLDivElement>(null);
  const isSwiping = useRef(false);
  const startX = useRef(0);
  const currentX = useRef(0);
  const animationFrameId = useRef<number | null>(null);

  const imageList = useMemo(
    () => (images ? images.split(",").map((img) => img.trim()).filter(Boolean) : []),
    [images],
  );

  const cardList = useMemo(() => (items && items.length > 0 ? items : []), [items]);
  const mode: "cards" | "images" = cardList.length > 0 ? "cards" : "images";
  const length = mode === "cards" ? cardList.length : imageList.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const cardOrder = useMemo(() => {
    if (length <= 0) return [];
    const start = ((activeIndex % length) + length) % length;
    return Array.from({ length }, (_, i) => (start + i) % length);
  }, [activeIndex, length]);

  const getDurationFromCSS = useCallback((variableName: string, element?: HTMLElement | null) => {
    const targetElement = element || document.documentElement;
    const value = getComputedStyle(targetElement).getPropertyValue(variableName).trim();
    if (!value) return 0;
    if (value.endsWith("ms")) return parseFloat(value);
    if (value.endsWith("s")) return parseFloat(value) * 1000;
    return parseFloat(value) || 0;
  }, []);

  const getCards = useCallback((): HTMLElement[] => {
    if (!cardStackRef.current) return [];
    return [...cardStackRef.current.querySelectorAll(".swiper-card")] as HTMLElement[];
  }, []);

  const getActiveCard = useCallback((): HTMLElement | null => {
    const cards = getCards();
    return cards[0] || null;
  }, [getCards]);

  const updatePositions = useCallback(() => {
    const cards = getCards();
    cards.forEach((card, i) => {
      card.style.setProperty("--i", (i + 1).toString());
      card.style.setProperty("--swipe-x", "0px");
      card.style.setProperty("--swipe-rotate", "0deg");
      card.style.opacity = "1";
    });
  }, [getCards]);

  const applySwipeStyles = useCallback(
    (deltaX: number) => {
      const card = getActiveCard();
      if (!card) return;
      card.style.setProperty("--swipe-x", `${deltaX}px`);
      card.style.setProperty("--swipe-rotate", `${deltaX * 0.2}deg`);
      card.style.opacity = (1 - Math.min(Math.abs(deltaX) / 100, 1) * 0.75).toString();
    },
    [getActiveCard],
  );

  const handleStart = useCallback(
    (clientX: number) => {
      if (isSwiping.current) return;
      isSwiping.current = true;
      startX.current = clientX;
      currentX.current = clientX;
      const card = getActiveCard();
      if (card) card.style.transition = "none";
    },
    [getActiveCard],
  );

  const handleEnd = useCallback(() => {
    if (!isSwiping.current) return;
    if (animationFrameId.current) {
      cancelAnimationFrame(animationFrameId.current);
      animationFrameId.current = null;
    }

    const deltaX = currentX.current - startX.current;
    const threshold = 50;
    const duration = getDurationFromCSS("--card-swap-duration", cardStackRef.current);
    const card = getActiveCard();

    if (card) {
      card.style.transition = `transform ${duration}ms ease, opacity ${duration}ms ease`;

      if (Math.abs(deltaX) > threshold) {
        const direction = Math.sign(deltaX);
        card.style.setProperty("--swipe-x", `${direction * 300}px`);
        card.style.setProperty("--swipe-rotate", `${direction * 20}deg`);

        window.setTimeout(() => {
          if (getActiveCard() === card) {
            card.style.setProperty("--swipe-rotate", `${-direction * 20}deg`);
          }
        }, duration * 0.5);

        window.setTimeout(() => {
          setActiveIndex((prev) => prev + 1);
        }, duration);
      } else {
        applySwipeStyles(0);
      }
    }

    isSwiping.current = false;
    startX.current = 0;
    currentX.current = 0;
  }, [applySwipeStyles, getActiveCard, getDurationFromCSS]);

  const handleMove = useCallback(
    (clientX: number) => {
      if (!isSwiping.current) return;
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
      animationFrameId.current = requestAnimationFrame(() => {
        currentX.current = clientX;
        const deltaX = currentX.current - startX.current;
        applySwipeStyles(deltaX);
        if (Math.abs(deltaX) > 50) handleEnd();
      });
    },
    [applySwipeStyles, handleEnd],
  );

  useEffect(() => {
    const el = cardStackRef.current;
    if (!el) return;

    const onPointerDown = (e: PointerEvent) => handleStart(e.clientX);
    const onPointerMove = (e: PointerEvent) => handleMove(e.clientX);
    const onPointerUp = () => handleEnd();
    const onPointerCancel = () => handleEnd();

    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", onPointerUp);
    el.addEventListener("pointercancel", onPointerCancel);
    el.addEventListener("pointerleave", onPointerUp);

    return () => {
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", onPointerUp);
      el.removeEventListener("pointercancel", onPointerCancel);
      el.removeEventListener("pointerleave", onPointerUp);
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    };
  }, [handleEnd, handleMove, handleStart]);

  useEffect(() => {
    updatePositions();
  }, [cardOrder, updatePositions]);

  if (length === 0) return null;

  const w = typeof cardWidth === "number" ? `${cardWidth}px` : cardWidth;
  const h = typeof cardHeight === "number" ? `${cardHeight}px` : cardHeight;
  const containerWidth =
    typeof cardWidth === "number" ? `${cardWidth + 32}px` : `calc(${cardWidth} + 32px)`;
  const containerHeight =
    typeof cardHeight === "number" ? `${cardHeight + 32}px` : `calc(${cardHeight} + 32px)`;

  return (
    <section
      ref={cardStackRef}
      className={`relative grid select-none place-content-center ${className}`.trim()}
      style={
        {
          width: containerWidth,
          height: containerHeight,
          touchAction: "none",
          transformStyle: "preserve-3d",
          "--card-perspective": "700px",
          "--card-z-offset": "12px",
          "--card-y-offset": "7px",
          "--card-max-z-index": length.toString(),
          "--card-swap-duration": "0.3s",
        } as React.CSSProperties
      }
    >
      {cardOrder.map((originalIndex, displayIndex) => (
        <article
          key={`${mode}-${originalIndex}`}
          className="swiper-card absolute place-self-center cursor-grab active:cursor-grabbing will-change-transform"
          style={
            {
              "--i": (displayIndex + 1).toString(),
              zIndex: length - displayIndex,
              width: w,
              height: h,
              transition:
                "transform var(--card-swap-duration) ease, opacity var(--card-swap-duration) ease",
              transform: `perspective(var(--card-perspective))
                translateZ(calc(-1 * var(--card-z-offset) * var(--i)))
                translateY(calc(var(--card-y-offset) * var(--i)))
                translateX(var(--swipe-x, 0px))
                rotateY(var(--swipe-rotate, 0deg))`,
            } as React.CSSProperties
          }
        >
          {mode === "cards" ? (
            <div className="h-full w-full">{cardList[originalIndex]}</div>
          ) : (
            <img
              src={imageList[originalIndex]}
              alt={`Swiper image ${originalIndex + 1}`}
              className="h-full w-full select-none object-cover pointer-events-none"
              draggable={false}
            />
          )}
        </article>
      ))}
    </section>
  );
}
