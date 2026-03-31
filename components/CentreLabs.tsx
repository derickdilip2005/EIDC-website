 "use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ImageSwiper } from "@/components/ui/image-swiper";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const centres = [
  {
    title: "Startup Incubation Centre",
    icon: "incubation",
    imageUrl: "/pics/CentreLabs/Startup%20Incubation%20Centre.png",
    imageOpacity: 1,
    imageFit: "cover",
    imagePosition: "center",
    description:
      "Our state-of-the-art incubation center provides a comprehensive ecosystem for startups to thrive. From ideation to scaling, we offer mentorship, resources, and infrastructure to help entrepreneurs build sustainable and impactful ventures.",
    features: [
      "24/7 Access",
      "High-speed Internet",
      "Prototyping Facilities",
      "Legal & Financial Advisory",
    ],
  },
  {
    title: "Innovation Lab",
    icon: "innovation",
    imageUrl: "/pics/CentreLabs/Innovation%20Lab.png",
    imageOpacity: 1,
    imageFit: "cover",
    imagePosition: "center",
    description:
      "A specialized space equipped with cutting-edge technology for rapid prototyping, AI/ML research, and emerging technology exploration. Our Innovation Lab provides students with access to the latest tools and technologies to bring their ideas to life.",
    features: ["AI/ML Workstations", "3D Printers", "IoT Development Kits", "VR/AR Equipment"],
  },
  {
    title: "Design Thinking Space",
    icon: "design",
    imageUrl: "/pics/CentreLabs/design%20thinking%20space.jpg",
    imageOpacity: 0.7,
    imageFit: "cover",
    imagePosition: "center",
    description:
      "A collaborative environment designed to foster creative problem-solving and human-centered design approaches. This space encourages ideation, brainstorming, and the development of innovative solutions to real-world challenges.",
    features: [
      "Flexible Workspaces",
      "Digital Whiteboards",
      "Design Thinking Tools",
      "Collaboration Areas",
    ],
  },
  {
    title: "Maker Space",
    icon: "maker",
    imageUrl: "/pics/CentreLabs/maker%20space.jpg",
    imageOpacity: 0.7,
    imageFit: "cover",
    imagePosition: "center",
    description:
      "A hands-on workshop where entrepreneurs can build, test, and refine their product prototypes. Equipped with professional-grade tools and machinery for woodworking, electronics, and mechanical engineering projects.",
    features: ["Workshop Tools", "Electronics Lab", "CNC Machines", "Safety Equipment"],
  },
] as const;

function CentreIcon({ name }: { name: (typeof centres)[number]["icon"] }) {
  const common = "h-5 w-5 text-primary";
  if (name === "incubation") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={common} fill="none">
        <path
          d="M7 14c.5 3.5 3.3 6 5 6s4.5-2.5 5-6c.3-2.4-.6-4.4-2-6l-1-4H10L9 8c-1.4 1.6-2.3 3.6-2 6Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M12 20c-2.7 0-4.7-1.5-5.7-3.7"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M12 14c0-1.3 1-2.2 2.2-2.6-.2 1.2-1 2.2-2.2 2.6Z"
          fill="currentColor"
          opacity="0.85"
        />
      </svg>
    );
  }

  if (name === "innovation") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={common} fill="none">
        <path
          d="M9 9a3 3 0 0 1 6 0c0 1.2-.7 2.1-1.5 2.8-.7.6-1.5 1.2-1.5 2.2v.5h-2v-.5c0-1-.8-1.6-1.5-2.2C9.7 11.1 9 10.2 9 9Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M10 19h4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M8 22h8"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.8"
        />
        <path
          d="M12 2v2M4.6 5.6l1.4 1.4M19.4 5.6 18 7M2 12h2M20 12h2"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.85"
        />
      </svg>
    );
  }

  if (name === "design") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={common} fill="none">
        <path
          d="M12 3c4.4 0 8 3.1 8 7 0 2.5-1.5 4.6-3.8 5.9-.6.3-1.2.8-1.5 1.4l-.6 1.2H10l-.6-1.2c-.3-.6-.9-1.1-1.5-1.4C5.5 14.6 4 12.5 4 10c0-3.9 3.6-7 8-7Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M10 21h4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M9.5 10.5 11 12l3.5-3.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.85"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={common} fill="none">
      <path
        d="M14.7 6.3 17.7 9.3 9 18H6v-3l8.7-8.7Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M13.3 7.7 16.3 10.7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M19 5c-.7.7-1.6 1.1-2.5 1.2-.3 0-.6.2-.8.4l-1 1"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}

