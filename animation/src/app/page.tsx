"use client";

import { useEffect, useRef } from "react";
import { frames } from "@/components/frames";

const FPS = 12;

export default function Home() {
  const screenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const screen = screenRef.current;

    if (!screen || !frames.length) return;

    let currentFrame = 0;

    // Same auto-sizing logic as the original HTML
    const autoSize = () => {
      // Your frames are 120 chars wide × 40 lines tall
      const cols = 120;
      const rows = 40;

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      // Font size based on width
      const fsByWidth = vw / (cols * 0.602);

      // Font size based on height
      const fsByHeight = vh / (rows * 1.1);

      // Use the smaller value so the entire frame fits
      const fs = Math.min(fsByWidth, fsByHeight);

      screen.style.fontSize = `${fs}px`;
      screen.style.lineHeight = "1.1";
    };

    const render = () => {
      screen.textContent = frames[currentFrame];
    };

    // Initial render
    autoSize();
    render();

    // Same 12 FPS animation loop
    const interval = window.setInterval(() => {
      currentFrame = (currentFrame + 1) % frames.length;
      render();
    }, 1000 / FPS);

    // Resize handling
    window.addEventListener("resize", autoSize);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener("resize", autoSize);
    };
  }, []);

  return (
    <main className="screen-container">
      <div ref={screenRef} id="screen" />
    </main>
  );
}