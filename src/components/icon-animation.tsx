"use client";

import { useEffect, useRef } from "react";

export function IconAnimation() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (motion.matches) {
        video.pause();
        return;
      }
      void video.play().catch(() => {});
    };

    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  return (
    <video
      ref={videoRef}
      className="mx-auto aspect-square w-full max-w-lg bg-transparent"
      autoPlay
      muted
      loop
      playsInline
      poster="/brand/etudist-icon-poster.png"
      aria-label="Animated Étudist icon"
    >
      <source src="/brand/etudist-icon-animation.webm" type="video/webm" />
      <source src="/brand/etudist-icon-animation.mp4" type="video/mp4" />
    </video>
  );
}
