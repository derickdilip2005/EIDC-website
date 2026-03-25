"use client";

import Spline from "@splinetool/react-spline";
import * as React from "react";

type Props = {
  className?: string;
};

export function Interactive3DRobot({ className }: Props) {
  return (
    <div
      className={[
        "w-full max-w-4xl h-[350px] md:h-[450px] mx-auto",
        className ?? "",
      ].join(" ")}
    >
      <Spline scene="https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode" />
    </div>
  );
}
