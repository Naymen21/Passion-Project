"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./HeroVideo.module.css";

/* The lakeside scene carries its own headline, sub and painted button,
   so nothing is composited over the top of it. The page's real controls
   sit below, on the ground band the video fades into. */

const SRC = "/video/hero-lakeside.mp4";
const POSTER = "/video/hero-lakeside-poster.jpg";

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");

    const apply = () => {
      const el = videoRef.current;
      setReduced(query.matches);
      if (!el) return;
      if (query.matches) {
        el.pause();
        setPlaying(false);
      } else {
        void el.play().then(
          () => setPlaying(true),
          () => setPlaying(false),
        );
      }
    };

    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  const toggle = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play().then(
        () => setPlaying(true),
        () => setPlaying(false),
      );
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  return (
    <div className={styles.media}>
      <video
        ref={videoRef}
        className={styles.video}
        poster={POSTER}
        autoPlay={!reduced}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Curi waves beside a campfire on a lakeside shore, with a jetty, a moored boat and an open treasure chest. Painted into the scene: Start your next adventure. Explore. Learn. Grow. Together."
      >
        <source src={SRC} type="video/mp4" />
      </video>

      {/* Dissolves the painted ground into the flat colour the band below
          starts from, so the two surfaces meet without a seam. */}
      <div className={styles.fade} aria-hidden="true" />

      <button
        type="button"
        className={styles.control}
        onClick={toggle}
        aria-pressed={!playing}
      >
        {playing ? "Pause scene" : "Play scene"}
      </button>
    </div>
  );
}
