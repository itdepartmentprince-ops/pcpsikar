"use client";

import { useEffect, useState } from "react";

const PHRASES = [
  "Vision.",
  "Discipline.",
  "AIR 1 NEET.",
  "AIR 225 JEE.",
  "Excellence.",
];

export default function HeroTypewriter() {
  const [text, setText] = useState("Vision.");

  useEffect(() => {
    let phraseIdx = 0;
    let currentText = "Vision.";
    let isDeleting = true;
    let timerId = null;

    function tick() {
      const fullText = PHRASES[phraseIdx];
      const speed = isDeleting ? 35 : 75;

      if (!isDeleting) {
        currentText = fullText.substring(0, currentText.length + 1);
        setText(currentText || "\u00A0");
        if (currentText.length === fullText.length) {
          timerId = setTimeout(() => {
            isDeleting = true;
            tick();
          }, 2000);
          return;
        }
      } else {
        currentText = fullText.substring(0, currentText.length - 1);
        setText(currentText || "\u00A0");
        if (currentText.length === 0) {
          isDeleting = false;
          phraseIdx = (phraseIdx + 1) % PHRASES.length;
        }
      }

      timerId = setTimeout(tick, speed);
    }

    timerId = setTimeout(tick, 2000);
    return () => {
      if (timerId) clearTimeout(timerId);
    };
  }, []);

  return <span id="hero-typing-text">{text}</span>;
}
