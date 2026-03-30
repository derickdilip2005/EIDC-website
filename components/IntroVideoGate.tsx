"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { LumaSpin } from "@/components/ui/luma-spin";

const INTRO_SEEN_KEY = "eidc:introSeenSession";

gsap.registerPlugin(ScrollTrigger);

type IntroVideoGateProps = {
  children: ReactNode;
  src?: string;
};

export function IntroVideoGate({
  children,
  src = "/videos/EDC intro.mp4",
}: IntroVideoGateProps) {
  const [phase, setPhase] = useState<"boot" | "idle" | "playing" | "exiting">("boot");
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const loaderRef = useRef<HTMLDivElement | null>(null);
  const isEndingRef = useRef(false);
  const prevOverflowRef = useRef("");
  const srcResolved = useMemo(() => (src.includes("%") ? src : encodeURI(src)), [src]);

  const end = () => {
    if (isEndingRef.current) return;
    isEndingRef.current = true;

    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {}

    setPhase("exiting");

    const overlay = overlayRef.current;
    const video = videoRef.current;
    const loader = loaderRef.current;
    const prevOverflow = prevOverflowRef.current;

    if (!overlay) {
      document.body.style.overflow = prevOverflow;
      setPhase("idle");
      return;
    }

    gsap.killTweensOf([overlay, video, loader]);
    gsap.killTweensOf(".hero-content");

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = prevOverflow;
        setPhase("idle");
        window.dispatchEvent(new Event("eidc:introEnd"));
      },
    });

    if (video) {
      tl.to(
        video,
        { scale: 1.05, duration: 1, ease: "power2.out", transformOrigin: "center center" },
        0,
      );
    }

    tl
      .to(overlay, { autoAlpha: 0, duration: 1, ease: "power2.out" }, 0)
      .fromTo(
        ".hero-content",
        { autoAlpha: 0, y: 40 },
        { autoAlpha: 1, y: 0, duration: 1, ease: "power3.out" },
        0.2,
      );
  };

  useLayoutEffect(() => {
    queueMicrotask(() => {
      let seen = false;
      try {
        seen = sessionStorage.getItem(INTRO_SEEN_KEY) === "1";
      } catch {}
      setPhase(seen ? "idle" : "playing");
    });
  }, []);

  useLayoutEffect(() => {
    if (phase !== "playing") return;

    isEndingRef.current = false;
    prevOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const video = videoRef.current;
    const overlay = overlayRef.current;
    const loader = loaderRef.current;

    if (overlay) gsap.set(overlay, { autoAlpha: 1 });
    if (video) gsap.set(video, { scale: 1, transformOrigin: "center center", willChange: "transform" });
    gsap.set(".hero-content", { autoAlpha: 0, y: 40, willChange: "transform,opacity" });
    if (loader) gsap.set(loader, { autoAlpha: 1 });

    let timeoutId: number | undefined;
    const clear = () => {
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      timeoutId = undefined;
    };

    const armFallback = (ms: number) => {
      clear();
      timeoutId = window.setTimeout(end, ms);
    };

    const onLoadedMetadata = () => {
      const durationMs = Number.isFinite(video?.duration) ? video!.duration * 1000 : 6500;
      armFallback(Math.min(Math.max(Math.ceil(durationMs) + 250, 1500), 12000));
    };

    const onError = () => armFallback(800);
    const onCanPlay = () => {
      if (!loader) return;
      gsap.to(loader, { autoAlpha: 0, duration: 0.35, ease: "power2.out" });
    };

    if (video) {
      video.currentTime = 0;
      video.load();
      void video.play().catch(() => {});
      video.addEventListener("loadedmetadata", onLoadedMetadata);
      video.addEventListener("canplay", onCanPlay);
      video.addEventListener("error", onError);
      armFallback(6500);
    } else {
      armFallback(6500);
    }

    return () => {
      clear();
      video?.removeEventListener("loadedmetadata", onLoadedMetadata);
      video?.removeEventListener("canplay", onCanPlay);
      video?.removeEventListener("error", onError);
      if (!isEndingRef.current) document.body.style.overflow = prevOverflowRef.current;
    };
  }, [phase, srcResolved]);

  useLayoutEffect(() => {
    if (phase !== "idle") return;

    const root = contentRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      const targets = Array.from(root.querySelectorAll<HTMLElement>("section:not(#home), footer"));
      gsap.set(targets, { clearProps: "all" });
      return;
    }

    const ctx = gsap.context(() => {
      const sections = Array.from(root.querySelectorAll<HTMLElement>("section:not(#home)"));
      const footers = Array.from(root.querySelectorAll<HTMLElement>("footer"));

      const targets: HTMLElement[] = [];
      for (const section of sections) {
        const container = section.querySelector<HTMLElement>(":scope > div");
        targets.push(container ?? section);
      }
      targets.push(...footers);

      for (const el of targets) {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none",
            },
            onStart: () => {
              gsap.set(el, { willChange: "transform,opacity" });
            },
            onComplete: () => {
              gsap.set(el, { willChange: "auto" });
            },
          },
        );
      }
    }, root);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      ctx.revert();
    };
  }, [phase]);

  return (
    <>
      {phase !== "idle" && (
        <div ref={overlayRef} className="intro-overlay fixed inset-0 z-[9999] bg-black">
          <div ref={loaderRef} className="absolute inset-0 z-10 flex items-center justify-center">
            <LumaSpin />
          </div>
          {(phase === "playing" || phase === "exiting") && (
            <video
              ref={videoRef}
              className="intro-video h-full w-full object-cover"
              autoPlay
              muted
              playsInline
              preload="auto"
              onEnded={end}
            >
              <source src={srcResolved} type="video/mp4" />
            </video>
          )}
        </div>
      )}
      <div ref={contentRef}>{children}</div>
    </>
  );
}
