import React from "react";

export default function ActionButtons({ retakeQuiz }) {
  return (
    <div className="text-center mt-4">
      <button
        onClick={retakeQuiz}
        className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
      >
        Retake Quiz
      </button>
    </div>
  );
}
