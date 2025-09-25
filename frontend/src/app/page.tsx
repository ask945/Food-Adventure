"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const router = useRouter();

 useEffect(() => {
  const emojis = ["🌶️","🧅","🥣","🍽️","☕","🍰","🍦","🍞","🍚","🥔","🥘","🍟","🍅","🍕","🍔","🥪","🥗","🥟","🍜","🍝","🍣","🍱","🍛","🥧"];
  const emojiBg = document.querySelector<HTMLDivElement>('.emoji-bg');
  if (!emojiBg) return;

  const totalEmojis = 180; // more emojis for better coverage
  const bgImages = Array.from({ length: totalEmojis }, () => {
    const e = emojis[Math.floor(Math.random() * emojis.length)];
    return `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E${encodeURIComponent(e)}%3C/text%3E%3C/svg%3E")`;
  });

  const positions = Array.from({ length: totalEmojis }, () => {
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    return `${x}% ${y}%`;
  });

  emojiBg.style.backgroundImage = bgImages.join(',');
  emojiBg.style.backgroundPosition = positions.join(',');
  emojiBg.style.backgroundSize = "40px";
  emojiBg.style.backgroundRepeat = "no-repeat";
}, []);


  return (
    <>
      <div className="emoji-bg"></div>

      <main className="home-container relative z-10">
        <h1>Welcome to the Food Adventure Quiz!</h1>
        <p>
          Discover your food adventurer score by answering questions about Indian cuisine, street food, and festive treats.
        </p>
        <button onClick={() => router.push("/quiz")}>
          Start Quiz
        </button>
      </main>
    </>
  );
}
