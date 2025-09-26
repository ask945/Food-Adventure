"use client";
import { JSX, useEffect, useState } from "react";


export default function Background() {
  const [emojiElements, setEmojiElements] = useState<JSX.Element[]>([]);

  useEffect(() => {
    const emojis = ["🌶️","🧅","🥣","🍽️","☕","🍰","🍦","🍞","🍚","🥔","🥘","🍟","🍅","🍕","🍔","🥪","🥗","🥟","🍜","🍝","🍣","🍱","🍛","🥧"];
    const totalEmojis = 180;
    const elements: JSX.Element[] = [];

    for (let i = 0; i < totalEmojis; i++) {
      const e = emojis[Math.floor(Math.random() * emojis.length)];
      const top = Math.random() * 100;
      const left = Math.random() * 100;
      const size = 20 + Math.random() * 20; // font size in px
      const duration = 20 + Math.random() * 20; // animation duration in seconds
      const xOffset = Math.random() * 100 - 50; // horizontal movement
      const yOffset = Math.random() * 20 - 10; // vertical movement
      const rotation = Math.random() * 360; // rotation degree

      elements.push(
        <span
          key={i}
          className="emoji"
          style={{
            top: `${top}%`,
            left: `${left}%`,
            fontSize: `${size}px`,
            opacity: 0.1 + Math.random() * 0.3,
            animationDuration: `${duration}s`,
            "--xOffset": `${xOffset}px`,
            "--yOffset": `${yOffset}px`,
            "--rotateDeg": `${rotation}deg`,
          } as React.CSSProperties}
        >
          {e}
        </span>
      );
    }

    setEmojiElements(elements);
  }, []);

  return <div className="emoji-bg">{emojiElements}</div>;
}
