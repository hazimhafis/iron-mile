"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { heroRide } from "@/lib/media";

export function ShopHeroMedia() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reduceMotion) {
      video.pause();
      return;
    }
    void video.play().catch(() => undefined);
  }, [reduceMotion]);

  return (
    <div className="shop-hero-media">
      <Image
        className="shop-hero-still"
        src={heroRide.poster}
        alt={heroRide.alt}
        fill
        priority
        sizes="100vw"
      />
      {reduceMotion ? null : (
        <video
          ref={videoRef}
          className="shop-hero-video"
          autoPlay
          muted
          loop
          playsInline
          poster={heroRide.poster}
          aria-hidden="true"
        >
          <source src={heroRide.mp4} type="video/mp4" />
          <source src={heroRide.webm} type="video/webm" />
        </video>
      )}
    </div>
  );
}
