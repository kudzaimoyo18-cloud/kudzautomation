"use client";

import { useEffect, useRef, useState } from "react";

const chars = "!<>-_\\/[]{}—=+*^?#________";

interface Props {
  text: string;
  className?: string;
  delay?: number;
}

export function TextScramble({ text, className = "", delay = 0 }: Props) {
  const [display, setDisplay] = useState("");
  const [started, setStarted] = useState(false);
  const frameRef = useRef(0);

  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (!started) return;

    let frame = 0;
    const totalFrames = 30;

    const update = () => {
      let output = "";
      const progress = frame / totalFrames;

      for (let i = 0; i < text.length; i++) {
        if (text[i] === " ") {
          output += " ";
        } else if (i < text.length * progress) {
          output += text[i];
        } else {
          output += chars[Math.floor(Math.random() * chars.length)];
        }
      }

      setDisplay(output);
      frame++;

      if (frame <= totalFrames) {
        frameRef.current = requestAnimationFrame(update);
      }
    };

    frameRef.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frameRef.current);
  }, [started, text]);

  return <span className={className}>{started ? display : " "}</span>;
}
