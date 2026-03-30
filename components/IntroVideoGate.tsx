"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";

const INTRO_SEEN_KEY = "eidc:introSeenSession";

type IntroVideoGateProps = {
  children: ReactNode;
  src?: string;
};

export function IntroVideoGate({
  children,
  src = "/videos/EDC intro.mp4",
}: IntroVideoGateProps) {
  const [done, setDone] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const srcResolved = useMemo(() => (src.includes("%") ? src : encodeURI(src)), [src]);

  useEffect(() => {
    if (done) return;

    try {
      if (sessionStorage.getItem(INTRO_SEEN_KEY) === "1") {
        const id = window.setTimeout(() => setDone(true), 0);
        return () => window.clearTimeout(id);
      }
    } catch {}

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const video = videoRef.current;
    let timeoutId: number | undefined;
    const clear = () => {
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      timeoutId = undefined;
    };

    const end = () => {
      try {
        sessionStorage.setItem(INTRO_SEEN_KEY, "1");
      } catch {}
      setDone(true);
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

    if (video) {
      video.currentTime = 0;
      video.load();
      void video.play().catch(() => {});
      video.addEventListener("loadedmetadata", onLoadedMetadata);
      video.addEventListener("error", onError);
      armFallback(6500);
    } else {
      armFallback(6500);
    }

    return () => {
      clear();
      video?.removeEventListener("loadedmetadata", onLoadedMetadata);
      video?.removeEventListener("error", onError);
      document.body.style.overflow = prevOverflow;
    };
  }, [done, srcResolved]);

  return (
    <>
      {!done && (
        <div className="fixed inset-0 z-[9999] bg-black">
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            autoPlay
            muted
            playsInline
            preload="auto"
            onEnded={() => {
              try {
                sessionStorage.setItem(INTRO_SEEN_KEY, "1");
              } catch {}
              setDone(true);
            }}
          >
            <source src={srcResolved} type="video/mp4" />
          </video>
        </div>
      )}
      {children}
    </>
  );
}
