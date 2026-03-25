"use client";

import { Button } from "@/components/ui/button";
import Robot from "@/components/ui/robot";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden text-center"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,0,0,0.15),transparent_60%)]" />

      <div className="relative mx-auto flex h-screen w-full max-w-7xl flex-col items-center justify-center overflow-hidden px-6">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.12,
              },
            },
          }}
          className="flex w-full flex-col items-center"
        >
          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 40, scale: 0.98 },
              show: { opacity: 1, y: 0, scale: 1 },
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl xl:text-8xl"
          >
            Empowering{" "}
            <span className="bg-gradient-to-r from-red-500 via-red-400 to-white bg-clip-text text-transparent">
              Innovators
            </span>
            ,
          </motion.h1>
          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 40, scale: 0.98 },
              show: { opacity: 1, y: 0, scale: 1 },
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl xl:text-8xl"
          >
            Igniting{" "}
            <span className="bg-gradient-to-r from-red-500 via-red-400 to-white bg-clip-text text-transparent">
              Startups
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="mt-6 max-w-2xl text-lg text-gray-300 md:text-xl"
          >
            We empower student entrepreneurs with mentorship and real-world exposure
            to build sustainable startups and drive impactful innovation.
          </motion.p>

          <div className="mt-8 w-full max-w-4xl">
            <div className="h-[35vh] w-full md:h-[40vh]">
              <Robot />
            </div>
          </div>

          <div className="mt-10 flex justify-center gap-4">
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
        </motion.div>

        <div className="pointer-events-none absolute inset-x-0 bottom-8 flex justify-center">
          <div className="animate-bounce text-sm text-gray-400">↓ Scroll</div>
        </div>
      </div>
    </section>
  );
}
