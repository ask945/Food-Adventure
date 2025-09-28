"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense, use } from "react";
import { getAdventurerMessage } from "@/lib/utils";
import router from "next/router";

// CircularProgressBar component code remains the same...
const CircularProgressBar = ({
  score,
  maxScore,
}: {
  score: number;
  maxScore: number;
}) => {
  const radius = 90;
  const stroke = 12;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (score / maxScore) * circumference;

  return (
    <div className="progress-container">
      <svg height={radius * 2} width={radius * 2}>
        <circle
          className="progress-background"
          stroke="#e6e6e6"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <circle
          className="progress-bar"
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={`${circumference} ${circumference}`}
          style={{ strokeDashoffset }}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="central"
          className="progress-text"
        >
          <tspan x="50%" y="45%">
            {score}
          </tspan>
          <tspan className="progress-label-text" x="50%" y="60%">
            out of {maxScore}
          </tspan>
        </text>
      </svg>
    </div>
  );
};


export default function ResultDisplay() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [score, setScore] = useState<number | null>(null);

  useEffect(() => {
    const savedToken = localStorage.getItem("quizToken");
    if (token && token === savedToken) {
      const savedScore = localStorage.getItem("quizScore");
      setTimeout(() => {
        if (savedScore) setScore(parseInt(savedScore, 10));
      }, 300);
    }
  }, [token]);

  const handleShareScore = async () => {
    if (score === null) return;

    const adventurerMessage = getAdventurerMessage(score);
    const baseUrl = window.location.origin;
    const shareUrl = `${baseUrl}/share?score=${score}&message=${encodeURIComponent(
      adventurerMessage
    )}&token=${token}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Food Adventurer Score 🍴",
          text: `I scored ${score} out of 80 on the Food Adventure Quiz! ${adventurerMessage}`,
          url: shareUrl,
        });
      } catch {
        copyToClipboard(shareUrl);
      }
    } else {
      copyToClipboard(shareUrl);
    }
  };

  const copyToClipboard = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      alert("Share link copied to clipboard!");
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = url;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      alert("Share link copied to clipboard!");
    }
  };

  if (score === null) return <p>Calculating your score...</p>;

  const adventurerMessage = getAdventurerMessage(score);

  return (
    <div className="result-container">
      <h1>Food Adventurer Score 🍴</h1>
      <CircularProgressBar score={score} maxScore={80} />
      <h2 className="adventurer-message">{adventurerMessage}</h2>
      <button onClick={handleShareScore}>Share My Score</button>
    </div>
  );
}