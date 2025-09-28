"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
const router = useRouter();

useEffect(() => {
  const token = localStorage.getItem('quizToken');
  const score = localStorage.getItem('quizScore');
  if (token && score) {
    router.replace(`/result?token=${token}&score=${score}`);
  }
}, [router]);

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