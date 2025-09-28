import { Suspense } from "react";
import ResultDisplay from "./ResultDisplay";

function ResultFallback() {
  return (<div className="loader-container">
      <div className="loader"></div>
    </div>)
}

export default function ResultPage() {
  return (
    <Suspense fallback={<ResultFallback />}>
      <ResultDisplay />
    </Suspense>
  );
}