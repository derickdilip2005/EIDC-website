"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";

import BorderGlow from "@/components/ui/border-glow";
import { cn } from "@/lib/utils";

function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={shouldReduceMotion ? undefined : { y: -6, scale: 1.02 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
      transition={shouldReduceMotion ? undefined : { type: "spring", stiffness: 260, damping: 22 }}
      className={cn("will-change-transform", className)}
    >
      <BorderGlow
        edgeSensitivity={0}
        glowColor="40 80 80"
        backgroundColor="var(--card)"
        borderRadius={35}
        glowRadius={10}
        glowIntensity={1.2}
        coneSpread={25}
        animated
        colors={["#ff0000ff", "#ff0000ff", "#ff0000ff"]}
        data-slot="card"
        className={cn("rounded-lg bg-card text-card-foreground", className)}
        {...props}
      />
    </motion.div>
  );
}

function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="card-header"
      className={cn("flex flex-col gap-1.5 p-6", className)}
      {...props}
    />
  );
}

function CardTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      data-slot="card-title"
      className={cn("text-lg font-semibold leading-none tracking-tight", className)}
      {...props}
    />
  );
}

function CardDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      data-slot="card-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

function CardContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="card-content"
      className={cn("p-6 pt-0", className)}
      {...props}
    />
  );
}

function CardFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex items-center p-6 pt-0", className)}
      {...props}
    />
  );
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
};
