import React from "react";

export default function AnswerButton({ text, isSelected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full px-4 py-3 text-left rounded-xl border transition 
        ${isSelected ? "bg-blue-500 text-white border-blue-600" : "bg-gray-50 hover:bg-gray-100 border-gray-300"}
      `}
    >
      {text}
    </button>
  );
}
