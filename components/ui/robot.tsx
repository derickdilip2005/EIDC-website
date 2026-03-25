"use client";

import Spline from "@splinetool/react-spline";

export default function Robot() {
  return (
    <div className="h-full w-full">
      <Spline scene="/spline/robot.splinecode" />
    </div>
  );
}
