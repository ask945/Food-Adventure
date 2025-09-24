'use client';

import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { getAdventurerMessage } from "../../lib/utils";

// Create a separate component that uses useSearchParams
function ResultContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const scoreParam = searchParams.get("score");
  const [score, setScore] = useState<number | null>(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const savedToken = localStorage.getItem("quizToken");
    if (token && token === savedToken && scoreParam) {
      const numericScore = parseInt(scoreParam, 10);
      setScore(numericScore);
      setMessage(getAdventurerMessage(numericScore));
    }
  }, [token, scoreParam]);

  if (score === null) {
    return <p className="loading-text">Validating your results...</p>;
  }

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareText = `I scored ${score} out of 80 on the Food Adventure Quiz! What's your score?`;

  const shareLinks = {
    whatsapp: `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
  };

  const copyLink = () => {
    navigator.clipboard.writeText(shareUrl).then(() => {
      alert('Link copied to clipboard!');
    });
  };

  return (
    <div className="result-container">
      <h1>Food Adventurer Score 🍴</h1>
      <div className="score-card">
        <p className="score-text">
          You Scored <span>{score}</span> points out of 80!
        </p>
        <p className="adventurer-message">{message}</p>
      </div>

      <div className="share-section">
        <h3>Share Your Score!</h3>
        <div className="share-buttons">
          <a href={shareLinks.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href={shareLinks.twitter} target="_blank" rel="noopener noreferrer">X</a>
          <a href={shareLinks.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
          <button onClick={copyLink}>Copy Link</button>
        </div>
        <p className="share-note">For Instagram DMs, please copy the link and paste it.</p>
      </div>
    </div>
  );
}

// Loading component for Suspense fallback
function ResultLoading() {
  return <p className="loading-text">Loading your results...</p>;
}

// Main component that wraps ResultContent in Suspense
export default function Result() {
  return (
    <Suspense fallback={<ResultLoading />}>
      <ResultContent />
    </Suspense>
  );
}