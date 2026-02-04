import React from "react";

export default function NavigationButtons({ onNext, onPrev, currentQuestion, totalQuestions }) {
  return (
    <div className="flex justify-between mt-6">
      <button
        onClick={onPrev}
        disabled={currentQuestion === 0}
        className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
      >
        Previous
      </button>

      <button
        onClick={onNext}
        disabled={currentQuestion === totalQuestions - 1}
        className="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}
