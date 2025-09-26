import { Suspense } from "react";
import ResultDisplay from "./ResultDisplay";

function ResultFallback() {
  return <p>Loading your results...</p>;
}

export default function ResultPage() {
  return (
    <Suspense fallback={<ResultFallback />}>
      <ResultDisplay />
    </Suspense>
  );
}