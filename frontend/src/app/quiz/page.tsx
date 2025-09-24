// app/quiz/page.tsx

"use client";
import { questions } from "../../data/questions";
import QuestionCard from '../../components/QuestionCard';
import { useState } from "react";
import { useRouter } from "next/navigation";
import React from 'react';

const API_URL= process.env.NEXT_PUBLIC_API_URL;
console.log(API_URL)
export default function Quiz() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  // Add a loading state for the submit button
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleSelect = (qId: number, value: number) => {
    if (answers[qId] !== undefined) return;
    const newAnswers = { ...answers, [qId]: value };
    setAnswers(newAnswers);
    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      }
    }, 300);
  };

  // --- MODIFICATION START ---
  // Convert handleSubmit to an async function to handle the API call
  const handleSubmit = async () => {
    setIsSubmitting(true); // Disable button while processing

    // Format the answers object into the array structure the backend expects
    const formattedAnswers = Object.entries(answers).map(([qId, val]) => ({
      question_id: Number(qId),
      option_value: val,
    }));

    const token = Math.random().toString(36).substring(2, 10);
    
    try {
      const response = await fetch(`${API_URL}/api/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          token: token,
          answers: formattedAnswers,
        }),
      });

      if (!response.ok) {
        // Handle server errors (e.g., token already used)
        const errorData = await response.json();
        alert(`Error: ${errorData.error || 'Something went wrong'}`);
        return; // Stop execution if there's an error
      }

      const result = await response.json();
      
      // Store the token and the score *received from the backend*
      localStorage.setItem('quizToken', token);
      localStorage.setItem('quizScore', result.totalscore.toString());
      
      router.push(`/result?token=${token}&score=${result.totalscore}`);

    } catch (error) {
      console.error("Failed to submit quiz:", error);
      alert("There was an issue connecting to the server. Please try again.");
    } finally {
      setIsSubmitting(false); // Re-enable button
    }
  };
  // --- MODIFICATION END ---


  const answeredCount = Object.keys(answers).length;
  const isQuizComplete = answeredCount === questions.length;
  const progressPercentage = (answeredCount / questions.length) * 100;
  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div
      className="quiz-container"
      data-progress={`Question ${answeredCount} of ${questions.length}`}
    >
      <div className="progress-bar">
        <div
          className="bar-fill"
          style={{ '--progress-width': `${progressPercentage}%` } as React.CSSProperties}
        ></div>
      </div>

      <QuestionCard
        key={currentQuestion.id}
        question={currentQuestion}
        selected={answers[currentQuestion.id]}
        onSelect={(value) => handleSelect(currentQuestion.id, value)}
        isAnswered={answers[currentQuestion.id] !== undefined}
      />

      {isQuizComplete && (
        <button onClick={handleSubmit} className="submit-btn" disabled={isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Submit & See Score'}
        </button>
      )}
    </div>
  );
}