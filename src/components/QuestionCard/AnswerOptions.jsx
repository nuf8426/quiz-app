import React from "react";
import AnswerButton from "./AnswerButton";

export default function AnswerOptions({ options, selectedAnswer, onSelectAnswer }) {
  return (
    <div className="space-y-3">
      {options.map((option, index) => (
        <AnswerButton
          key={index}
          text={option}
          isSelected={selectedAnswer === option}
          onClick={() => onSelectAnswer(option)}
        />
      ))}
    </div>
  );
}
