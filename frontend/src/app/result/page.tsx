"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getAdventurerMessage } from "@/lib/utils";

// Component for the Circular Progress Bar (Corrected Version)
const CircularProgressBar = ({ score, maxScore }: { score: number; maxScore: number }) => {
  const radius = 90; // Increased from 70
  const stroke = 12;
  const normalizedRadius = radius - stroke * 2; // Fixed calculation
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (score / maxScore) * circumference;

  return (
    <div className="progress-container">
      <svg height={radius * 2} width={radius * 2}>
        <circle
          className="progress-background"
          stroke="#e6e6e6" // You can move this to CSS if preferred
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
          strokeDasharray={circumference + ' ' + circumference}
          style={{ strokeDashoffset }}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="central" // This helps with vertical alignment of multi-line text
          className="progress-text"
        >
          <tspan x="50%" y="45%">{score}</tspan> {/* X and Y relative to text element */}
          <tspan className="progress-label-text" x="50%" y="60%"> {/* A new class for specific label styling */}
            out of {maxScore}
          </tspan>
        </text>
      </svg>
    </div>
  );
};


export default function Result() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [score, setScore] = useState<number | null>(null);

  useEffect(() => {
    const savedToken = localStorage.getItem("quizToken");
    if (token && token === savedToken) {
      const savedScore = localStorage.getItem("quizScore");
      // Simulating a loading delay for the animation
      setTimeout(() => {
        if (savedScore) setScore(parseInt(savedScore, 10));
      }, 300);
    }
  }, [token]);

  const handleShareScore = async () => {
  if (score === null) return;

  const adventurerMessage = getAdventurerMessage(score);
  const baseUrl = window.location.origin;
  console.log("Inside handleShareScore");
  // Create the share URL with query parameters for Open Graph
  const shareUrl = `${baseUrl}/share?score=${score}&message=${encodeURIComponent(adventurerMessage)}&token=${token}`;
  
  // Check if Web Share API is available (mobile devices)
  if (navigator.share) {
    try {
      await navigator.share({
        title: 'Food Adventurer Score 🍴',
        text: `I scored ${score} out of 10 on the Food Adventure Quiz! ${adventurerMessage}`,
        url: shareUrl,
      });
    } catch (error) {
      console.log('Error sharing:', error);
      copyToClipboard(shareUrl);
    }
  } else {
    copyToClipboard(shareUrl);
  }
};

const copyToClipboard = async (url: string) => {
  try {
    await navigator.clipboard.writeText(url);
    alert('Share link copied to clipboard!');
  } catch (error) {
    // Fallback for older browsers
    const textArea = document.createElement('textarea');
    textArea.value = url;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
    alert('Share link copied to clipboard!');
  }
};

  if (score === null) return <p>Calculating your score...</p>;
  
  const adventurerMessage = getAdventurerMessage(score); // Assuming you call this here

  return (
    <div className="result-container">
      <h1>Food Adventurer Score 🍴</h1>
      <CircularProgressBar score={score} maxScore={80} />
      <h2 className="adventurer-message">{adventurerMessage} Your adventure message here </h2>
      <button onClick={handleShareScore}>Share My Score</button>
    </div>
  );
}