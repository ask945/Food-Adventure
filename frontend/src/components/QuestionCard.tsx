// components/QuestionCard.tsx

import { Question } from "../data/questions";

interface Props {
  question: Question;
  selected?: number;
  onSelect: (value: number) => void;
  isAnswered: boolean;
}

export default function QuestionCard({ question, selected, onSelect, isAnswered }: Props) {
  return (
    <div className="question-card">
      <h2>{question.question}</h2>
      <div className="options">
        {question.options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onSelect(opt.value)}
            className={selected === opt.value ? "selected" : ""}
            disabled={isAnswered}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}