"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <main className="home-container">
      <h1>Welcome to the Food Adventure Quiz!</h1>
      <p>
        Discover your food adventurer score by answering questions about Indian cuisine, street food, and festive treats.
      </p>
      <button onClick={() => router.push("/quiz")}>
        Start Quiz
      </button>
    </main>
  );
}