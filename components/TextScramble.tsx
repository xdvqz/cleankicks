"use client";

import { useEffect, useRef, useState } from "react";

const chars = "!@#$%^&*()_+-=[]{}|;:,.<>?ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

interface Props {
  text: string;
  className?: string;
  delay?: number;
}

export default function TextScramble({ text, className, delay = 0 }: Props) {
  const [display, setDisplay] = useState("");
  const frameRef = useRef(0);

  useEffect(() => {
    const timeout = setTimeout(() => {
      let iteration = 0;
      const totalFrames = text.length * 6;

      const animate = () => {
        setDisplay(
          text
            .split("")
            .map((char, i) => {
              if (char === " ") return " ";
              if (i < iteration / 6) return text[i];
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join("")
        );

        iteration++;
        if (iteration <= totalFrames) {
          frameRef.current = requestAnimationFrame(animate);
        }
      };

      frameRef.current = requestAnimationFrame(animate);
    }, delay * 1000);

    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(frameRef.current);
    };
  }, [text, delay]);

  return <span className={className}>{display}</span>;
}