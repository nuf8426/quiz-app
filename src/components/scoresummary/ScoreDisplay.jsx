import React from "react";

export default function ScoreDisplay({ score, totalQuestions, answers }) {
  const correctCount = answers.filter(a => a.isCorrect).length;
  const incorrectCount = totalQuestions - correctCount;

  return (
    <div className="text-center text-lg space-y-2">
      <p><span className="font-semibold">Your Score:</span> {score} / {totalQuestions}</p>
      <p><span className="font-semibold">Correct Answers:</span> {correctCount}</p>
      <p><span className="font-semibold">Incorrect Answers:</span> {incorrectCount}</p>
    </div>
  );
}
