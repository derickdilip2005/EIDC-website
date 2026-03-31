"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ProfileCard from "@/components/ui/profile-card";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const teamMembers = [
  {
    name: "Joel Sam O",
    title: "PRESIDENT",
    handle: "joezster",
    avatarUrl: "/pics/team-members/joel.png",
    avatarScale: 1,
    linkedinUrl: "https://www.linkedin.com/in/joel-sam-284685286/",
    emailUrl: "#",
  },
  {
    name: "Manish UJ",
    title: "VICE PRESIDENT",
    handle: "manishhh.x_",
    avatarUrl: "/pics/team-members/manish.png",
    avatarScale: 1.22,
    linkedinUrl: "https://www.linkedin.com/in/manishuj16/",
    emailUrl: "#",
  },
  {
    name: "Jayden Vamin Dharmaraj",
    title: "CEO",
    handle: "jayden",
    avatarUrl: "/pics/team-members/jayden.png",
    avatarScale: 1.05,
    linkedinUrl: "https://www.linkedin.com/in/jayden-vamin-dharmaraj-522911258/",
    emailUrl: "#",
  },
  {
    name: "Abhijit R",
    title: "COO",
    handle: "abhijit.r_",
    avatarUrl: "/pics/team-members/abhijit.png",
    avatarScale: 1.10,
    linkedinUrl: "https://www.linkedin.com/in/abhijit-r-3015b8257/",
    emailUrl: "#",
  },
  {
    name: "Hari Balaji JC",
    title: "CFO",
    handle: "haribalaji_jc",
    avatarUrl: "/pics/team-members/hari.png",
    avatarScale: 1,
    linkedinUrl: "https://www.linkedin.com/in/haribalajijc/",
    emailUrl: "#",
  },
  {
    name: "Derick Dilip",
    title: "PERIYA BHAI",
    handle: "derick_2k5",
    avatarUrl: "/pics/team-members/test.png",
    avatarScale: 1.20,
    linkedinUrl: "https://www.linkedin.com/in/derick-dilip-17751b282/",
    emailUrl: "#",
  },
] as const;

function TeamHorizontalScrollCarousel() {
  const shouldReduceMotion = useReducedMotion();
  const targetRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-80%"]);

  if (shouldReduceMotion) {
    return (
      <div className="mt-10 w-full overflow-x-auto overscroll-x-contain">
        <div className="flex w-max items-stretch gap-8 pr-6">
          {teamMembers.map((member) => (
            <ProfileCard
              key={member.name}
              name={member.name}
              title={member.title}
              handle={member.handle}
              avatarUrl={member.avatarUrl}
              avatarScale={member.avatarScale}
              showUserInfo
              enableTilt={true}
              enableMobileTilt
              behindGlowColor="rgba(255, 120, 120, 0.6)"
              iconUrl="/assets/demo/logopattern.svg"
              grainUrl="/assets/demo/grain.svg"
              behindGlowEnabled
              innerGradient="linear-gradient(145deg,#7a1f2a8c 0%,#ff8a8a44 100%)"
              linkedinUrl={member.linkedinUrl}
              emailUrl={member.emailUrl}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <section ref={targetRef} className="relative mt-10 h-[260vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div style={{ x }} className="flex w-max items-stretch gap-8 pr-6">
          {teamMembers.map((member) => (
            <ProfileCard
              key={member.name}
              name={member.name}
              title={member.title}
              handle={member.handle}
              avatarUrl={member.avatarUrl}
              avatarScale={member.avatarScale}
              showUserInfo
              enableTilt={true}
              enableMobileTilt
              behindGlowColor="rgba(255, 120, 120, 0.6)"
              iconUrl="/assets/demo/logopattern.svg"
              grainUrl="/assets/demo/grain.svg"
              behindGlowEnabled
              innerGradient="linear-gradient(145deg,#7a1f2a8c 0%,#ff8a8a44 100%)"
              linkedinUrl={member.linkedinUrl}
              emailUrl={member.emailUrl}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function Team() {
  return (
    <section id="team" className="w-full scroll-mt-20">
      <div className="mx-auto w-full max-w-7xl px-4 py-20">
        <div className="text-center">
          <h2 className="text-3xl font-semibold tracking-wide text-primary">OUR TEAM</h2>
          <div className="mx-auto mt-2 h-1 w-14 rounded-full bg-primary" />
          <p className="mx-auto mt-3 max-w-3xl text-base text-muted-foreground">
            Meet the passionate individuals driving innovation and entrepreneurship.
          </p>
        </div>

        <TeamHorizontalScrollCarousel />

        <Card className="relative mt-12 overflow-hidden border-border/60 bg-background/30">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,0,0,0.12),transparent_55%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(255,255,255,0.08),transparent_55%)]" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

          <CardHeader className="relative items-center text-center">
            <CardTitle className="text-2xl font-semibold tracking-tight">Join Our Team</CardTitle>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Domains we are recruiting in
            </p>
          </CardHeader>

          <CardContent className="relative flex flex-col items-center gap-6 pb-8">
            <div className="grid w-full max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {["Management", "Incubation", "Events", "Media", "PR"].map((domain) => (
                <div
                  key={domain}
                  className="group flex items-center justify-center gap-2 rounded-xl border border-border/60 bg-background/35 px-3 py-3 text-center backdrop-blur transition-colors hover:bg-background/50"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary/90" />
                  <span className="text-xs font-semibold tracking-[0.18em] text-foreground/85">
                    {domain}
                  </span>
                </div>
              ))}
            </div>

            <Button asChild className="w-full sm:w-auto">
              <a href="#contact">Apply / Contact</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
