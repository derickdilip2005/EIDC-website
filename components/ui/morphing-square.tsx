"use client";

import { motion } from "framer-motion";

export type MorphingSquareProps = {
  message?: string;
  className?: string;
};

export function MorphingSquare({ message = "Loading...", className }: MorphingSquareProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3" aria-label="Loading">
      <motion.div
        className={["h-10 w-10 bg-foreground", className].filter(Boolean).join(" ")}
        animate={{
          borderRadius: ["10%", "50%", "10%"],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 1.8,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
      {message ? (
        <div className="text-sm font-medium tracking-wide text-foreground/70">{message}</div>
      ) : null}
    </div>
  );
}

export const Component = MorphingSquare;