export function CentreLabs() {
  const shouldReduceMotion = useReducedMotion();
  const [swiperSize, setSwiperSize] = useState<{ width: number; height: number }>({
    width: 820,
    height: 600,
  });

  useEffect(() => {
    const compute = () => {
      const vw = window.innerWidth || 0;
      const vh = window.innerHeight || 0;
      const width = Math.min(820, Math.max(320, Math.round(vw * 0.94)));
      const height = Math.min(600, Math.max(360, Math.round(vh * 0.82)));
      setSwiperSize({ width, height });
    };

    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);

  return (
    <section id="centre-labs" className="w-full scroll-mt-20">
      <div className="mx-auto w-full max-w-7xl px-4 py-20">
        <div className="text-center">
          <h2 className="text-3xl font-semibold tracking-wide text-primary">CENTRE & LABS</h2>
          <div className="mx-auto mt-2 h-1 w-14 rounded-full bg-primary" />
          <p className="mx-auto mt-3 max-w-3xl text-base text-muted-foreground">
            State-of-the-art facilities designed to nurture innovation.
          </p>
        </div>

        <div className="relative mt-10 flex w-full justify-center">
          <ImageSwiper
            className="mx-auto"
            cardWidth={swiperSize.width}
            cardHeight={swiperSize.height}
            items={centres.map((centre) => (
              <Card key={centre.title} className="relative h-full overflow-hidden">
                <div className="pointer-events-none absolute inset-0 z-0">
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage: `url("${centre.imageUrl}")`,
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: centre.imagePosition,
                      backgroundSize: "cover",
                      opacity: centre.imageOpacity,
                      filter: "saturate(0.9) contrast(1.05)",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/35 to-background/65" />
                </div>

                <div className="relative z-10 flex h-full flex-col">
                  <CardHeader className="p-8 pb-3">
                    <CardTitle className="flex items-center gap-3 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/60 bg-background/25 backdrop-blur">
                        <CentreIcon name={centre.icon} />
                      </span>
                      <span>{centre.title}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col gap-7 p-8 pt-0">
                    <p className="max-w-[68ch] text-base font-semibold leading-relaxed text-muted-foreground sm:text-lg">
                      {centre.description}
                    </p>
                    <div className="mt-auto grid grid-cols-2 gap-4 sm:grid-cols-2">
                      {centre.features.map((feature) => (
                        <div
                          key={`${centre.title}-${feature}`}
                          className="group flex min-h-14 items-center justify-start gap-3 rounded-2xl border border-border/60 bg-background/30 px-5 py-4 backdrop-blur transition-colors hover:bg-background/45"
                        >
                          <span className="h-2 w-2 rounded-full bg-primary/90" />
                          <span className="text-sm font-semibold tracking-[0.12em] text-foreground/90">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          />
          <div className="pointer-events-none absolute right-3 top-3 z-20 flex items-center gap-3 rounded-full border border-border/60 bg-background/35 px-4 py-2 backdrop-blur sm:right-6 sm:top-1/2 sm:-translate-y-1/2">
            <motion.span
              className="inline-flex"
              animate={shouldReduceMotion ? undefined : { x: [0, -6, 0] }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : {
                      duration: 1.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 rotate-180 text-foreground/80"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="M13 6l6 6-6 6" />
              </svg>
            </motion.span>
            <span className="text-xs font-semibold tracking-[0.18em] text-foreground/80">click &amp; drag</span>
          </div>
        </div>

        <Card className="relative mt-12 overflow-hidden border-border/60 bg-background/30">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,0,0,0.12),transparent_55%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(255,255,255,0.08),transparent_55%)]" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

          <CardHeader className="relative items-center text-center">
            <CardTitle className="text-2xl font-semibold tracking-tight">Ready to Start Your Journey?</CardTitle>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Apply to gain access to our incubation ecosystem
            </p>
          </CardHeader>

          <CardContent className="relative flex flex-col items-center gap-6 pb-8">
            <div className="grid w-full max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {[
                "Mentorship",
                "Incubation",
                "Workspace",
                "Funding",
                "Community",
              ].map((item) => (
                <div
                  key={item}
                  className="group flex items-center justify-center gap-2 rounded-xl border border-border/60 bg-background/35 px-3 py-3 text-center backdrop-blur transition-colors hover:bg-background/50"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary/90" />
                  <span className="text-xs font-semibold tracking-[0.18em] text-foreground/85">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Button asChild className="w-full sm:w-auto">
              <a href="#contact">Apply for Incubation</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
