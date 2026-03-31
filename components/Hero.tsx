"use client";

import { Button } from "@/components/ui/button";
import { MorphingSquare } from "@/components/ui/morphing-square";
import { gsap } from "gsap";
import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";

const WORDS = ["Innovators", "Builders", "Creators", "Founders"] as const;

const Spline = dynamic(() => import("@splinetool/react-spline").then((m) => m.default), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <MorphingSquare />
    </div>
  ),
});

export function Hero() {
  const rootRef = useRef<HTMLElement | null>(null);
  const wordCurrentRef = useRef<HTMLSpanElement | null>(null);
  const wordNextRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    let introSeen = false;
    try {
      introSeen = sessionStorage.getItem("eidc:introSeenSession") === "1";
    } catch {}

    let wordTl: gsap.core.Timeline | undefined;
    let floatTween: gsap.core.Tween | undefined;

    const ctx = gsap.context(() => {
      if (introSeen) {
        gsap.from(".hero-title", {
          y: 80,
          opacity: 0,
          duration: 1.2,
          ease: "power3.out",
        });

        gsap.from(".hero-subtitle", {
          y: 40,
          opacity: 0,
          duration: 1,
          delay: 0.5,
          ease: "power2.out",
        });

        gsap.from(".hero-buttons", {
          opacity: 0,
          scale: 0.8,
          duration: 0.6,
          delay: 0.9,
          ease: "back.out(1.7)",
        });
      }

      floatTween = gsap.to(".hero-content", {
        y: -10,
        repeat: -1,
        yoyo: true,
        duration: 4,
        ease: "sine.inOut",
        paused: !introSeen,
      });

      const currentEl = wordCurrentRef.current;
      const nextEl = wordNextRef.current;
      if (!currentEl || !nextEl) return;

      let idx = 0;
      currentEl.textContent = WORDS[idx];
      nextEl.textContent = WORDS[(idx + 1) % WORDS.length];

      gsap.set([currentEl, nextEl], { willChange: "transform,opacity" });
      gsap.set(currentEl, { yPercent: 0, opacity: 1 });
      gsap.set(nextEl, { yPercent: 110, opacity: 0 });

      wordTl = gsap.timeline({ repeat: -1, delay: 1.4, repeatDelay: 0.4, paused: !introSeen });
      wordTl.to({}, { duration: 3.2 })
        .to(
          currentEl,
          {
            yPercent: -110,
            opacity: 0,
            duration: 0.7,
            ease: "power2.inOut",
          },
          "swap",
        )
        .to(
          nextEl,
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power2.inOut",
          },
          "swap",
        )
        .add(() => {
          idx = (idx + 1) % WORDS.length;
          currentEl.textContent = WORDS[idx];
          nextEl.textContent = WORDS[(idx + 1) % WORDS.length];
          gsap.set(currentEl, { yPercent: 0, opacity: 1 });
          gsap.set(nextEl, { yPercent: 110, opacity: 0 });
        });
    }, rootRef);

    const startAfterIntro = () => {
      wordTl?.play(0);
      floatTween?.play(0);
    };

    if (!introSeen) {
      window.addEventListener("eidc:introEnd", startAfterIntro);
    }

    return () => {
      if (!introSeen) {
        window.removeEventListener("eidc:introEnd", startAfterIntro);
      }
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="home"
      ref={rootRef}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden text-center"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,0,0,0.15),transparent_60%)]" />

      <div className="relative mx-auto flex h-screen w-full max-w-7xl flex-col items-center justify-center overflow-hidden px-6">
        <div className="hero-content flex w-full flex-col items-center">
          <h1 className="hero-title text-[clamp(2.25rem,9vw,3.5rem)] font-bold leading-[1.05] tracking-tight [font-family:var(--font-orbitron)] sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
            <span className="block w-full text-center">
              <span className="inline-flex flex-col items-center gap-1 sm:inline-grid sm:grid-cols-[auto_7.5ch] sm:items-baseline sm:gap-0 sm:whitespace-nowrap">
                <span>Empowering</span>
                <span className="dynamic-word relative inline-block h-[1em] w-full overflow-hidden align-baseline text-center">
                  <span
                    ref={wordCurrentRef}
                    className="gradient-flow block w-full bg-gradient-to-r from-red-500 via-red-400 to-white bg-clip-text text-transparent"
                  >
                    Innovators
                  </span>
                  <span
                    ref={wordNextRef}
                    className="gradient-flow absolute left-0 top-0 block w-full bg-gradient-to-r from-red-500 via-red-400 to-white bg-clip-text text-transparent"
                  >
                    Innovators
                  </span>
                </span>
              </span>
            </span>
            <span className="block">
              Igniting{" "}
              <span className="gradient-flow bg-gradient-to-r from-red-500 via-red-400 to-white bg-clip-text text-transparent">
                Startups
              </span>
            </span>
          </h1>

          <p className="hero-subtitle mt-6 max-w-2xl text-base text-gray-300 md:text-lg">
            We empower student entrepreneurs with mentorship and real-world exposure
            to build sustainable startups and drive impactful innovation.
          </p>

          <div className="mt-6 w-full max-w-3xl">
            <div className="mx-auto w-full max-w-xl">
              <div className="relative h-[clamp(210px,28vh,340px)] w-full overflow-hidden rounded-2xl border border-border bg-black/20">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="scale-[1] translate-y-[40px]">
                    <Spline
                      scene="https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode"
                      className="w-[900px] h-[900px]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-buttons mt-8 flex justify-center gap-4">
            <Button
              className="bg-red-500 transition hover:scale-105 hover:bg-red-600"
              asChild
            >
              <a href="#about">Get Started</a>
            </Button>
            <Button
              variant="outline"
              className="border-gray-600 transition hover:scale-105"
              asChild
            >
              <a href="#events">Know More</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
